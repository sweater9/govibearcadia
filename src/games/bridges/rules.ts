/**
 * Bridges: join islands with horizontal and vertical bridges. Each island's number is how many bridges touch it, two
 * islands share at most two bridges, bridges never cross, and every island must end up joined into one group.
 * Pure rules: the generator, a solver that checks a puzzle has exactly one answer, and the moves.
 */
import { createRandom, type Random } from '../../lib/rng'

export type Island = { r: number; c: number; n: number }
export type Edge = { a: number; b: number; horizontal: boolean; cross: number[] }
export type Puzzle = { w: number; h: number; islands: Island[]; edges: Edge[] }
export type BState = { puzzle: Puzzle; bridges: number[]; moves: number }

export const LEVELS = [
  { name: 'Easy', w: 7, h: 7, islands: 10 },
  { name: 'Medium', w: 9, h: 9, islands: 16 },
  { name: 'Hard', w: 11, h: 11, islands: 24 },
] as const

/** Every pair of islands that see each other along a row or column with nothing between, and which pairs cross. */
export function edgesFor(w: number, h: number, islands: Omit<Island, 'n'>[]): Edge[] {
  const at = new Map(islands.map((s, i) => [s.r * w + s.c, i]))
  const edges: Edge[] = []
  islands.forEach((s, a) => {
    for (let c = s.c + 1; c < w; c++) {
      const b = at.get(s.r * w + c)
      if (b !== undefined) {
        edges.push({ a, b, horizontal: true, cross: [] })
        break
      }
    }
    for (let r = s.r + 1; r < h; r++) {
      const b = at.get(r * w + s.c)
      if (b !== undefined) {
        edges.push({ a, b, horizontal: false, cross: [] })
        break
      }
    }
  })
  edges.forEach((e, i) => {
    edges.forEach((f, j) => {
      if (i >= j || e.horizontal === f.horizontal) return
      const [hz, vt] = e.horizontal ? [e, f] : [f, e]
      const row = islands[hz.a].r
      const col = islands[vt.a].c
      const [c1, c2] = [islands[hz.a].c, islands[hz.b].c]
      const [r1, r2] = [islands[vt.a].r, islands[vt.b].r]
      if (col > c1 && col < c2 && row > r1 && row < r2) {
        e.cross.push(j)
        f.cross.push(i)
      }
    })
  })
  return edges
}

const connected = (n: number, edges: Edge[], val: ArrayLike<number>) => {
  if (n === 0) return true
  const adj: number[][] = Array.from({ length: n }, () => [])
  edges.forEach((e, i) => {
    if (val[i] > 0) {
      adj[e.a].push(e.b)
      adj[e.b].push(e.a)
    }
  })
  const seen = new Set([0])
  const stack = [0]
  while (stack.length) {
    for (const m of adj[stack.pop()!]) {
      if (seen.has(m)) continue
      seen.add(m)
      stack.push(m)
    }
  }
  return seen.size === n
}

/** Counts solutions, stopping at `limit` (or when the search gets too long, which counts as "too many"). */
export function countSolutions(p: Puzzle, limit = 2, budget = 60000): number {
  const n = p.islands.length
  const val = new Int8Array(p.edges.length).fill(-1)
  const byIsland: number[][] = Array.from({ length: n }, () => [])
  p.edges.forEach((e, i) => {
    byIsland[e.a].push(i)
    byIsland[e.b].push(i)
  })
  const need = p.islands.map((s) => s.n)
  let found = 0
  let steps = 0
  const left = (i: number) => need[i] - byIsland[i].reduce((t, e) => t + Math.max(0, val[e]), 0)
  const most = (e: number) => {
    if (val[e] >= 0) return val[e]
    if (p.edges[e].cross.some((x) => val[x] > 0)) return 0
    return Math.min(2, left(p.edges[e].a), left(p.edges[e].b))
  }
  const ok = (i: number) => {
    const l = left(i)
    if (l < 0) return false
    let room = 0
    for (const e of byIsland[i]) if (val[e] < 0) room += most(e)
    return room >= l
  }
  const go = (): void => {
    if (found >= limit || ++steps > budget) return
    let pick = -1
    let best = 9
    for (let e = 0; e < val.length; e++) {
      if (val[e] >= 0) continue
      const m = most(e)
      if (m + 1 < best) {
        best = m + 1
        pick = e
        if (best <= 1) break
      }
    }
    if (pick < 0) {
      if (need.every((_, i) => left(i) === 0) && connected(n, p.edges, val)) found++
      return
    }
    for (let v = most(pick); v >= 0; v--) {
      val[pick] = v
      const e = p.edges[pick]
      if (ok(e.a) && ok(e.b)) go()
      val[pick] = -1
      if (found >= limit || steps > budget) return
    }
  }
  go()
  return steps > budget ? limit : found
}

