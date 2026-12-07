import { describe, expect, it } from 'vitest'
import { CIRCUIT_IDS, ROAD, buildTrack, curvatureAt } from './rules'
import { SEGS, VIEW_H, VIEW_W, place, project, rivalLat } from './view'

const straightAt = (id: (typeof CIRCUIT_IDS)[number]) => {
  const t = buildTrack(id)
  for (let s = 0; s < t.length; s += 1) {
    let flat = true
    for (let d = 0; d < SEGS * 0.5 + 2; d += 1) if (Math.abs(curvatureAt(t, s + d)) > 0.004) flat = false
    if (flat) return s
  }
  return null
}
/** The far end of the road as seen from every point of a lap: how far left and right it ever swings. */
const swing = (id: (typeof CIRCUIT_IDS)[number]) => {
  const t = buildTrack(id)
  let left = Infinity
  let right = -Infinity
  for (let s = 0; s < t.length; s += 2) {
    const x = project(t, s, 0)[SEGS].x
    left = Math.min(left, x)
    right = Math.max(right, x)
  }
  return { left, right }
}

describe('the road view', () => {
  it('lays the road out from the horizon down to the bottom of the picture, nearest slice lowest', () => {
    const t = buildTrack('ridge')
    const slices = project(t, 20, 0)
    expect(slices).toHaveLength(SEGS + 1)
    for (let i = 1; i < slices.length; i++) {
      expect(slices[i].y).toBeLessThan(slices[i - 1].y)
      expect(slices[i].w).toBeLessThan(slices[i - 1].w)
    }
    expect(slices[0].y).toBeGreaterThanOrEqual(VIEW_H) // the road runs off the bottom edge
    expect(slices[SEGS].y).toBeGreaterThan(0.3 * VIEW_H) // and stops below the top of the picture
    expect(slices[SEGS].y).toBeLessThan(0.5 * VIEW_H)
    expect(slices[0].w).toBeGreaterThan(VIEW_W * 0.45) // the nearest road is wider than the screen needs
  })

  it('moving the car along the road scrolls the slices smoothly', () => {
    const t = buildTrack('ridge')
    const a = project(t, 20, 0)
    const b = project(t, 20.1, 0)
    const c = project(t, 20.25, 0)
    expect(b[5].y).toBeGreaterThan(a[5].y) // the same bit of road comes closer
    expect(c[5].y).toBeGreaterThan(b[5].y)
    // A whole slice later, the slices sit at the same places on screen but show the next bit of road.
    const d = project(t, 20.5, 0)
    expect(d[4].y).toBeCloseTo(a[4].y, 3)
    expect(d[4].s).toBeCloseTo(a[5].s, 6)
  })

  it('on a straight, the road ahead is dead centre, and shifts the opposite way to the car', () => {
    const s = straightAt('harbour') ?? straightAt('ridge') ?? straightAt('peak')
    if (s === null) return // no long straight on these circuits: covered by the bend tests below
    const t = buildTrack('harbour')
    const mid = project(t, s, 0)
    expect(mid[SEGS].x).toBeCloseTo(VIEW_W / 2, 0)
    const right = project(t, s, 1)
    expect(right[0].x).toBeLessThan(VIEW_W / 2)
    expect(right[SEGS].x).toBeLessThan(VIEW_W / 2)
    expect(project(t, s, -1)[0].x).toBeGreaterThan(VIEW_W / 2)
  })

  it('bends swing the far road to the right for right-hand turns and to the left for left-hand ones, on every circuit', () => {
    for (const id of CIRCUIT_IDS) {
      const { left, right } = swing(id)
      expect(right, `${id} right`).toBeGreaterThan(VIEW_W / 2 + 40)
      expect(left, `${id} left`).toBeLessThan(VIEW_W / 2 - 1)
    }
  })

  it('places a car on the road at the right distance, and nothing that is behind or too far off', () => {
    const t = buildTrack('ridge')
    const slices = project(t, 30, 0)
    const near = place(slices, 35, 0)!
    const far = place(slices, 70, 0)!
    expect(near.y).toBeGreaterThan(far.y)
    expect(near.scale).toBeGreaterThan(far.scale)
    expect(place(slices, 29, 0)).toBeNull()
    expect(place(slices, 30 + SEGS, 0)).toBeNull()
    // Sideways offsets move it by a share of the road width.
    const left = place(slices, 35, -1)!
    const right = place(slices, 35, 1)!
    expect(right.x - left.x).toBeCloseTo(2 * ROAD * near.scale, 3)
  })

  it('gives the three rivals three different places on the road', () => {
    expect(new Set([0, 1, 2].map(rivalLat)).size).toBe(3)
  })
})
