/** Reversi on an 8x8 board. Pure rules: no React, no browser APIs. Player 1 (dark) moves first. */
import type { Random } from '../../lib/rng'

export const SIZE = 8
export type Disc = 0 | 1 | 2
export type Player = 1 | 2
export type RState = { cells: Disc[]; turn: Player; passed: boolean; over: boolean; moves: number; last: number | null; flipped: number[] }

const DIRS = [-9, -8, -7, -1, 1, 7, 8, 9]
const rc = (i: number) => [Math.floor(i / SIZE), i % SIZE]
const other = (p: Player): Player => (p === 1 ? 2 : 1)

export function newGame(): RState {
  const cells = Array<Disc>(SIZE * SIZE).fill(0)
  cells[27] = 2
  cells[36] = 2
  cells[28] = 1
  cells[35] = 1
  return { cells, turn: 1, passed: false, over: false, moves: 0, last: null, flipped: [] }
}

/** The discs a move at `at` would turn over for `p`; empty when the move is not legal. */
export function flipsFor(cells: readonly Disc[], at: number, p: Player): number[] {
  if (cells[at] !== 0) return []
  const out: number[] = []
  const [r0, c0] = rc(at)
  for (const d of DIRS) {
    const line: number[] = []
    let i = at
    let [r, c] = [r0, c0]
    for (;;) {
      const dr = d === -9 || d === -8 || d === -7 ? -1 : d === 7 || d === 8 || d === 9 ? 1 : 0
      const dc = d === -9 || d === -1 || d === 7 ? -1 : d === -7 || d === 1 || d === 9 ? 1 : 0
      r += dr
      c += dc
      i += d
      if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) {
        line.length = 0
        break
      }
      if (cells[i] === 0) {
        line.length = 0
        break
      }
      if (cells[i] === p) break
      line.push(i)
    }
    out.push(...line)
  }
  return out
}

export function legalMoves(cells: readonly Disc[], p: Player): number[] {
  const out: number[] = []
  for (let i = 0; i < SIZE * SIZE; i++) if (cells[i] === 0 && flipsFor(cells, i, p).length) out.push(i)
  return out
}

export const count = (cells: readonly Disc[], p: Player) => cells.filter((c) => c === p).length

/** Plays `at` for the side to move. Passes are made automatically; the game ends when neither side can move. */
export function play(s: RState, at: number): RState {
  if (s.over) return s
  const flips = flipsFor(s.cells, at, s.turn)
  if (!flips.length) return s
  const cells = [...s.cells]
  cells[at] = s.turn
  for (const f of flips) cells[f] = s.turn
  return settle({ cells, turn: other(s.turn), passed: false, over: false, moves: s.moves + 1, last: at, flipped: flips })
}

function settle(s: RState): RState {
  if (legalMoves(s.cells, s.turn).length) return s
  const back = other(s.turn)
  if (legalMoves(s.cells, back).length) return { ...s, turn: back, passed: true }
  return { ...s, over: true }
}

export function winner(s: RState): Player | 0 | null {
  if (!s.over) return null
  const a = count(s.cells, 1)
  const b = count(s.cells, 2)
  return a > b ? 1 : b > a ? 2 : 0
}

/** Higher is better for player 1: discs won, plus a bonus for winning. */
export function scoreFor(s: RState): number {
  const mine = count(s.cells, 1)
  return mine * 10 + (winner(s) === 1 ? 500 : 0)
}

// Corners are worth the most; the squares next to an empty corner are dangerous.
const WEIGHTS = [
  120, -20, 20, 5, 5, 20, -20, 120,
  -20, -40, -5, -5, -5, -5, -40, -20,
  20, -5, 15, 3, 3, 15, -5, 20,
  5, -5, 3, 3, 3, 3, -5, 5,
  5, -5, 3, 3, 3, 3, -5, 5,
  20, -5, 15, 3, 3, 15, -5, 20,
  -20, -40, -5, -5, -5, -5, -40, -20,
  120, -20, 20, 5, 5, 20, -20, 120,
]

function evaluate(cells: readonly Disc[], me: Player): number {
  const them = other(me)
  let pos = 0
  for (let i = 0; i < cells.length; i++) if (cells[i] === me) pos += WEIGHTS[i]
  else if (cells[i] === them) pos -= WEIGHTS[i]
  const mob = legalMoves(cells, me).length - legalMoves(cells, them).length
  const empties = cells.filter((c) => c === 0).length
  const discs = count(cells, me) - count(cells, them)
  return pos + mob * 6 + (empties < 12 ? discs * 8 : 0)
}

function search(s: RState, me: Player, depth: number, alpha: number, beta: number): number {
  if (s.over) {
    const d = count(s.cells, me) - count(s.cells, other(me))
    return d > 0 ? 10000 + d : d < 0 ? -10000 + d : 0
  }
  if (depth === 0) return evaluate(s.cells, me)
  const moves = legalMoves(s.cells, s.turn)
  if (s.turn === me) {
    let best = -Infinity
    for (const m of moves) {
      best = Math.max(best, search(play(s, m), me, depth - 1, alpha, beta))
      alpha = Math.max(alpha, best)
      if (alpha >= beta) break
    }
    return best
  }
  let best = Infinity
  for (const m of moves) {
    best = Math.min(best, search(play(s, m), me, depth - 1, alpha, beta))
    beta = Math.min(beta, best)
    if (alpha >= beta) break
  }
  return best
}

/**
 * The computer's move for the side to move. `depth` 0 plays a random legal move weighted toward flips, 1 looks at the
 * board after its own move, and more looks further ahead. `slip` is the chance of a random legal move instead.
 */
export function aiMove(s: RState, random: Random, depth = 2, slip = 0): number {
  const moves = legalMoves(s.cells, s.turn)
  if (!moves.length) return -1
  if (depth <= 0 || random() < slip) return moves[Math.floor(random() * moves.length)]
  const me = s.turn
  let best = -Infinity
  let picks: number[] = []
  for (const m of moves) {
    const v = search(play(s, m), me, depth - 1, -Infinity, Infinity)
    if (v > best) {
      best = v
      picks = [m]
    } else if (v === best) picks.push(m)
  }
  return picks[Math.floor(random() * picks.length)]
}

export const label = (i: number) => `${'ABCDEFGH'[i % SIZE]}${Math.floor(i / SIZE) + 1}`
