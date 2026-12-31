/**
 * Archery: ten arrows at a target set at different distances, with wind. The aim sways while you hold the draw,
 * the arrow drops with distance and drifts with the wind, so you aim off the centre to hit it. Pure rules.
 * Positions are in target units: the gold's edge is 1, the target's edge is 10.
 */
import { createRandom } from '../../lib/rng'

export const ARROWS = 10
export const STEADY_MS = 2200

export type End = { distance: number; wind: number }
export type Shot = { x: number; y: number; points: number }
export type AState = { ends: End[]; shots: Shot[]; par: number }

/** Each arrow's distance (metres) and wind (metres per second; positive blows to the right). */
export function newGame(seed: string): AState {
  const random = createRandom(`archery:${seed}`)
  const ends = Array.from({ length: ARROWS }, (_, i) => ({
    distance: [18, 25, 30, 40, 50, 60, 70][Math.min(6, Math.floor(i * 0.7) + Math.floor(random() * 2))],
    wind: Math.round((random() * 2 - 1) * (1 + i * 0.35) * 10) / 10,
  }))
  return { ends, shots: [], par: 70 + Math.floor(random() * 6) }
}

export const current = (s: AState) => s.shots.length
export const finished = (s: AState) => s.shots.length >= s.ends.length

/** How far the arrow falls below the aim point at this distance, in target units. */
export const drop = (distance: number) => (distance * distance) / 700
/** How far the wind pushes it sideways. */
export const drift = (distance: number, wind: number) => (wind * distance) / 38

/** The sway of the sight `ms` after the draw began: small at first, larger once the arm tires. */
export function sway(ms: number, seed = 0): { x: number; y: number } {
  const t = ms / 1000
  const tired = ms > STEADY_MS ? 1 + (ms - STEADY_MS) / 900 : 0.55
  return { x: Math.sin(t * 1.9 + seed) * 0.9 * tired + Math.sin(t * 4.3 + seed * 2) * 0.25 * tired, y: Math.cos(t * 1.4 + seed) * 0.8 * tired + Math.sin(t * 3.7 + seed) * 0.2 * tired }
}

/** Ring score for a landing point: 10 in the gold's centre ring, down to 1 at the edge, 0 off the target. */
export const ringScore = (x: number, y: number) => {
  const r = Math.hypot(x, y)
  return r >= 10 ? 0 : Math.min(10, 10 - Math.floor(r))
}

/** Where an arrow aimed at (ax, ay) with `heldMs` of draw lands, and what it scores. y grows downward. */
export function loose(s: AState, ax: number, ay: number, heldMs: number): AState {
  if (finished(s)) return s
  const end = s.ends[current(s)]
  const sw = sway(heldMs, current(s))
  const x = ax + sw.x + drift(end.distance, end.wind)
  const y = ay + sw.y + drop(end.distance)
  return { ...s, shots: [...s.shots, { x, y, points: ringScore(x, y) }] }
}

export const total = (s: AState) => s.shots.reduce((t, x) => t + x.points, 0)
export const tens = (s: AState) => s.shots.filter((x) => x.points === 10).length
export const scoreFor = (s: AState) => total(s) * 10 + tens(s) * 5
