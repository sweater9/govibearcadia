/** Switch Off: pressing a light flips it and its four neighbours. Turn every light off. Pure rules. */
import { createRandom } from '../../lib/rng'

export type LState = { size: number; lights: boolean[]; moves: number; pressed: number[]; start: boolean[]; best: number }

export const LEVELS = [
  { name: 'Easy', size: 4, presses: 4 },
  { name: 'Medium', size: 5, presses: 7 },
  { name: 'Hard', size: 6, presses: 11 },
] as const

/** Flips `i` and its neighbours. */
export function toggle(lights: readonly boolean[], size: number, i: number): boolean[] {
  const next = [...lights]
  const r = Math.floor(i / size)
  const c = i % size
  for (const [dr, dc] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const rr = r + dr
    const cc = c + dc
    if (rr >= 0 && rr < size && cc >= 0 && cc < size) next[rr * size + cc] = !next[rr * size + cc]
  }
  return next
}

/**
 * Every set of presses that turns all lights off, found by Gaussian elimination over GF(2). Pressing a light twice
 * undoes it, so a solution is just which lights to press once. Free variables are tried in every combination.
 */
export function solutions(lights: readonly boolean[], size: number): number[][] {
  const n = size * size
  const rows: number[][] = []
  for (let i = 0; i < n; i++) {
    const row = Array(n + 1).fill(0)
    for (let j = 0; j < n; j++) if (toggle(Array(n).fill(false), size, j)[i]) row[j] = 1
    row[n] = lights[i] ? 1 : 0
    rows.push(row)
  }
  const pivotOf: number[] = []
  let r = 0
  for (let c = 0; c < n && r < n; c++) {
    let p = r
    while (p < n && !rows[p][c]) p++
    if (p === n) continue
    ;[rows[r], rows[p]] = [rows[p], rows[r]]
    for (let k = 0; k < n; k++) if (k !== r && rows[k][c]) for (let j = c; j <= n; j++) rows[k][j] ^= rows[r][j]
    pivotOf[r] = c
    r++
  }
  for (let k = r; k < n; k++) if (rows[k][n]) return []
  const pivots = new Set(pivotOf)
  const free = Array.from({ length: n }, (_, i) => i).filter((i) => !pivots.has(i))
  const out: number[][] = []
  for (let mask = 0; mask < 1 << free.length; mask++) {
    const x = Array(n).fill(0)
    free.forEach((f, b) => (x[f] = (mask >> b) & 1))
    for (let k = r - 1; k >= 0; k--) {
      const c = pivotOf[k]
      let v = rows[k][n]
      for (let j = c + 1; j < n; j++) if (rows[k][j]) v ^= x[j]
      x[c] = v
    }
    out.push(x.flatMap((v, i) => (v ? [i] : [])))
  }
  return out
}

/** The fewest presses that solve the board, and one way to do it. */
export function shortest(lights: readonly boolean[], size: number): number[] {
  const all = solutions(lights, size)
  return all.reduce<number[] | null>((a, b) => (a === null || b.length < a.length ? b : a), null) ?? []
}

/** A seeded board made by pressing random lights on a dark board, so it can always be solved. */
export function newPuzzle(seed: string, level = 1): LState {
  const { size, presses } = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, level))]
  const random = createRandom(`switch-off:${seed}:${level}`)
  for (let attempt = 0; ; attempt++) {
    let lights = Array<boolean>(size * size).fill(false)
    const picked = new Set<number>()
    while (picked.size < presses) picked.add(Math.floor(random() * size * size))
    for (const p of picked) lights = toggle(lights, size, p)
    const best = shortest(lights, size).length
    if (best >= Math.max(2, presses - 2) || attempt > 40) return { size, lights, moves: 0, pressed: [], start: lights, best }
  }
}

export function press(s: LState, i: number): LState {
  if (solved(s)) return s
  return { ...s, lights: toggle(s.lights, s.size, i), moves: s.moves + 1, pressed: [...s.pressed, i] }
}

export function undo(s: LState): LState {
  if (!s.pressed.length || solved(s)) return s
  const last = s.pressed[s.pressed.length - 1]
  return { ...s, lights: toggle(s.lights, s.size, last), moves: s.moves + 1, pressed: s.pressed.slice(0, -1) }
}

export const reset = (s: LState): LState => ({ ...s, lights: s.start, pressed: [], moves: s.moves })
export const solved = (s: LState) => s.lights.every((l) => !l)
export const lit = (s: LState) => s.lights.filter(Boolean).length

/** 1000 for a perfect solve, less for each extra move, never below 100. */
export const scoreFor = (s: LState) => Math.max(100, 1000 - Math.max(0, s.moves - s.best) * 50) * s.size / 5 | 0

/** A press that is part of the shortest solution from here: what Hint shows. */
export const hint = (s: LState): number | null => shortest(s.lights, s.size)[0] ?? null
