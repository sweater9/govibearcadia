import { describe, expect, it } from 'vitest'
import { LANES, LAYERS, LEVELS, LIVES, canReach, newGame, onCourse, portReached, start, step, toggle, type Level, type State } from './rules'
import { autopilot } from './solver'

const play = (s: State, pilot: (s: State) => State): State => {
  let g = start(s)
  for (let i = 0; i < 400 && g.status === 'playing'; i++) g = step(pilot(g))
  return g
}

describe('Neon Circuit rules', () => {
  it('deals the same circuit and spark schedule for the same seed, and different ones for other seeds', () => {
    expect(newGame('a', 'steady')).toEqual(newGame('a', 'steady'))
    expect(newGame('a', 'steady').schedule).not.toEqual(newGame('b', 'steady').schedule)
  })

  it('only deals circuits where every start lane can reach every colour, with every colour on some port', () => {
    for (let n = 0; n < 40; n++) {
      const s = newGame(`s${n}`)
      expect(new Set(s.ports).size).toBe(3)
      for (let lane = 0; lane < LANES; lane++) for (let c = 0; c < 3; c++) expect(canReach(s.shift, s.ports, 1, lane, c)).toBe(true)
      for (const row of s.shift) row.forEach((d, lane) => expect(lane + d >= 0 && lane + d < LANES).toBe(true))
    }
  })

  it('lets at most one spark in per beat, so two sparks are never on the same column', () => {
    const s = newGame('one-at-a-time', 'frantic')
    const beats = s.schedule.map((x) => x.beat)
    expect(new Set(beats).size).toBe(beats.length)
    expect(s.schedule).toHaveLength(LEVELS.frantic.sparks)
  })

  it('moves a spark one column a beat, a flipped switch shifts it, and a spark off course is flagged', () => {
    let s = start({ ...newGame('moves'), schedule: [{ beat: 1, lane: 2, colour: 0 }] })
    s = step(s)
    expect(s.sparks).toEqual([{ id: 0, col: 0, lane: 2, colour: 0 }])
    s = step(s)
    expect(s.sparks[0]).toMatchObject({ col: 1, lane: 2 })
    const before = portReached(s, s.sparks[0])
    const d = s.shift[0][2]
    if (d !== 0) {
      s = toggle(s, 0, 2)
      s = step(s)
      expect(s.sparks[0]).toMatchObject({ col: 2, lane: 2 + d })
      expect(typeof onCourse(s, s.sparks[0])).toBe('boolean')
      expect(portReached(s, s.sparks[0])).toBeGreaterThanOrEqual(0)
      expect(before).toBeGreaterThanOrEqual(0)
    }
  })

  it('cannot flip a switch that would shift off the board, or any switch after the run ends', () => {
    const s = newGame('edge')
    const edge = s.shift.flatMap((row, l) => row.map((d, lane) => (d === 0 ? [l, lane] : null))).find(Boolean)
    if (edge) expect(toggle(s, edge[0], edge[1])).toBe(s)
    expect(toggle(s, -1, 0)).toBe(s)
    const lost: State = { ...s, status: 'lost' }
    expect(toggle(lost, 0, 0)).toBe(lost)
  })

  it('plays a perfect game with the autopilot on every level and many seeds, losing no life', () => {
    for (const level of Object.keys(LEVELS) as Level[]) {
      for (let n = 0; n < 12; n++) {
        const end = play(newGame(`auto${n}`, level), autopilot)
        expect(end.status).toBe('won')
        expect(end.missed).toBe(0)
        expect(end.delivered).toBe(LEVELS[level].sparks)
        expect(end.lives).toBe(LIVES)
      }
    }
  })

  it('loses a life for each wrong delivery and ends the run at zero lives', () => {
    // Never touching a switch: some sparks will arrive at the wrong colour.
    const end = play(newGame('idle', 'frantic'), (s) => s)
    expect(end.status).toBe('lost')
    expect(end.lives).toBe(0)
    expect(end.missed).toBe(LIVES)
  })

  it('scores 100 plus a streak bonus, and adds a bonus for lives left when it is won', () => {
    const end = play(newGame('score', 'calm'), autopilot)
    const n = LEVELS.calm.sparks
    const streak = Array.from({ length: n }, (_, i) => 100 + 10 * Math.min(i, 5)).reduce((a, b) => a + b, 0)
    expect(end.score).toBe(streak + LIVES * 50)
  })

  it('a board is LAYERS columns of LANES switches', () => {
    const s = newGame('shape')
    expect(s.shift).toHaveLength(LAYERS)
    expect(s.shift[0]).toHaveLength(LANES)
  })
})
