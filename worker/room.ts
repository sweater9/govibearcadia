import { DurableObject } from 'cloudflare:workers'
import { createLimiter } from '../src/lib/ratelimit'
import { isReaction } from '../src/lib/reactions'
import { isRoomCode } from '../src/lib/roomcode'
import { MAX_WATCHERS, WATCHABLE_GAMES } from '../src/lib/watch'
import { dayKey, isNick, isRankedGame, weekKey, type Nick } from '../src/lib/leaderboard'
import { sha256Hex } from './hash'
import type { Leaderboard } from './leaderboard'
import type { Tournament } from './tournament'
import { ONLINE_GAMES, ONLINE_GAME_IDS, type OnlineGame, type SeatContext } from '../src/games/onlineGames'

/** Largest message a client may send. Anything bigger closes the socket (protocol error). */
export const MAX_MESSAGE_BYTES = 2048
/** A room is deleted after this long without any activity. */
const IDLE_MS = 2 * 60 * 60 * 1000
/** Messages a socket may send: 20 in 5 seconds. Real play sends one every second or two. */
const messageLimit = createLimiter(20, 5000)
/** Reactions are chatty by nature: three every three seconds per seat, the rest are dropped without an error. */
const reactionLimit = createLimiter(3, 3000)
/** The seat number a watcher's socket carries. A watcher has no seat in the game. */
const WATCHER = -1
const TOKEN = /^[A-Za-z0-9_-]{16,64}$/

type Attachment = { seat: number }
/** One entry per seat: the token that claimed it, or null. Two seats for most games. */
type Seats = (string | null)[]
type Nicks = (Nick | null)[]

const json = (body: unknown, status: number) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

/**
 * One room. Seats belong to anonymous player tokens, so a player who drops or reloads gets the same seat back.
 * The room state lives in Durable Object storage (so it survives hibernation) and every move is validated by the
 * same pure rules the client uses. Clients send intentions; the server decides.
 */
type Env = { LEADERBOARD: DurableObjectNamespace<Leaderboard>; TOURNAMENTS: DurableObjectNamespace<Tournament> }
type TournamentTie = { tournament: string; match: number }
type PendingReport = { match: number; winner: string }