function grow(w: number, h: number, target: number, random: Random): { islands: Island[]; bridges: Map<string, number> } {
  const cells: (number | 'h' | 'v' | null)[] = Array(w * h).fill(null)
  const islands: Island[] = []
  const bridges = new Map<string, number>()
  const add = (r: number, c: number) => {
    islands.push({ r, c, n: 0 })
    cells[r * w + c] = islands.length - 1
    return islands.length - 1
  }
  add(Math.floor(random() * h), Math.floor(random() * w))
  const near = (r: number, c: number) => [[0, 1], [1, 0], [0, -1], [-1, 0]].some(([dr, dc]) => r + dr >= 0 && r + dr < h && c + dc >= 0 && c + dc < w && typeof cells[(r + dr) * w + c + dc] === 'number')
  for (let tries = 0; islands.length < target && tries < target * 60; tries++) {
    const from = Math.floor(random() * islands.length)
    const [dr, dc] = [[0, 1], [1, 0], [0, -1], [-1, 0]][Math.floor(random() * 4)]
    const len = 2 + Math.floor(random() * Math.max(2, Math.min(w, h) / 2))
    const s = islands[from]
    const r = s.r + dr * len
    const c = s.c + dc * len
    if (r < 0 || r >= h || c < 0 || c >= w || cells[r * w + c] !== null || near(r, c)) continue
    let clear = true
    for (let k = 1; k < len; k++) if (cells[(s.r + dr * k) * w + s.c + dc * k] !== null) clear = false
    if (!clear) continue
    for (let k = 1; k < len; k++) cells[(s.r + dr * k) * w + s.c + dc * k] = dr ? 'v' : 'h'
    const to = add(r, c)
    const k = random() < 0.4 ? 2 : 1
    bridges.set(`${Math.min(from, to)}-${Math.max(from, to)}`, k)
    islands[from].n += k
    islands[to].n += k
  }
  return { islands, bridges }
}

/** A seeded puzzle with exactly one answer where the search can prove it (the last try is kept either way). */
export function newPuzzle(seed: string, level = 1): Puzzle {
  const spec = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, level))]
  const random = createRandom(`bridges:${seed}:${level}`)
  let last: Puzzle | null = null
  for (let attempt = 0; attempt < 30; attempt++) {
    const { islands, bridges } = grow(spec.w, spec.h, spec.islands, random)
    if (islands.length < spec.islands * 0.75) continue
    // Extra bridges between islands that already see each other make the numbers less obvious.
    const edges = edgesFor(spec.w, spec.h, islands)
    const vals = edges.map((e) => bridges.get(`${Math.min(e.a, e.b)}-${Math.max(e.a, e.b)}`) ?? 0)
    edges.forEach((e, i) => {
      if (vals[i] || random() > 0.35 || e.cross.some((x) => vals[x] > 0)) return
      vals[i] = random() < 0.3 ? 2 : 1
    })
    const sized = islands.map((s) => ({ ...s, n: 0 }))
    edges.forEach((e, i) => {
      sized[e.a].n += vals[i]
      sized[e.b].n += vals[i]
    })
    last = { w: spec.w, h: spec.h, islands: sized, edges }
    if (countSolutions(last) === 1) return last
  }
  return last!
}

export const newGame = (seed: string, level = 1): BState => {
  const puzzle = newPuzzle(seed, level)
  return { puzzle, bridges: puzzle.edges.map(() => 0), moves: 0 }
}

export const edgeBetween = (p: Puzzle, a: number, b: number) => p.edges.findIndex((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))

/** An edge is blocked while a bridge crosses its path. */
export const blocked = (s: BState, e: number) => s.puzzle.edges[e].cross.some((x) => s.bridges[x] > 0)

/** Adds a bridge on edge `e`: none, one, two, then back to none. */
export function cycle(s: BState, e: number): BState {
  if (e < 0 || solved(s)) return s
  const now = s.bridges[e]
  if (now === 0 && blocked(s, e)) return s
  const bridges = [...s.bridges]
  bridges[e] = (now + 1) % 3
  return { ...s, bridges, moves: s.moves + 1 }
}

/** Bridges touching island `i` so far. */
export const placed = (s: BState, i: number) => s.puzzle.edges.reduce((t, e, k) => t + (e.a === i || e.b === i ? s.bridges[k] : 0), 0)

export const solved = (s: BState) => s.puzzle.islands.every((isl, i) => placed(s, i) === isl.n) && connected(s.puzzle.islands.length, s.puzzle.edges, s.bridges)

/** The island seen from `i` in a direction, if there is one. */
export function neighbour(p: Puzzle, i: number, dir: 'up' | 'down' | 'left' | 'right'): number | null {
  for (const e of p.edges) {
    const other = e.a === i ? e.b : e.b === i ? e.a : null
    if (other === null) continue
    const a = p.islands[i]
    const b = p.islands[other]
    if ((dir === 'up' && b.c === a.c && b.r < a.r) || (dir === 'down' && b.c === a.c && b.r > a.r) || (dir === 'left' && b.r === a.r && b.c < a.c) || (dir === 'right' && b.r === a.r && b.c > a.c)) return other
  }
  return null
}

/** Nearest island in a direction from `i`, even without a direct line, for moving the keyboard focus. */
export function nearest(p: Puzzle, i: number, dir: 'up' | 'down' | 'left' | 'right'): number {
  const a = p.islands[i]
  let best = i
  let bestD = Infinity
  p.islands.forEach((b, j) => {
    const dr = b.r - a.r
    const dc = b.c - a.c
    const along = dir === 'up' ? -dr : dir === 'down' ? dr : dir === 'left' ? -dc : dc
    const across = dir === 'up' || dir === 'down' ? Math.abs(dc) : Math.abs(dr)
    if (along <= 0) return
    const d = along + across * 2
    if (d < bestD) {
      bestD = d
      best = j
    }
  })
  return best
}

export const scoreFor = (s: BState, seconds: number) => s.puzzle.islands.length * 40 + Math.max(0, 300 - Math.floor(seconds))
