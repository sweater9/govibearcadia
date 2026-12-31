import { describe, expect, it } from 'vitest'
import { createRandom } from '../../lib/rng'
import { aiMove, count, flipsFor, legalMoves, newGame, play, scoreFor, winner, type Disc, type RState } from './rules'

describe('reversi rules', () => {
  it('starts with four discs and four legal moves for dark', () => {
    const s = newGame()
    expect(count(s.cells, 1)).toBe(2)
    expect(count(s.cells, 2)).toBe(2)
    expect(legalMoves(s.cells, 1).sort((a, b) => a - b)).toEqual([19, 26, 37, 44])
  })
  it('turns over the trapped discs and passes the turn', () => {
    const s = play(newGame(), 19)
    expect(s.cells[19]).toBe(1)
    expect(s.cells[27]).toBe(1)
    expect(s.turn).toBe(2)
    expect(s.flipped).toEqual([27])
  })
  it('ignores an illegal move', () => {
    const s = newGame()
    expect(play(s, 0)).toBe(s)
  })
  it('flips along several lines at once', () => {
    const cells = Array<Disc>(64).fill(0)
    cells[0] = 1
    cells[9] = 2
    cells[2] = 1
    cells[10] = 2
    cells[16] = 1
    cells[17] = 2
    expect(flipsFor(cells, 18, 1).sort((a, b) => a - b)).toEqual([9, 10, 17])
  })
  it('does not wrap around the edge of the board', () => {
    const cells = Array<Disc>(64).fill(0)
    cells[7] = 2
    cells[8] = 1
    expect(flipsFor(cells, 6, 1)).toEqual([])
  })
  it('passes when the side to move has no move, and ends when neither has', () => {
    const cells = Array<Disc>(64).fill(1)
    cells[63] = 0
    cells[62] = 2
    const s: RState = { cells, turn: 2, passed: false, over: false, moves: 0, last: null, flipped: [] }
    // Dark plays the last square; then nobody can move.
    const end = play({ ...s, turn: 1 }, 63)
    expect(end.over).toBe(true)
    expect(winner(end)).toBe(1)
    expect(scoreFor(end)).toBe(64 * 10 + 500)
  })
  it('the computer always plays a legal move, and a full game ends', () => {
    const random = createRandom('t')
    let s = newGame()
    for (let i = 0; i < 80 && !s.over; i++) {
      const m = aiMove(s, random, s.turn === 1 ? 1 : 2)
      expect(legalMoves(s.cells, s.turn)).toContain(m)
      s = play(s, m)
    }
    expect(s.over).toBe(true)
    expect(count(s.cells, 1) + count(s.cells, 2)).toBeLessThanOrEqual(64)
  })
  it('a deeper computer takes a corner when it is offered', () => {
    const cells = Array<Disc>(64).fill(0)
    cells[9] = 1
    cells[18] = 2
    cells[27] = 2
    cells[1] = 1
    const s: RState = { cells, turn: 2, passed: false, over: false, moves: 10, last: null, flipped: [] }
    expect(legalMoves(cells, 2)).toContain(0)
    expect(aiMove(s, createRandom('c'), 2)).toBe(0)
  })
})
