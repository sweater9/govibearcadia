import { describe, expect, it } from 'vitest'
import { ARROWS, STEADY_MS, drift, drop, finished, loose, newGame, ringScore, scoreFor, sway, total } from './rules'

describe('archery rules', () => {
  it('rings score 10 in the middle down to 1 at the edge, 0 off the target', () => {
    expect(ringScore(0, 0)).toBe(10)
    expect(ringScore(0.99, 0)).toBe(10)
    expect(ringScore(1.5, 0)).toBe(9)
    expect(ringScore(0, 9.5)).toBe(1)
    expect(ringScore(10, 0)).toBe(0)
  })
  it('deals ten arrows with seeded distances and wind, and a score to beat', () => {
    const a = newGame('day')
    expect(a.ends).toHaveLength(ARROWS)
    expect(newGame('day')).toMatchObject({ ends: a.ends, par: a.par })
    expect(a.par).toBeGreaterThanOrEqual(70)
  })
  it('allowing for drop and drift lands an arrow in the gold', () => {
    let s = newGame('aim')
    for (let i = 0; i < ARROWS; i++) {
      const e = s.ends[i]
      s = loose(s, -drift(e.distance, e.wind), -drop(e.distance), 500)
      expect(s.shots[i].points).toBeGreaterThanOrEqual(9)
    }
    expect(finished(s)).toBe(true)
    expect(total(s)).toBeGreaterThanOrEqual(90)
    expect(scoreFor(s)).toBeGreaterThan(900)
  })
  it('aiming at the centre without allowing for distance falls low', () => {
    const s = newGame('low')
    const far = s.ends.findIndex((e) => e.distance >= 50)
    const at = { ...s, shots: s.shots.concat(Array(Math.max(0, far)).fill({ x: 0, y: 0, points: 10 })) }
    const shot = loose(at, 0, 0, 500).shots.at(-1)!
    expect(shot.y).toBeGreaterThan(3)
  })
  it('the sight is steady at first and wobbles more once the arm tires', () => {
    const size = (ms: number) => Math.max(...Array.from({ length: 40 }, (_, i) => Math.hypot(sway(ms + i * 50).x, sway(ms + i * 50).y)))
    expect(size(0)).toBeLessThan(1)
    expect(size(STEADY_MS + 3000)).toBeGreaterThan(size(0) * 2)
  })
})
