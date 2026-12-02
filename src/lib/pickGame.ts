/** "Play something now": pick one game that fits the time someone has. Local and explainable, pure so it can be tested. */
import type { GameId, GameMeta, PlayRecord } from '../types'

export type Minutes = 2 | 5 | 15 | 30
export type Company = 'solo' | 'friends'
export type Suggestion = { gameId: GameId; reason: string }

/** "10–20 min" -> [10, 20]; "30 sec" -> [0.5, 0.5]; anything unreadable -> null. */
export function parseMinutes(estimated: string): [number, number] | null {
  const sec = /^(\d+)\s*sec/.exec(estimated)
  if (sec) return [Number(sec[1]) / 60, Number(sec[1]) / 60]
  const m = /^(\d+)(?:\s*[–-]\s*(\d+))?\s*min/.exec(estimated)
  return m ? [Number(m[1]), Number(m[2] ?? m[1])] : null
}

/** A game fits when it can be done in the time given (its quickest run) and is not far longer than that on average. */
export function fits(estimated: string, minutes: Minutes): boolean {
  const range = parseMinutes(estimated)
  if (!range) return false
  const [lo, hi] = range
  if (minutes === 30) return hi >= 15 // "I have a while": the longer games
  return lo <= minutes && (lo + hi) / 2 <= minutes * 1.6
}

/**
 * One game for this person: it must fit the time (and be playable online if they want friends), it is never the game they
 * just played, and games they have not tried or have favourited are likelier. `random` is injected, so tests are exact.
 */
export function pickGame(
  games: readonly Pick_<GameMeta>[],
  history: readonly PlayRecord[],
  favorites: readonly GameId[],
  want: { minutes: Minutes; company: Company },
  onlineIds: readonly string[],
  random: () => number,
  skip: readonly GameId[] = [],
): Suggestion | null {
  const played = new Set(history.map((r) => r.gameId))
  const last = [...history].sort((a, b) => b.playedAt.localeCompare(a.playedAt))[0]?.gameId
  const pool = games.filter((g) => fits(g.estimated, want.minutes) && (want.company === 'solo' || onlineIds.includes(g.id)) && g.id !== last && !skip.includes(g.id))
  // Friends: if the time filter leaves nothing, any online game is better than no answer.
  const options = pool.length || want.company === 'solo' ? pool : games.filter((g) => onlineIds.includes(g.id) && !skip.includes(g.id))
  if (!options.length) return null
  const weight = (g: Pick_<GameMeta>) => 1 + (played.has(g.id) ? 0 : 2) + (favorites.includes(g.id) ? 1 : 0)
  const total = options.reduce((n, g) => n + weight(g), 0)
  let at = random() * total
  const chosen = options.find((g) => (at -= weight(g)) < 0) ?? options[options.length - 1]
  const reason = !played.has(chosen.id) ? "You haven't tried this one" : favorites.includes(chosen.id) ? 'One of your favourites' : want.company === 'friends' ? 'Good with a friend' : 'A good fit for the time you have'
  return { gameId: chosen.id, reason }
}

type Pick_<_> = { id: GameId; estimated: string }
