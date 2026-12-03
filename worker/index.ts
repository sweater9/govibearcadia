import { isRoomCode, makeRoomCode } from '../src/lib/roomcode'
import { createLimiter } from '../src/lib/ratelimit'
import { weekKey, isRankedGame } from '../src/lib/leaderboard'
import { MATCH_GAMES, isMatchGame } from '../src/lib/matchmaking'
import { isTournamentGame } from '../src/lib/tournament'
import { sha256Hex } from './hash'
export { Room } from './room'
export { Leaderboard } from './leaderboard'
export { Matchmaker } from './matchmaker'
export { Tournament } from './tournament'

interface Env {
  ROOMS: DurableObjectNamespace
  LEADERBOARD: DurableObjectNamespace<import('./leaderboard').Leaderboard>
  MATCHMAKER: DurableObjectNamespace<import('./matchmaker').Matchmaker>
  TOURNAMENTS: DurableObjectNamespace<import('./tournament').Tournament>
  /** "off" switches tournaments off (see wrangler.jsonc): every tournament route answers 503. */
  TOURNAMENTS_MODE?: string
  /** "off" turns quick match off (see wrangler.jsonc). */
  MATCHMAKING?: string
}

// Best effort: counters live in one Worker isolate's memory, so they slow abuse down rather than stop it outright.
const createLimit = createLimiter(10, 60_000) // new rooms per visitor per minute
const connectLimit = createLimiter(120, 60_000) // WebSocket connection attempts per visitor per minute (generous: reconnects and shared networks count)
// Cloudflare always sets this header; without it (local dev) there is nobody to count, so nothing is limited (the same goes for loopback).
const who = (request: Request) => {
  const ip = request.headers.get('cf-connecting-ip')
  return ip === '127.0.0.1' || ip === '::1' ? null : ip // local development and tests share one address
}

const matchLimit = createLimiter(10, 60_000) // quick-match joins per visitor per minute
const viewLimit = createLimiter(60, 60_000) // leaderboard reads per visitor per minute
const forgetLimit = createLimiter(10, 60_000)
const tournamentLimit = createLimiter(3, 60 * 60_000) // new tournaments per visitor per hour
const TOKEN = /^[A-Za-z0-9_-]{16,64}$/

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

/**
 * Only `/api/*` reaches this Worker (see `run_worker_first` in wrangler.jsonc); every other request is served
 * straight from the static assets, so a Worker problem cannot take the arcade pages down.
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const parts = url.pathname.split('/').filter(Boolean) // ['api', ...]

    if (url.pathname === '/api/health') return json({ ok: true, service: 'govibearcadia', protocol: 1 })

    if (url.pathname === '/api/leaderboard' && request.method === 'GET') {
      const ip = who(request)
      if (ip && !viewLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
      const game = url.searchParams.get('game') ?? 'all'
      const period = url.searchParams.get('period') ?? 'week'
      if ((game !== 'all' && !isRankedGame(game)) || (period !== 'week' && period !== 'all')) return json({ error: 'bad-request' }, 400)
      const week = weekKey(new Date())
      const rows = await env.LEADERBOARD.get(env.LEADERBOARD.idFromName('global')).top(game, period, week)
      return new Response(JSON.stringify({ game, period, week, rows }), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=30' } })
    }

    // "Remove me from leaderboards": deletes every row stored for this player.
    if (url.pathname === '/api/leaderboard/me' && request.method === 'DELETE') {
      const ip = who(request)
      if (ip && !forgetLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
      const token = request.headers.get('x-player-token') ?? ''
      if (!TOKEN.test(token)) return json({ error: 'bad-token' }, 400)
      const removed = await env.LEADERBOARD.get(env.LEADERBOARD.idFromName('global')).forget(await sha256Hex(token))
      return json({ ok: true, removed }, 200)
    }

    if (url.pathname === '/api/leaderboard/status') {
      const stub = env.LEADERBOARD.get(env.LEADERBOARD.idFromName('global'))
      return json({ service: 'leaderboard', ...(await stub.status()) })
    }

    if (parts[1] === 'match') {
      if (env.MATCHMAKING === 'off') return json({ error: 'unavailable' }, 503)
      // GET /api/match/status: how many are waiting for each game (cached for 10 seconds).
      if (url.pathname === '/api/match/status' && request.method === 'GET') {
        const ip = who(request)
        if (ip && !viewLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
        const counts = await Promise.all(MATCH_GAMES.map(async (g) => [g, (await env.MATCHMAKER.get(env.MATCHMAKER.idFromName(g)).status()).waiting] as const))
        return new Response(JSON.stringify({ waiting: Object.fromEntries(counts) }), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=10' } })
      }
      // /api/match/<game>/ws
      if (parts.length === 4 && parts[3] === 'ws') {
        if (!isMatchGame(parts[2])) return json({ error: 'bad-game' }, 400)
        const ip = who(request)
        if (ip && !matchLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
        return env.MATCHMAKER.get(env.MATCHMAKER.idFromName(parts[2])).fetch(request)
      }
      return json({ error: 'not-found' }, 404)
    }

    if (parts[1] === 'tournaments') {
      if (url.pathname === '/api/tournaments/status') return json({ enabled: env.TOURNAMENTS_MODE !== 'off' })
      if (env.TOURNAMENTS_MODE === 'off') return json({ error: 'unavailable' }, 503)
      // POST /api/tournaments?g=<game>: a fresh code. The tournament itself is created by the host's first connection.
      if (url.pathname === '/api/tournaments' && request.method === 'POST') {
        if (!isTournamentGame(url.searchParams.get('g'))) return json({ error: 'bad-game' }, 400)
        const ip = who(request)
        if (ip && !tournamentLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
        return json({ code: makeRoomCode((bytes) => crypto.getRandomValues(bytes)) }, 201)
      }
      // /api/tournaments/<CODE>/ws
      if (parts.length === 4 && parts[3] === 'ws') {
        if (!isRoomCode(parts[2])) return json({ error: 'bad-code' }, 400)
        const ip = who(request)
        if (ip && !connectLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
        return env.TOURNAMENTS.get(env.TOURNAMENTS.idFromName(parts[2])).fetch(request)
      }
      return json({ error: 'not-found' }, 404)
    }

    if (url.pathname === '/api/rooms' && request.method === 'POST') {
      const ip = who(request)
      if (ip && !createLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
      return json({ code: makeRoomCode((bytes) => crypto.getRandomValues(bytes)) }, 201)
    }

    // /api/rooms/<CODE>/ws
    if (parts.length === 4 && parts[1] === 'rooms' && parts[3] === 'ws') {
      const code = parts[2]
      if (!isRoomCode(code)) return json({ error: 'bad-room-code' }, 400)
      const ip = who(request)
      if (ip && !connectLimit.hit(ip, Date.now())) return json({ error: 'slow-down' }, 429)
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(request)
    }

    return json({ error: 'not-found' }, 404)
  },
}