export class Room extends DurableObject<Env> {
  /**
   * Called by a tournament (never by a client) to turn this room into one of its matches: the two seats are reserved
   * for two player-token hashes, and the result is reported back. Safe to call again: a room that exists is left alone.
   */
  async configure(spec: { game: string; tournament: string; match: number; players: [string, string] }): Promise<boolean> {
    if (!ONLINE_GAME_IDS.includes(spec.game) || spec.players.length !== 2) return false
    if (await this.ctx.storage.get('game')) return (await this.ctx.storage.get('reserved')) !== undefined
    const impl = ONLINE_GAMES[spec.game]
    await this.ctx.storage.put({
      game: spec.game,
      seats: Array.from({ length: impl.seats ?? 2 }, () => null),
      room: impl.newRoom(),
      reserved: spec.players,
      tie: { tournament: spec.tournament, match: spec.match } satisfies TournamentTie,
    })
    await this.touch()
    return true
  }

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 })
    const url = new URL(request.url)
    const token = url.searchParams.get('t') ?? ''
    const game = url.searchParams.get('g') ?? ''
    if (!TOKEN.test(token)) return json({ error: 'bad-token' }, 400)
    if (!ONLINE_GAME_IDS.includes(game)) return json({ error: 'bad-game' }, 400)

    const storedGame = await this.ctx.storage.get<string>('game')
    if (storedGame && storedGame !== game) return json({ error: 'wrong-game' }, 409)
    if (url.searchParams.get('w') === '1') return this.watch(storedGame, game)
    const impl = ONLINE_GAMES[game]
    const seats = (await this.ctx.storage.get<Seats>('seats')) ?? Array.from({ length: impl.seats ?? 2 }, () => null)
    // A tournament match belongs to its two players: seat 0 and 1 are reserved for their token hashes.
    const reserved = await this.ctx.storage.get<string[]>('reserved')
    const reservedSeat = reserved ? reserved.indexOf(await sha256Hex(token)) : -1
    if (reserved && reservedSeat < 0) return json({ error: 'not-in-match' }, 403)
    let seat: number | undefined = reserved ? reservedSeat : seats.findIndex((t) => t === token)
    if (!reserved && seat < 0) {
      // A new traveller: only while the game still lets seats be claimed (World Trip closes at the start).
      const room = storedGame ? impl.parse(await this.ctx.storage.get('room')) : null
      if (storedGame && room && impl.open && !impl.open(room)) return json({ error: 'room-full' }, 409)
      seat = seats.findIndex((t) => t === null)
    }
    if (seat < 0) return json({ error: 'room-full' }, 409)

    if (!storedGame) await this.ctx.storage.put({ game, seats, room: impl.newRoom() })
    if (seats[seat] !== token) {
      seats[seat] = token
      await this.ctx.storage.put('seats', seats)
    }

    // A second connection from the same player (reload, second tab) replaces the first.
    for (const old of this.ctx.getWebSockets()) if ((old.deserializeAttachment() as Attachment | null)?.seat === seat) old.close(4000, 'replaced')

    const pair = new WebSocketPair()
    const [client, server] = Object.values(pair)
    this.ctx.acceptWebSocket(server)
    server.serializeAttachment({ seat } satisfies Attachment)
    await this.touch()
    await this.flushReport()
    await this.broadcast()
    return new Response(null, { status: 101, webSocket: client })
  }

  /** A read-only connection: no seat, no moves, no leaderboard. The room must already exist and be a game with nothing hidden. */
  private async watch(storedGame: string | undefined, game: string): Promise<Response> {
    if (!storedGame) return json({ error: 'no-room' }, 404)
    if (!WATCHABLE_GAMES.includes(game)) return json({ error: 'not-watchable' }, 403)
    if (this.watcherCount() >= MAX_WATCHERS) return json({ error: 'room-full' }, 409)
    const pair = new WebSocketPair()
    const [client, server] = Object.values(pair)
    this.ctx.acceptWebSocket(server)
    server.serializeAttachment({ seat: WATCHER } satisfies Attachment)
    await this.broadcast()
    return new Response(null, { status: 101, webSocket: client })
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const size = typeof message === 'string' ? new TextEncoder().encode(message).byteLength : message.byteLength
    if (size > MAX_MESSAGE_BYTES) return ws.close(1009, 'message too big')
    if (typeof message !== 'string') return ws.close(1003, 'text only')
    let data: Record<string, unknown>
    try {
      const parsed: unknown = JSON.parse(message)
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('not an object')
      data = parsed as Record<string, unknown>
    } catch {
      return ws.close(1003, 'invalid json')
    }
    const seat = (ws.deserializeAttachment() as Attachment | null)?.seat
    if (seat === undefined) return ws.close(1008, 'no seat')
    if (seat === WATCHER) return // watchers only listen
    if (!messageLimit.hit(`${this.ctx.id.toString()}:${seat}`, Date.now())) return void ws.send(JSON.stringify({ type: 'error', code: 'slow-down' }))
    // Two relays that carry no game state: a preset reaction, and an offer to play something else in a new room.
    if (data.type === 'react') {
      if (isReaction(data.id) && reactionLimit.hit(`${this.ctx.id.toString()}:${seat}`, Date.now())) this.relay(ws, { type: 'react', seat, id: data.id })
      return
    }
    if (data.type === 'next') {
      if (isRoomCode(data.code) && typeof data.game === 'string' && ONLINE_GAME_IDS.includes(data.game)) this.relay(ws, { type: 'next', seat, code: data.code, game: data.game })
      return
    }
    if (data.type === 'nick') {
      // Opt-in leaderboard nickname: three word-list indices, or anything else to opt out.
      const nicks = (await this.ctx.storage.get<Nicks>('nicks')) ?? []
      nicks[seat] = isNick(data) ? { a: data.a, n: data.n, k: data.k } : null
      await this.ctx.storage.put('nicks', nicks)
      return
    }
    const game = await this.gameOf()
    if (!game) return ws.close(1011, 'room state lost')
    const room = game.impl.parse(await this.ctx.storage.get('room'))
    if (!room) return ws.close(1011, 'room state lost')

    let outcome
    const ctx = await this.seatContext()
    if (data.type === 'move') outcome = game.impl.move(room, seat, data)
    else if (data.type === 'rematch') {
      // A tournament match that has a winner is over for good; a draw can still be replayed.
      if (await this.ctx.storage.get('decided')) return void ws.send(JSON.stringify({ type: 'error', code: 'match-over' }))
      outcome = game.impl.rematch(room, seat, ctx)
    }
    else if (typeof data.type === 'string' && game.impl.extra?.includes(data.type) && game.impl.act) outcome = game.impl.act(room, seat, data, ctx)
    else return void ws.send(JSON.stringify({ type: 'error', code: 'unknown-message' }))

    if (!outcome.ok) return void ws.send(JSON.stringify({ type: 'error', code: outcome.error }))
    await this.ctx.storage.put('room', outcome.room)
    await this.touch()
    await this.broadcast(outcome.room)
    await this.recordIfWon(game, room, outcome.room)
    await this.reportIfDecided(game, room, outcome.room)
  }

  /** In a tournament match, a round that ends with a winner is reported to the tournament. A draw is not. */
  private async reportIfDecided(game: { id: string; impl: OnlineGame }, before: unknown, after: unknown): Promise<void> {
    try {
      const tie = await this.ctx.storage.get<TournamentTie>('tie')
      const reserved = await this.ctx.storage.get<string[]>('reserved')
      if (!tie || !reserved) return
      const ctx = await this.seatContext()
      const was = game.impl.view(before, 0, ctx) as { turn: number | null }
      const now = game.impl.view(after, 0, ctx) as { turn: number | null; winner: number | null }
      if (was.turn === null || now.turn !== null || now.winner === null) return
      await this.ctx.storage.put({ decided: true, pending: { match: tie.match, winner: reserved[now.winner] } satisfies PendingReport })
      await this.flushReport()
    } catch {
      /* retried when a player next connects */
    }
  }

  /** Sends the result to the tournament, and keeps it to try again if that fails. */
  private async flushReport(): Promise<void> {
    const pending = await this.ctx.storage.get<PendingReport>('pending')
    const tie = await this.ctx.storage.get<TournamentTie>('tie')
    if (!pending || !tie) return
    try {
      await this.env.TOURNAMENTS.get(this.env.TOURNAMENTS.idFromString(tie.tournament)).report(pending.match, pending.winner)
      await this.ctx.storage.delete('pending')
    } catch {
      /* stays pending */
    }
  }

  /** When a move ends a round with a winner who opted in, tell the leaderboard. Never lets a failure reach the game. */
  private async recordIfWon(game: { id: string; impl: OnlineGame }, before: unknown, after: unknown): Promise<void> {
    try {
      if (!isRankedGame(game.id)) return // only ranked games reach the leaderboards
      const ctx = await this.seatContext()
      const was = game.impl.view(before, 0, ctx) as { turn: number | null }
      const now = game.impl.view(after, 0, ctx) as { turn: number | null; winner: number | null }
      if (was.turn === null || now.turn !== null || now.winner === null) return
      const seat = now.winner
      const nicks = (await this.ctx.storage.get<Nicks>('nicks')) ?? []
      const nick = nicks[seat]
      const seats = await this.ctx.storage.get<Seats>('seats')
      if (!nick || !seats?.[0] || !seats[1]) return
      const present = new Set(this.ctx.getWebSockets().map((ws) => (ws.deserializeAttachment() as Attachment | null)?.seat))
      if (!present.has(0) || !present.has(1)) return // both players must be in the room
      const when = new Date()
      await this.env.LEADERBOARD.get(this.env.LEADERBOARD.idFromName('global')).recordWin({
        game: game.id,
        week: weekKey(when),
        day: dayKey(when),
        winner: await sha256Hex(seats[seat]!),
        loser: await sha256Hex(seats[seat === 0 ? 1 : 0]!),
        nick,
      })
    } catch {
      /* the leaderboard is optional: a failure here must never affect the game */
    }
  }

  async webSocketClose(ws: WebSocket, code: number): Promise<void> {
    try {
      ws.close(code === 1005 ? 1000 : code, 'bye')
    } catch {
      /* already closed */
    }
    await this.broadcast()
  }

  private watcherCount(): number {
    return this.ctx.getWebSockets().filter((ws) => ws.readyState === WebSocket.READY_STATE_OPEN && (ws.deserializeAttachment() as Attachment | null)?.seat === WATCHER).length
  }

  /** Sends a small message to everyone in the room except the sender. */
  private relay(from: WebSocket, message: object): void {
    const text = JSON.stringify(message)
    for (const ws of this.ctx.getWebSockets()) if (ws !== from && ws.readyState === WebSocket.READY_STATE_OPEN) ws.send(text)
  }

  /** Idle rooms delete themselves, which frees the code and the storage. */
  async alarm(): Promise<void> {
    for (const ws of this.ctx.getWebSockets()) ws.close(1000, 'room expired')
    await this.ctx.storage.deleteAll()
  }

  private touch(): Promise<void> {
    return this.ctx.storage.setAlarm(Date.now() + IDLE_MS)
  }

  private async gameOf(): Promise<{ id: string; impl: OnlineGame } | null> {
    const id = await this.ctx.storage.get<string>('game')
    return id && ONLINE_GAMES[id] ? { id, impl: ONLINE_GAMES[id] } : null
  }

  /** Sends every connected player their own view, plus who is currently connected. */
  private async broadcast(known?: unknown): Promise<void> {
    const game = await this.gameOf()
    if (!game) return
    const room = known ?? game.impl.parse(await this.ctx.storage.get('room'))
    if (!room) return
    const ctx = await this.seatContext()
    const sockets = this.ctx.getWebSockets()
    const watchers = this.watcherCount()
    for (const ws of sockets) {
      const seat = (ws.deserializeAttachment() as Attachment | null)?.seat
      if (seat === undefined || ws.readyState !== WebSocket.READY_STATE_OPEN) continue
      // A watcher gets the first player's view (identical to the second's apart from "you"), marked as watching.
      const view = game.impl.view(room, seat === WATCHER ? 0 : seat, ctx)
      ws.send(JSON.stringify({ type: 'state', v: 1, game: game.id, connected: ctx.connected, watchers, ...(seat === WATCHER ? { watching: true } : {}), ...view }))
    }
  }

  /** Which seats have been claimed, and which of them have an open socket right now. */
  private async seatContext(): Promise<SeatContext> {
    const seats = (await this.ctx.storage.get<Seats>('seats')) ?? []
    const connected = seats.map(() => false)
    for (const ws of this.ctx.getWebSockets()) {
      const seat = (ws.deserializeAttachment() as Attachment | null)?.seat
      if (seat !== undefined && seat >= 0 && ws.readyState === WebSocket.READY_STATE_OPEN) connected[seat] = true
    }
    return { seated: seats.map((t) => t !== null), connected }
  }
}
