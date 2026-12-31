import { describe, expect, it } from 'vitest'
import { LEVELS, hint, newPuzzle, press, scoreFor, shortest, solutions, solved, toggle, undo } from './rules'

describe('switch off rules', () => {
  it('a press flips the light and its neighbours, not across the edge', () => {
    const off = Array(16).fill(false)
    const after = toggle(off, 4, 3)
    expect(after.flatMap((v, i) => (v ? [i] : []))).toEqual([2, 3, 7])
  })
  it('the solver finds presses that clear a board', () => {
    let lights = Array(25).fill(false)
    for (const p of [0, 12, 24, 7]) lights = toggle(lights, 5, p)
    const best = shortest(lights, 5)
    let check = lights
    for (const p of best) check = toggle(check, 5, p)
    expect(check.every((v) => !v)).toBe(true)
    expect(best.length).toBeLessThanOrEqual(4)
    // 5x5 has four answers for every solvable board.
    expect(solutions(lights, 5)).toHaveLength(4)
  })
  it('deals the same board for the same seed, solvable, at each size', () => {
    LEVELS.forEach((l, i) => {
      const a = newPuzzle('day', i)
      expect(a.size).toBe(l.size)
      expect(newPuzzle('day', i).lights).toEqual(a.lights)
      expect(a.best).toBeGreaterThan(0)
      expect(shortest(a.lights, a.size)).toHaveLength(a.best)
    })
    expect(newPuzzle('a', 1).lights).not.toEqual(newPuzzle('b', 1).lights)
  })
  it('following the hints solves the board in the fewest moves, for full marks', () => {
    let s = newPuzzle('hint', 1)
    for (let i = 0; i < 30 && !solved(s); i++) s = press(s, hint(s)!)
    expect(solved(s)).toBe(true)
    expect(s.moves).toBe(s.best)
    expect(scoreFor(s)).toBe(1000)
  })
  it('undo takes back the last press', () => {
    const s = newPuzzle('u', 1)
    const pressed = press(s, 0)
    expect(undo(pressed).lights).toEqual(s.lights)
  })
})
