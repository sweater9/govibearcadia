import { describe, expect, it } from 'vitest'
import type { PlayRecord } from '../types'
import { fits, parseMinutes, pickGame } from './pickGame'

const g = (id: string, estimated: string) => ({ id, estimated })
const GAMES = [g('quick', '1–2 min'), g('short', '3–8 min'), g('mid', '10–20 min'), g('long', '30–60 min'), g('mix', '5–15 min')]
const run = (gameId: string, playedAt: string): PlayRecord => ({ gameId, score: 1, playedAt })
const first = () => 0

describe('parseMinutes', () => {
  it('reads ranges, single values and seconds, and rejects the rest', () => {
    expect(parseMinutes('10–20 min')).toEqual([10, 20])
    expect(parseMinutes('1 min')).toEqual([1, 1])
    expect(parseMinutes('30 sec')).toEqual([0.5, 0.5])
    expect(parseMinutes('whenever')).toBeNull()
  })
})

describe('fits', () => {
  it('keeps short windows to short games and the long window to long ones', () => {
    expect(['quick', 'short', 'mid', 'long'].map((id) => fits(GAMES.find((x) => x.id === id)!.estimated, 2))).toEqual([true, false, false, false])
    expect(fits('3–8 min', 5)).toBe(true)
    expect(fits('10–20 min', 5)).toBe(false)
    expect(fits('10–20 min', 15)).toBe(true)
    expect(fits('30–60 min', 30)).toBe(true)
    expect(fits('1–2 min', 30)).toBe(false)
  })
})

describe('pickGame', () => {
  it('only offers games that fit the time', () => {
    expect(pickGame(GAMES, [], [], { minutes: 2, company: 'solo' }, [], first)?.gameId).toBe('quick')
    expect(pickGame(GAMES, [], [], { minutes: 30, company: 'solo' }, [], first)?.gameId).toBe('mid')
  })
  it('never repeats the game just played, or one that was skipped', () => {
    const history = [run('quick', '2026-03-02T10:00:00Z')]
    expect(pickGame(GAMES, history, [], { minutes: 2, company: 'solo' }, [], first)).toBeNull()
    expect(pickGame(GAMES, [], [], { minutes: 15, company: 'solo' }, [], first, ['quick', 'short'])?.gameId).toBe('mid')
  })
  it('with friends, only online games, and falls back to any online game if none fit the time', () => {
    expect(pickGame(GAMES, [], [], { minutes: 15, company: 'friends' }, ['mix'], first)?.gameId).toBe('mix')
    expect(pickGame(GAMES, [], [], { minutes: 2, company: 'friends' }, ['long'], first)?.gameId).toBe('long')
    expect(pickGame(GAMES, [], [], { minutes: 2, company: 'friends' }, [], first)).toBeNull()
  })
  it('favours games you have not tried, and says why', () => {
    const history = [run('short', '2026-03-01T10:00:00Z')]
    // pool for 15 min: short (played, weight 1), mid (new, 3), mix (new, 3); a draw at the very end lands on the last
    const p = pickGame(GAMES, history, [], { minutes: 15, company: 'solo' }, [], () => 0.99)
    expect(p).toEqual({ gameId: 'mix', reason: "You haven't tried this one" })
    expect(pickGame(GAMES, [run('quick', '2026-03-01T09:00:00Z'), run('mix', '2026-03-01T10:00:00Z'), run('mid', '2026-03-01T11:00:00Z'), run('short', '2026-03-01T12:00:00Z')], ['quick'], { minutes: 15, company: 'solo' }, [], first)?.reason).toBe('One of your favourites')
  })
})
