/**
 * Pure rules for single-elimination tournaments. No React or browser APIs: the Worker and the page share this.
 * Players are numbered 0..n-1 in the order they joined. A bracket has 4 or 8 places; missing players are byes.
 */
export const TOURNAMENT_GAMES = ['connect-four', 'checkers', 'nine-mens-morris', 'battleship'] as const
export const isTournamentGame = (v: unknown): v is (typeof TOURNAMENT_GAMES)[number] => TOURNAMENT_GAMES.includes(v as never)
export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 8

export type How = 'played' | 'walkover' | 'bye'
export type Match = {
  id: number
  round: number
  slot: number
  /** The two players, or null while the earlier match is undecided (or, in round 0, for an empty place). */
  a: number | null
  b: number | null
  winner: number | null
  how: How | null
  /** The room this match is played in, once both players are known. */
  room: string | null
}
export type Bracket = { size: 4 | 8; rounds: number; matches: Match[] }

export const bracketSize = (players: number): 4 | 8 => (players <= 4 ? 4 : 8)

/** First-round pairings by seed, so the top seeds meet the lowest ones and byes go to the top seeds. */
const PAIRS: Record<4 | 8, [number, number][]> = {
  4: [[0, 3], [1, 2]],
  8: [[0, 7], [3, 4], [1, 6], [2, 5]],
}

/** A random seeding order of the players 0..n-1 (Fisher-Yates with the given random source). */
export function seedOrder(n: number, random: () => number): number[] {
  const order = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/** Builds the bracket for `order` (player indices from best seed to worst) and settles the byes. */
export function makeBracket(order: number[]): Bracket {
  const n = order.length
  if (n < MIN_PLAYERS || n > MAX_PLAYERS) throw new Error(`a tournament needs ${MIN_PLAYERS} to ${MAX_PLAYERS} players`)
  const size = bracketSize(n)
  const rounds = size === 4 ? 2 : 3
  const matches: Match[] = []
  let id = 0
  for (let round = 0; round < rounds; round++) {
    const count = size / 2 ** (round + 1)
    for (let slot = 0; slot < count; slot++) {
      const pair = round === 0 ? PAIRS[size][slot] : null
      matches.push({ id: id++, round, slot, a: pair ? (order[pair[0]] ?? null) : null, b: pair ? (order[pair[1]] ?? null) : null, winner: null, how: null, room: null })
    }
  }
  let bracket: Bracket = { size, rounds, matches }
  for (const m of matches.filter((x) => x.round === 0)) {
    if ((m.a === null) !== (m.b === null)) bracket = settle(bracket, m.id, (m.a ?? m.b)!, 'bye')
  }
  return bracket
}

const matchOf = (b: Bracket, id: number): Match | undefined => b.matches.find((m) => m.id === id)

/** The match the winner of `m` plays next, and which side they take. */
const nextOf = (b: Bracket, m: Match): { match: Match; side: 'a' | 'b' } | null =>
  m.round + 1 >= b.rounds ? null : { match: b.matches.find((x) => x.round === m.round + 1 && x.slot === Math.floor(m.slot / 2))!, side: m.slot % 2 === 0 ? 'a' : 'b' }

function settle(b: Bracket, matchId: number, winner: number, how: How): Bracket {
  const matches = b.matches.map((m) => ({ ...m }))
  const next = { ...b, matches }
  const m = matchOf(next, matchId)!
  m.winner = winner
  m.how = how
  const to = nextOf(next, m)
  if (to) to.match[to.side] = winner
  return next
}

/** Records the winner of a match. Returns the same bracket when the call makes no sense (unknown or finished match, winner not in it). */
export function record(b: Bracket, matchId: number, winner: number, how: Exclude<How, 'bye'> = 'played'): Bracket {
  const m = matchOf(b, matchId)
  if (!m || m.winner !== null || m.a === null || m.b === null || (winner !== m.a && winner !== m.b)) return b
  return settle(b, matchId, winner, how)
}

/** A match whose two players are known and which has no winner yet. */
export const ready = (m: Match): boolean => m.a !== null && m.b !== null && m.winner === null

/** The match this player can play right now, if any. */
export const currentMatch = (b: Bracket, player: number): Match | null => b.matches.find((m) => ready(m) && (m.a === player || m.b === player)) ?? null

/** The overall winner once the final is decided. */
export const champion = (b: Bracket): number | null => b.matches.find((m) => m.round === b.rounds - 1)?.winner ?? null

/** Round names for the page: the last is the final, the one before it the semi-finals. */
export const roundName = (b: Bracket, round: number): string => (round === b.rounds - 1 ? 'Final' : round === b.rounds - 2 ? 'Semi-finals' : 'Quarter-finals')

/**
 * Players leave: every undecided match with a player who has gone goes to their opponent. A match whose opponent is
 * not known yet is left alone; call this again when the opponent is known (a winner moving on triggers that).
 */
export function withdraw(b: Bracket, gone: ReadonlySet<number>): Bracket {
  let next = b
  for (let guard = 0; guard < 16; guard++) {
    const m = next.matches.find((x) => x.winner === null && x.a !== null && x.b !== null && (gone.has(x.a) || gone.has(x.b)))
    if (!m) break
    const winner = gone.has(m.a!) && !gone.has(m.b!) ? m.b! : gone.has(m.b!) && !gone.has(m.a!) ? m.a! : Math.min(m.a!, m.b!)
    next = settle(next, m.id, winner, 'walkover')
  }
  return next
}
