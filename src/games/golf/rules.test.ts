import { describe, expect, it } from 'vitest'
import { HOLES } from './holes'
import { COURSE_LENGTH, MAX_STROKES, course, finished, holePoints, inside, newGame, nextHole, par, pickUp, putt, scoreFor, step, totalStrokes, type GState } from './rules'

const roll = (s: GState) => {
  for (let i = 0; i < 2000 && s.moving; i++) s = step(s, 16)
  return s
}
const aimAt = (s: GState) => {
  const h = s.holes[s.hole]
  return Math.atan2(h.cup[1] - s.ball.y, h.cup[0] - s.ball.x)
}

describe('mini golf rules', () => {
  it('every hole has its tee and cup on the green, clear of blocks', () => {
    for (const h of HOLES) {
      for (const [x, y] of [h.tee, h.cup]) {
        expect(inside(h.outer, x, y), h.name).toBe(true)
        expect(h.blocks.some((b) => inside(b, x, y)), h.name).toBe(false)
      }
      expect(h.par).toBeGreaterThanOrEqual(2)
    }
  })
  it('deals a seeded course of six holes', () => {
    const a = course('2027-01-01')
    expect(a).toHaveLength(COURSE_LENGTH)
    expect(course('2027-01-01')).toEqual(a)
    expect(course('2027-01-02').map((h) => h.name)).not.toEqual(a.map((h) => h.name))
  })
  it('a putt rolls, slows and stops, and counts a stroke', () => {
    let s = newGame('roll')
    s = putt(s, -Math.PI / 2, 0.2)
    expect(s.strokes[0]).toBe(1)
    expect(putt(s, 0, 1)).toBe(s)
    s = roll(s)
    expect(s.moving).toBe(false)
  })
  it('the ball never leaves the green, however hard it is hit', () => {
    for (const seed of ['a', 'b', 'c', 'd']) {
      let s = newGame(seed)
      for (let k = 0; k < 6; k++) {
        s = roll(putt(s, k * 1.1, 1))
        const h = s.holes[s.hole]
        if (s.sunk) break
        expect(inside(h.outer, s.ball.x, s.ball.y)).toBe(true)
      }
    }
  })
  it('a gentle putt straight at the cup on the straight hole drops', () => {
    let s = newGame('x')
    const straight = s.holes.findIndex((h) => h.name === 'Straight Start')
    const holes = straight >= 0 ? s.holes : [{ ...HOLES[0], mirrored: false }, ...s.holes.slice(1)]
    const i = Math.max(0, straight)
    s = { ...s, holes, hole: i, strokes: Array(i + 1).fill(0), ball: { x: holes[i].tee[0], y: holes[i].tee[1], vx: 0, vy: 0 } }
    for (let k = 0; k < 6 && !s.sunk; k++) s = roll(putt(s, aimAt(s), 0.62))
    expect(s.sunk).toBe(true)
    expect(s.strokes[i]).toBeLessThanOrEqual(3)
  })
  it('a well judged putt can be a hole in one, and a full putt reaches past the longest green', () => {
    const h = { ...HOLES[0], mirrored: false }
    const at = (power: number) => {
      const s: GState = { holes: [h], hole: 0, ball: { x: h.tee[0], y: h.tee[1], vx: 0, vy: 0 }, strokes: [0], moving: false, sunk: false, last: { x: h.tee[0], y: h.tee[1] } }
      return roll(putt(s, aimAt(s), power))
    }
    const powers = Array.from({ length: 51 }, (_, k) => 0.5 + k * 0.01)
    expect(powers.some((p) => at(p).sunk)).toBe(true)
    const open = { ...h, outer: [[0, -400], [100, -400], [100, 140], [0, 140]] as [number, number][], cup: [500, 500] as [number, number] }
    let s: GState = { holes: [open], hole: 0, ball: { x: 50, y: 128, vx: 0, vy: 0 }, strokes: [0], moving: false, sunk: false, last: { x: 50, y: 128 } }
    s = roll(putt(s, -Math.PI / 2, 1))
    expect(128 - s.ball.y).toBeGreaterThan(150)
  })
  it('picks the ball up at the stroke limit and moves to the next hole', () => {
    let s = newGame('limit')
    s = { ...s, strokes: [MAX_STROKES] }
    s = pickUp(s)
    expect(s.sunk).toBe(true)
    s = nextHole(s)
    expect(s.hole).toBe(1)
    expect(s.strokes).toEqual([MAX_STROKES, 0])
  })
  it('scores holes by strokes against par, and finishes after the sixth', () => {
    expect(holePoints(1, 3)).toBe(50)
    expect(holePoints(3, 3)).toBe(30)
    expect(holePoints(2, 3)).toBe(40)
    expect(holePoints(9, 3)).toBe(0)
    let s = newGame('end')
    for (let h = 0; h < COURSE_LENGTH; h++) {
      s = { ...s, strokes: s.strokes.map((n, i) => (i === s.hole ? s.holes[i].par : n)), sunk: true }
      if (h < COURSE_LENGTH - 1) s = nextHole(s)
    }
    expect(finished(s)).toBe(true)
    expect(totalStrokes(s)).toBe(par(s))
    expect(scoreFor(s)).toBe(30 * COURSE_LENGTH)
  })
})
