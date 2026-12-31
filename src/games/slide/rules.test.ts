import { describe, expect, it } from 'vitest'
import { distance, isSolved, newPuzzle, scoreFor, slide, slideLine, solvedTiles, tap, type SState } from './rules'

const solvedState = (size: number): SState => ({ size, tiles: solvedTiles(size), moves: 0, start: [] })

describe('slide puzzle rules', () => {
  it('a solved board is in order with the gap last', () => {
    expect(isSolved(solvedState(3))).toBe(true)
    expect(distance(solvedState(4))).toBe(0)
  })
  it('tapping a tile beside the gap slides it in', () => {
    const s: SState = { size: 3, tiles: [1, 2, 3, 4, 5, 6, 7, 0, 8], moves: 0, start: [] }
    const moved = tap(s, 8)
    expect(moved.tiles).toEqual(solvedTiles(3))
    expect(moved.moves).toBe(1)
    // A solved board stays put.
    expect(tap(moved, 7)).toBe(moved)
  })
  it('tapping a tile further along the row slides the whole run', () => {
    const s: SState = { size: 4, tiles: [...solvedTiles(4).slice(0, 12), 0, 13, 14, 15].map((t, i) => (i === 15 ? 12 : t)), moves: 0, start: [] }
    expect(slideLine(s, 15)).toEqual([15, 14, 13])
    const moved = tap(s, 15)
    expect(moved.tiles.slice(12)).toEqual([13, 14, 12, 0])
    expect(moved.moves).toBe(3)
  })
  it('a tile out of line with the gap does not move', () => {
    const s = solvedState(3)
    expect(tap(s, 0)).toBe(s)
  })
  it('arrow keys move the tile next to the gap', () => {
    const s: SState = { size: 3, tiles: [1, 2, 3, 4, 0, 6, 7, 5, 8], moves: 0, start: [] }
    expect(slide(s, 'right').tiles).toEqual([1, 2, 3, 0, 4, 6, 7, 5, 8])
    expect(slide(s, 'down').tiles).toEqual([1, 0, 3, 4, 2, 6, 7, 5, 8])
    expect(slide(s, 'up').tiles).toEqual([1, 2, 3, 4, 5, 6, 7, 0, 8])
    expect(slide(solvedState(3), 'right')).toEqual(solvedState(3))
  })
  it('deals a shuffled, solvable board, the same for the same seed', () => {
    for (const size of [3, 4, 5]) {
      const a = newPuzzle('seed', size)
      expect(a.tiles).toEqual(newPuzzle('seed', size).tiles)
      expect(isSolved(a)).toBe(false)
      expect([...a.tiles].sort((x, y) => x - y)).toEqual(Array.from({ length: size * size }, (_, i) => i))
      // Count inversions: a board reached by legal slides keeps the solvable parity.
      const t = a.tiles.filter(Boolean)
      let inv = 0
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) if (t[i] > t[j]) inv++
      const gapRowFromBottom = size - Math.floor(a.tiles.indexOf(0) / size)
      expect(size % 2 ? inv % 2 : (inv + gapRowFromBottom) % 2).toBe(size % 2 ? 0 : 1)
    }
  })
  it('scores bigger boards higher and costs a little per move', () => {
    expect(scoreFor({ ...solvedState(4), moves: 10 })).toBe(16 * 150 - 50)
    expect(scoreFor({ ...solvedState(3), moves: 1000 })).toBe(300)
  })
})
