import { ROAD, curvatureAt, type Track } from './rules'

/**
 * The behind-the-car view: where each slice of road ahead lands on the screen. Pure maths, no canvas,
 * so it can be tested. The drawing itself is in draw.ts.
 */

export const VIEW_W = 960
export const VIEW_H = 480
/** Length of one slice of road, in track units, and how many slices are drawn. */
export const SEG = 0.5
export const SEGS = 100
/** How strongly a bend in the track bends the road on screen. */
export const BEND = 0.14
const HORIZON = 0.38 * VIEW_H
const FOCAL = 0.54 * VIEW_W
const CAM_HEIGHT = 1.6
/** Distance from the camera to the nearest drawn slice. */
const Z0 = 2.2

export type Slice = {
  i: number
  /** Distance along the lap at the start of this slice. */
  s: number
  /** Screen position of the middle of the road, its half width, and the scale for things standing on it. */
  x: number
  y: number
  w: number
  scale: number
}

/** The slices of road ahead of a car at distance `s` and sideways offset `lat`, nearest first. */
export function project(track: Track, s: number, lat: number): Slice[] {
  const frac = (((s % SEG) + SEG) % SEG) / SEG
  const base = s - frac * SEG
  const camX = lat * ROAD
  const out: Slice[] = []
  let heading = 0
  let off = 0
  for (let i = 0; i <= SEGS; i++) {
    const z = Z0 + (i - frac) * SEG
    const scale = FOCAL / z
    out.push({ i, s: base + i * SEG, x: VIEW_W / 2 + (off - camX) * scale, y: HORIZON + CAM_HEIGHT * scale, w: ROAD * scale, scale })
    heading += curvatureAt(track, base + i * SEG) * BEND * SEG
    off += heading * SEG
  }
  return out
}

/** Screen position of something standing on the road at distance `s`, `lat` across it. Null when it is out of view. */
export function place(slices: Slice[], s: number, lat: number): { x: number; y: number; scale: number } | null {
  const first = slices[0].s
  const f = (s - first) / SEG
  if (f < 0 || f >= slices.length - 1) return null
  const i = Math.floor(f)
  const t = f - i
  const a = slices[i]
  const b = slices[i + 1]
  const x = a.x + (b.x - a.x) * t
  const y = a.y + (b.y - a.y) * t
  const scale = a.scale + (b.scale - a.scale) * t
  return { x: x + lat * ROAD * scale, y, scale }
}

/** Fixed sideways spread of the three rivals on the road. */
export const rivalLat = (index: number) => (index === 0 ? -0.45 : index === 1 ? 0.45 : 0)

export const HORIZON_Y = HORIZON
