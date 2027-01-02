/** Mini Golf: putt a ball around short walled holes. Pure rules: units are the 100 by 150 green, time in ms. */
import { createRandom, shuffle } from '../../lib/rng'
import { HOLES, type HoleDef, type Pt } from './holes'

export const BALL = 2
export const CUP = 3.4
export const MAX_SPEED = 0.2
export const MAX_STROKES = 8
/** How fast grass slows the ball. With MAX_SPEED this sets a full putt at about 190 units, so the longest green can be
 * reached in one and a hole in one is rare but possible on the straighter holes. */
export const GRASS = 0.0006
export const COURSE_LENGTH = 6

export type Hole = HoleDef & { mirrored: boolean }
export type Ball = { x: number; y: number; vx: number; vy: number }
export type GState = { holes: Hole[]; hole: number; ball: Ball; strokes: number[]; moving: boolean; sunk: boolean; last: { x: number; y: number } }

const mirror = (h: HoleDef): Hole => {
  const f = ([x, y]: Pt): Pt => [100 - x, y]
  return {
    ...h,
    mirrored: true,
    outer: h.outer.map(f),
    blocks: h.blocks.map((b) => b.map(f)),
    sand: h.sand.map(([x1, y1, x2, y2]) => [100 - x2, y1, 100 - x1, y2]),
    bumpers: h.bumpers.map(([x, y, r]) => [100 - x, y, r]),
    tee: f(h.tee),
    cup: f(h.cup),
  }
}

/** The course for a seed: six of the holes in a seeded order, some flipped left to right. */
export function course(seed: string): Hole[] {
  const random = createRandom(`golf:${seed}`)
  return shuffle(HOLES, random)
    .slice(0, COURSE_LENGTH)
    .map((h) => (random() < 0.5 ? mirror(h) : { ...h, mirrored: false }))
}

const place = (h: Hole): Ball => ({ x: h.tee[0], y: h.tee[1], vx: 0, vy: 0 })

export function newGame(seed: string): GState {
  const holes = course(seed)
  return { holes, hole: 0, ball: place(holes[0]), strokes: [0], moving: false, sunk: false, last: { x: holes[0].tee[0], y: holes[0].tee[1] } }
}

export const par = (s: GState) => s.holes.reduce((t, h) => t + h.par, 0)
export const totalStrokes = (s: GState) => s.strokes.reduce((t, n) => t + n, 0)
export const finished = (s: GState) => s.sunk && s.hole === s.holes.length - 1

/** Strikes the ball. `angle` in radians (0 points right, -π/2 up), `power` from 0 to 1. */
export function putt(s: GState, angle: number, power: number): GState {
  if (s.moving || s.sunk) return s
  const p = Math.max(0.05, Math.min(1, power))
  const strokes = [...s.strokes]
  strokes[s.hole]++
  return { ...s, moving: true, strokes, last: { x: s.ball.x, y: s.ball.y }, ball: { ...s.ball, vx: Math.cos(angle) * p * MAX_SPEED, vy: Math.sin(angle) * p * MAX_SPEED } }
}

const segments = (poly: Pt[]): [Pt, Pt][] => poly.map((p, i) => [p, poly[(i + 1) % poly.length]])

export function inside(poly: Pt[], x: number, y: number): boolean {
  let inn = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inn = !inn
  }
  return inn
}

function bounceOff(b: Ball, a: Pt, c: Pt): Ball {
  const [x1, y1] = a
  const [x2, y2] = c
  const dx = x2 - x1
  const dy = y2 - y1
  const len2 = dx * dx + dy * dy
  const t = Math.max(0, Math.min(1, ((b.x - x1) * dx + (b.y - y1) * dy) / len2))
  const px = x1 + dx * t
  const py = y1 + dy * t
  const ox = b.x - px
  const oy = b.y - py
  const d = Math.hypot(ox, oy)
  if (d >= BALL || d === 0) return b
  const nx = ox / d
  const ny = oy / d
  const along = b.vx * nx + b.vy * ny
  const out = { ...b, x: px + nx * BALL, y: py + ny * BALL }
  if (along >= 0) return out
  return { ...out, vx: (b.vx - 2 * along * nx) * 0.82, vy: (b.vy - 2 * along * ny) * 0.82 }
}

