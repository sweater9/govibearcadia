import { DurableObject } from 'cloudflare:workers'
import { createLimiter } from '../src/lib/ratelimit'
import { isNick, randomNick, type Nick } from '../src/lib/leaderboard'
import { makeRoomCode } from '../src/lib/roomcode'
import { MAX_PLAYERS, MIN_PLAYERS, isTournamentGame, makeBracket, ready, record, seedOrder, withdraw, champion, type Bracket } from '../src/lib/tournament'
import { sha256Hex } from './hash'
import type { Room } from './room'

const TOKEN = /^[A-Za-z0-9_-]{16,64}$/
/** A tournament is deleted this long after its last activity. */
const IDLE_MS = 24 * 60 * 60 * 1000
const MAX_SOCKETS = 64
export const MAX_TOURNAMENT_MESSAGE_BYTES = 1024
const messageLimit = createLimiter(20, 5000)

type Player = { hash: string; nick: Nick; gone: boolean }
type State = { game: string; hostHash: string; status: 'lobby' | 'running' | 'done'; players: Player[]; bracket: Bracket | null }
type Attachment = { hash: string }
type Env = { ROOMS: DurableObjectNamespace<Room> }

const json = (body: unknown, status: number) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

/**
 * One tournament: the list of players, the bracket and which room each match is played in. It holds a hash of each
 * player's anonymous token (never the token) and word-list nicknames, so there is no free text and no personal data.
 * Results come only from the rooms themselves (`report`), never from a client.
 */
