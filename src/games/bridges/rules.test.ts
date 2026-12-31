import { describe, expect, it } from 'vitest'
import { LEVELS, blocked, countSolutions, cycle, edgeBetween, edgesFor, nearest, neighbour, newGame, newPuzzle, placed, solved, type BState, type Puzzle } from './rules'

/** Solves a puzzle by search, for the tests: the bridges for every edge. */
function solve(p: Puzzle): number[] {
  const val = p.edges.map(() => 0)
  const go = (e: number): boolean => {
    if (e === p.edges.length) return solved({ puzzle: p, bridges: val, moves: 0 })
    for (let v = 0; v <= 2; v++) {
      if (v && p.edges[e].cross.some((x) => x < e && val[x] > 0)) continue
      val[e] = v
      const s: BState = { puzzle: p, bridges: val, moves: 0 }
      if ([p.edges[e].a, p.edges[e].b].every((i) => placed(s, i) <= p.islands[i].n) && go(e + 1)) return true
    }
    val[e] = 0
    return false
  }
  expect(go(0)).toBe(true)
  return [...val]
}

describe('bridges rules', () => {
  it('finds neighbours along rows and columns, and which paths cross', () => {
    const islands = [{ r: 1, c: 0 }, { r: 1, c: 4 }, { r: 0, c: 2 }, { r: 3, c: 2 }]
    const edges = edgesFor(5, 5, islands)
    expect(edges).toHaveLength(2)
    expect(edges[0].cross).toEqual([1])
  })
  it('generates seeded puzzles with one answer at every size', () => {
    LEVELS.forEach((l, i) => {
      const p = newPuzzle('day', i)
      expect(p.w).toBe(l.w)
      expect(p.islands.length).toBeGreaterThanOrEqual(Math.floor(l.islands * 0.75))
      expect(newPuzzle('day', i)).toEqual(p)
      expect(countSolutions(p)).toBe(1)
      for (const s of p.islands) expect(s.n).toBeGreaterThan(0)
    })
  })
  it('a bridge cycles through one, two and none, and is blocked by a crossing bridge', () => {
    const islands = [{ r: 1, c: 0, n: 1 }, { r: 1, c: 4, n: 1 }, { r: 0, c: 2, n: 1 }, { r: 3, c: 2, n: 1 }]
    const p: Puzzle = { w: 5, h: 5, islands, edges: edgesFor(5, 5, islands) }
    let s: BState = { puzzle: p, bridges: [0, 0], moves: 0 }
    s = cycle(s, 0)
    expect(s.bridges).toEqual([1, 0])
    expect(blocked(s, 1)).toBe(true)
    expect(cycle(s, 1)).toBe(s)
    s = cycle(cycle(s, 0), 0)
    expect(s.bridges).toEqual([0, 0])
  })
  it('is solved only when every number is met and every island is joined', () => {
    const p = newPuzzle('solve', 0)
    const answer = solve(p)
    const s: BState = { puzzle: p, bridges: answer, moves: 0 }
    expect(solved(s)).toBe(true)
    expect(solved({ ...s, bridges: answer.map(() => 0) })).toBe(false)
  })
  it('finds islands by direction for the keyboard', () => {
    const p = newGame('k', 0).puzzle
    for (const e of p.edges) {
      const a = p.islands[e.a]
      const b = p.islands[e.b]
      const dir = e.horizontal ? (b.c > a.c ? 'right' : 'left') : b.r > a.r ? 'down' : 'up'
      expect(neighbour(p, e.a, dir)).toBe(e.b)
      expect(edgeBetween(p, e.a, e.b)).toBeGreaterThanOrEqual(0)
    }
    expect(nearest(p, 0, 'up')).toBeGreaterThanOrEqual(0)
  })
})