const inSand = (h: Hole, x: number, y: number) => h.sand.some(([x1, y1, x2, y2]) => x > x1 && x < x2 && y > y1 && y < y2)

/** Rolls the ball on by `dt` ms. */
export function step(s: GState, dt: number): GState {
  if (!s.moving) return s
  const h = s.holes[s.hole]
  let b = s.ball
  const n = Math.max(1, Math.ceil((Math.hypot(b.vx, b.vy) * dt) / (BALL * 0.5)))
  for (let k = 0; k < n; k++) {
    const t = dt / n
    const sand = inSand(h, b.x, b.y)
    const decay = Math.exp(-(sand ? 0.006 : GRASS) * t)
    let vx = b.vx * decay
    let vy = b.vy * decay
    const sp = Math.hypot(vx, vy)
    const drag = (sand ? 0.00012 : 0.000035) * t
    if (sp <= drag) return { ...s, ball: { ...b, vx: 0, vy: 0 }, moving: false }
    vx -= (vx / sp) * drag
    vy -= (vy / sp) * drag
    b = { x: b.x + vx * t, y: b.y + vy * t, vx, vy }
    // The cup: drops in when the ball is over it and slow enough; a fast ball lips past, bent a little.
    const cx = h.cup[0] - b.x
    const cy = h.cup[1] - b.y
    const cd = Math.hypot(cx, cy)
    if (cd < CUP) {
      if (Math.hypot(b.vx, b.vy) < 0.075) return { ...s, ball: { x: h.cup[0], y: h.cup[1], vx: 0, vy: 0 }, moving: false, sunk: true }
      b = { ...b, vx: b.vx + (cx / cd) * 0.004, vy: b.vy + (cy / cd) * 0.004 }
    }
    for (const [a, c] of segments(h.outer)) b = bounceOff(b, a, c)
    for (const block of h.blocks) for (const [a, c] of segments(block)) b = bounceOff(b, a, c)
    for (const [bx, by, r] of h.bumpers) {
      const ox = b.x - bx
      const oy = b.y - by
      const d = Math.hypot(ox, oy)
      if (d < r + BALL && d > 0) {
        const nx = ox / d
        const ny = oy / d
        const along = b.vx * nx + b.vy * ny
        b = { x: bx + nx * (r + BALL), y: by + ny * (r + BALL), vx: along < 0 ? (b.vx - 2 * along * nx) * 1.05 : b.vx, vy: along < 0 ? (b.vy - 2 * along * ny) * 1.05 : b.vy }
      }
    }
    // A ball that somehow leaves the green goes back where it was hit from.
    if (!inside(h.outer, b.x, b.y) || h.blocks.some((bl) => inside(bl, b.x, b.y))) return { ...s, ball: { x: s.last.x, y: s.last.y, vx: 0, vy: 0 }, moving: false }
  }
  return { ...s, ball: b }
}

/** After a hole: the next tee, or a picked-up ball once the stroke limit is reached. */
export function nextHole(s: GState): GState {
  if (!s.sunk || s.hole >= s.holes.length - 1) return s
  const hole = s.hole + 1
  const h = s.holes[hole]
  return { ...s, hole, ball: place(h), strokes: [...s.strokes, 0], moving: false, sunk: false, last: { x: h.tee[0], y: h.tee[1] } }
}

/** At the stroke limit the ball is picked up and the hole counts as sunk. */
export const pickUp = (s: GState): GState => (!s.moving && !s.sunk && s.strokes[s.hole] >= MAX_STROKES ? { ...s, sunk: true } : s)

/** Points per hole: 50 for a hole in one, then less for each stroke over that. */
export const holePoints = (strokes: number, holePar: number) => Math.max(0, strokes === 1 ? 50 : 30 + (holePar - strokes) * 10)
export const scoreFor = (s: GState) => s.strokes.reduce((t, n, i) => t + (i < s.hole || s.sunk ? holePoints(n, s.holes[i].par) : 0), 0)
