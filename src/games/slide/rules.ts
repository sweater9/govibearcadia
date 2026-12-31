/** Slide Puzzle: slide tiles into the gap until they are in order. Pure rules. The gap is tile 0. */
import { createRandom } from '../../lib/rng'

export type SState = { size: number; tiles: number[]; moves: number; start: number[] }

export const SIZES = [3, 4, 5] as const

export const solvedTiles = (size: number) => [...Array.from({ length: size * size - 1 }, (_, i) => i + 1), 0]
export const isSolved = (s: SState) => s.tiles.every((t, i) => t === (i === s.tiles.length - 1 ? 0 : i + 1))

/** Tiles that would move if `i` were tapped: everything between it and the gap, when they share a row or column. */
export function slideLine(s: SState, i: number): number[] {
  const g = s.tiles.indexOf(0)
  const n = s.size
  if (i === g) return []
  const [ri, ci, rg, cg] = [Math.floor(i / n), i % n, Math.floor(g / n), g % n]
  if (ri === rg) {
    const step = ci < cg ? 1 : -1
    const out: number[] = []
    for (let c = ci; c !== cg; c += step) out.push(ri * n + c)
    return out
  }
  if (ci === cg) {
    const step = ri < rg ? 1 : -1
    const out: number[] = []
    for (let r = ri; r !== rg; r += step) out.push(r * n + ci)
    return out
  }
  return []
}

/** Taps the tile at `i`: it and any tiles between it and the gap slide one step toward the gap. */
export const tap = (s: SState, i: number): SState => (isSolved(s) ? s : move(s, i))

function move(s: SState, i: number): SState {
  const line = slideLine(s, i)
  if (!line.length) return s
  const tiles = [...s.tiles]
  let gap = tiles.indexOf(0)
  for (let k = line.length - 1; k >= 0; k--) {
    tiles[gap] = tiles[line[k]]
    tiles[line[k]] = 0
    gap = line[k]
  }
  return { ...s, tiles, moves: s.moves + line.length }
}

/** Moves the tile on the given side of the gap into it; `dir` is the way the tile moves. */
export const slide = (s: SState, dir: 'up' | 'down' | 'left' | 'right'): SState => (isSolved(s) ? s : shift(s, dir))

function shift(s: SState, dir: 'up' | 'down' | 'left' | 'right'): SState {
  const g = s.tiles.indexOf(0)
  const n = s.size
  const r = Math.floor(g / n)
  const c = g % n
  const from = dir === 'up' ? (r < n - 1 ? g + n : -1) : dir === 'down' ? (r > 0 ? g - n : -1) : dir === 'left' ? (c < n - 1 ? g + 1 : -1) : c > 0 ? g - 1 : -1
  return from < 0 ? s : move(s, from)
}

/** A seeded board reached by random slides from the solved one, so it can always be solved. */
export function newPuzzle(seed: string, size = 4): SState {
  const random = createRandom(`slide:${seed}:${size}`)
  let s: SState = { size, tiles: solvedTiles(size), moves: 0, start: [] }
  const dirs = ['up', 'down', 'left', 'right'] as const
  let last = ''
  const back: Record<string, string> = { up: 'down', down: 'up', left: 'right', right: 'left' }
  for (let k = 0; k < size * size * 25 || isSolved(s); k++) {
    const d = dirs[Math.floor(random() * 4)]
    if (d === back[last]) continue
    const next = shift(s, d)
    if (next !== s) {
      s = next
      last = d
    }
  }
  return { size, tiles: s.tiles, moves: 0, start: s.tiles }
}

/** Sum of each tile's distance from home: a lower bound on the moves left, shown as how close the board is. */
export function distance(s: SState): number {
  let d = 0
  s.tiles.forEach((t, i) => {
    if (!t) return
    const h = t - 1
    d += Math.abs(Math.floor(h / s.size) - Math.floor(i / s.size)) + Math.abs((h % s.size) - (i % s.size))
  })
  return d
}

/** Bigger boards are worth more; every move costs a little. */
export const scoreFor = (s: SState) => Math.max(s.size * 100, s.size * s.size * 150 - s.moves * 5)
