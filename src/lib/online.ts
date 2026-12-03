import { isNick, type Board, type Nick } from './leaderboard'

/** Browser side of online play: the anonymous player token and the WebSocket address. */

const KEY = 'govibearcadia.player'
let memoryToken: string | null = null

/** A random anonymous id kept on this device. It only lets you get your seat back; it identifies nobody. */
export function playerToken(): string {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved && /^[A-Za-z0-9_-]{16,64}$/.test(saved)) return saved
  } catch {
    /* storage blocked: fall back to memory for this tab */
  }
  if (!memoryToken) {
    const bytes = crypto.getRandomValues(new Uint8Array(24))
    memoryToken = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }
  try {
    localStorage.setItem(KEY, memoryToken)
  } catch {
    /* ignore */
  }
  return memoryToken
}

export const roomSocketUrl = (code: string, game: string, origin: string = location.origin, watch = false): string =>
  `${origin.replace(/^http/, 'ws')}/api/rooms/${code}/ws?g=${encodeURIComponent(game)}&t=${playerToken()}${watch ? '&w=1' : ''}`

export const matchSocketUrl = (game: string, origin: string = location.origin): string =>
  `${origin.replace(/^http/, 'ws')}/api/match/${encodeURIComponent(game)}/ws?t=${playerToken()}`

/** How many players are waiting for each quick-match game, or null when it cannot be reached. */
export async function fetchWaiting(): Promise<Record<string, number> | null> {
  try {
    const r = await fetch('/api/match/status')
    if (!r.ok) return null
    const body = (await r.json()) as { waiting?: Record<string, number> }
    return body.waiting && typeof body.waiting === 'object' ? body.waiting : null
  } catch {
    return null
  }
}

export async function createRoom(): Promise<string | null> {
  try {
    const r = await fetch('/api/rooms', { method: 'POST' })
    if (!r.ok) return null
    const body: unknown = await r.json()
    return typeof body === 'object' && body !== null && typeof (body as { code?: unknown }).code === 'string' ? (body as { code: string }).code : null
  } catch {
    return null
  }
}

/** Is the tournament feature switched on? (The Worker answers `enabled: false` when its kill switch is off.) Unreachable counts as off. */
export async function tournamentsEnabled(): Promise<boolean> {
  try {
    const r = await fetch('/api/tournaments/status')
    return r.ok && ((await r.json()) as { enabled?: unknown }).enabled === true
  } catch {
    return false
  }
}

/** Asks for a fresh tournament code for this game. */
export async function createTournament(game: string): Promise<string | null> {
  try {
    const r = await fetch(`/api/tournaments?g=${encodeURIComponent(game)}`, { method: 'POST' })
    if (!r.ok) return null
    const body = (await r.json()) as { code?: unknown }
    return typeof body.code === 'string' ? body.code : null
  } catch {
    return null
  }
}

/** The tournament socket. `create` is sent only by the person who just made the tournament. */
export const tournamentSocketUrl = (code: string, game: string | null, create: boolean, origin: string = location.origin): string =>
  `${origin.replace(/^http/, 'ws')}/api/tournaments/${code}/ws?t=${playerToken()}${create && game ? `&c=1&g=${encodeURIComponent(game)}` : ''}`

/** Games that can be played in an online room. The Worker's own list (src/games/onlineGames.ts) must match. */
export const ONLINE_GAME_LIST = [
  { id: 'connect-four', title: 'Connect Four' },
  { id: 'tic-tac-toe', title: 'Tic-Tac-Toe' },
  { id: 'checkers', title: 'Checkers' },
  { id: 'nine-mens-morris', title: "Nine Men's Morris" },
  { id: 'battleship', title: 'Battleship' },
  { id: 'world-trip', title: 'World Trip' },
  { id: 'ghata-bara', title: 'Ghata Bara' },
] as const
export type OnlineGameId = (typeof ONLINE_GAME_LIST)[number]['id']

/** The game named by a `?g=` link, falling back to Connect Four (the only game early links ever named). */
export const gameFromParam = (value: string | null): OnlineGameId => ONLINE_GAME_LIST.find((g) => g.id === value)?.id ?? 'connect-four'

// ---- Leaderboards ---------------------------------------------------------------------------------------------

const NICK_KEY = 'govibearcadia.nick'
let memoryNick: Nick | null = null

/** The leaderboard nickname this device opted into, or null. Nothing is recorded for anyone who has not opted in. */
export function getNick(): Nick | null {
  try {
    const raw = localStorage.getItem(NICK_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isNick(parsed)) return parsed
    }
  } catch {
    /* storage blocked or corrupt: fall back to this tab's memory */
  }
  return memoryNick
}

export function setNick(nick: Nick | null): void {
  memoryNick = nick
  try {
    if (nick) localStorage.setItem(NICK_KEY, JSON.stringify(nick))
    else localStorage.removeItem(NICK_KEY)
  } catch {
    /* ignore */
  }
}

export async function fetchBoard(game: string, period: 'week' | 'all'): Promise<Board | null> {
  try {
    const r = await fetch(`/api/leaderboard?game=${encodeURIComponent(game)}&period=${period}`)
    return r.ok ? ((await r.json()) as Board) : null
  } catch {
    return null
  }
}

/** Deletes everything the server stored for this player, then forgets the nickname here. Returns false if the server could not be reached. */
export async function leaveLeaderboards(): Promise<boolean> {
  try {
    const r = await fetch('/api/leaderboard/me', { method: 'DELETE', headers: { 'x-player-token': playerToken() } })
    if (!r.ok) return false
    setNick(null)
    return true
  } catch {
    return false
  }
}