export class Tournament extends DurableObject<Env> {
  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 })
    const url = new URL(request.url)
    const token = url.searchParams.get('t') ?? ''
    if (!TOKEN.test(token)) return json({ error: 'bad-token' }, 400)
    const hash = await sha256Hex(token)
    let state = await this.load()
    if (!state) {
      const game = url.searchParams.get('g')
      if (url.searchParams.get('c') !== '1' || !isTournamentGame(game)) return json({ error: 'no-tournament' }, 404)
      state = { game, hostHash: hash, status: 'lobby', players: [], bracket: null }
      await this.save(state)
    }
    if (this.ctx.getWebSockets().length >= MAX_SOCKETS) return json({ error: 'full' }, 409)
    const pair = new WebSocketPair()
    const [client, server] = Object.values(pair)
    this.ctx.acceptWebSocket(server)
    server.serializeAttachment({ hash } satisfies Attachment)
    await this.afterChange(state) // also retries any room that could not be set up earlier
    return new Response(null, { status: 101, webSocket: client })
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const size = typeof message === 'string' ? new TextEncoder().encode(message).byteLength : message.byteLength
    if (size > MAX_TOURNAMENT_MESSAGE_BYTES) return ws.close(1009, 'message too big')
    if (typeof message !== 'string') return ws.close(1003, 'text only')
    let data: Record<string, unknown>
    try {
      const parsed: unknown = JSON.parse(message)
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('not an object')
      data = parsed as Record<string, unknown>
    } catch {
      return ws.close(1003, 'invalid json')
    }
    const hash = (ws.deserializeAttachment() as Attachment | null)?.hash
    if (!hash) return ws.close(1008, 'no identity')
    if (!messageLimit.hit(`${this.ctx.id.toString()}:${hash}`, Date.now())) return void ws.send(JSON.stringify({ type: 'error', code: 'slow-down' }))
    const state = await this.load()
    if (!state) return ws.close(1011, 'tournament lost')
    const me = state.players.findIndex((p) => p.hash === hash)
    const fail = (code: string) => ws.send(JSON.stringify({ type: 'error', code }))

    if (data.type === 'join') {
      if (state.status !== 'lobby') return fail('already-started')
      if (me >= 0) return
      if (state.players.length >= MAX_PLAYERS) return fail('full')
      let nick = isNick(data.nick) ? { a: data.nick.a, n: data.nick.n, k: data.nick.k } : randomNick()
      const taken = (n: Nick) => state.players.some((p) => p.nick.a === n.a && p.nick.n === n.n && p.nick.k === n.k)
      for (let i = 0; i < 20 && taken(nick); i++) nick = randomNick()
      state.players.push({ hash, nick, gone: false })
    } else if (data.type === 'leave') {
      if (me < 0) return
      if (state.status === 'lobby') state.players.splice(me, 1)
      else state.players[me].gone = true
    } else if (data.type === 'start') {
      if (hash !== state.hostHash) return fail('not-host')
      if (state.status !== 'lobby') return fail('already-started')
      if (state.players.length < MIN_PLAYERS) return fail('too-few')
      state.bracket = makeBracket(seedOrder(state.players.length, Math.random))
      state.status = 'running'
    } else if (data.type === 'walkover') {
      if (hash !== state.hostHash) return fail('not-host')
      const m = state.bracket?.matches.find((x) => x.id === data.match)
      if (!state.bracket || !m || !ready(m) || (data.winner !== 'a' && data.winner !== 'b')) return fail('bad-match')
      state.bracket = record(state.bracket, m.id, (data.winner === 'a' ? m.a : m.b)!, 'walkover')
    } else {
      return fail('unknown-message')
    }
    await this.afterChange(state)
  }

  async webSocketClose(ws: WebSocket, code: number): Promise<void> {
    try {
      ws.close(code === 1005 ? 1000 : code, 'bye')
    } catch {
      /* already closed */
    }
  }

  /** Called by a match's room when its game has a winner. Idempotent: a repeated report changes nothing. */
  async report(matchId: number, winnerHash: string): Promise<void> {
    const state = await this.load()
    if (!state?.bracket || state.status !== 'running') return
    const winner = state.players.findIndex((p) => p.hash === winnerHash)
    if (winner < 0) return
    state.bracket = record(state.bracket, matchId, winner)
    await this.afterChange(state)
  }

  async alarm(): Promise<void> {
    for (const ws of this.ctx.getWebSockets()) ws.close(1000, 'tournament expired')
    await this.ctx.storage.deleteAll()
  }

  private async load(): Promise<State | null> {
    return (await this.ctx.storage.get<State>('state')) ?? null
  }

  private async save(state: State): Promise<void> {
    await this.ctx.storage.put('state', state)
    await this.ctx.storage.setAlarm(Date.now() + IDLE_MS)
  }

  /** Settles walkovers for players who left, sets up a room for every match that is ready, saves and tells everyone. */
  private async afterChange(state: State): Promise<void> {
    if (state.bracket && state.status !== 'lobby') {
      const gone = new Set(state.players.flatMap((p, i) => (p.gone ? [i] : [])))
      state.bracket = withdraw(state.bracket, gone)
      for (const m of state.bracket.matches) {
        if (!ready(m) || m.room) continue
        const code = makeRoomCode((bytes) => crypto.getRandomValues(bytes))
        try {
          const ok = await this.env.ROOMS.get(this.env.ROOMS.idFromName(code)).configure({
            game: state.game,
            tournament: this.ctx.id.toString(),
            match: m.id,
            players: [state.players[m.a!].hash, state.players[m.b!].hash],
          })
          if (ok) m.room = code
        } catch {
          /* tried again on the next change or connection */
        }
      }
      if (champion(state.bracket) !== null) state.status = 'done'
    }
    await this.save(state)
    this.broadcast(state)
  }

  private broadcast(state: State): void {
    for (const ws of this.ctx.getWebSockets()) {
      const hash = (ws.deserializeAttachment() as Attachment | null)?.hash
      if (!hash || ws.readyState !== WebSocket.READY_STATE_OPEN) continue
      const you = state.players.findIndex((p) => p.hash === hash)
      ws.send(
        JSON.stringify({
          type: 'state',
          v: 1,
          game: state.game,
          status: state.status,
          you: you >= 0 ? you : null,
          host: hash === state.hostHash,
          min: MIN_PLAYERS,
          max: MAX_PLAYERS,
          players: state.players.map((p) => ({ nick: p.nick, gone: p.gone })),
          bracket: state.bracket,
          champion: state.bracket ? champion(state.bracket) : null,
        }),
      )
    }
  }
}
