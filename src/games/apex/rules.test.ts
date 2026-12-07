import { describe, expect, it } from 'vitest'
import { bestLine, drive, measureLap, runRace } from './autopilot'
import { BOOSTS, CIRCUITS, CIRCUIT_IDS, GRID_TICKS, LAPS, NO_INPUT, REFERENCE_LAP, ROAD, V_TOP, bestLap, buildTrack, cornerLimit, curvatureAt, grip, lineGain, newRace, pointAt, raceScore, standings, step, type Input, type State } from './rules'

const run = (s: State, input: Input, n: number) => {
  for (let i = 0; i < n; i++) s = step(s, input)
  return s
}
const go = (s: State) => run(s, NO_INPUT, GRID_TICKS)

describe('circuits', () => {
  it.each(CIRCUIT_IDS)('%s is a sensible closed road that does not cross itself', (id) => {
    const t = buildTrack(id)
    expect(t.length).toBeGreaterThan(150)
    expect(t.length).toBeLessThan(260)
    expect(Math.max(...t.k.map(Math.abs))).toBeLessThan(0.35)
    // Points well apart along the lap must be well apart on the map, so the road never touches itself.
    const n = t.x.length
    let nearest = Infinity
    for (let i = 0; i < n; i++)
      for (let j = i + 25; j < n - 25 + (i < 25 ? 0 : i - 24); j++) if (j < n) nearest = Math.min(nearest, Math.hypot(t.x[i] - t.x[j], t.y[i] - t.y[j]))
    expect(nearest).toBeGreaterThan(ROAD * 2 + 2)
    // And it stays inside the 100 x 60 picture with room for the road edges.
    for (let i = 0; i < n; i++) {
      expect(t.x[i]).toBeGreaterThan(ROAD + 1)
      expect(t.x[i]).toBeLessThan(100 - ROAD - 1)
      expect(t.y[i]).toBeGreaterThan(ROAD + 1)
      expect(t.y[i]).toBeLessThan(60 - ROAD - 1)
    }
  })

  it('turns both ways, and the right-hand side really is on the right', () => {
    for (const id of CIRCUIT_IDS) {
      const t = buildTrack(id)
      expect(Math.max(...t.k)).toBeGreaterThan(0.05)
      expect(Math.min(...t.k)).toBeLessThan(-0.01)
    }
    const t = buildTrack('harbour')
    const a = pointAt(t, 10, 0)
    const b = pointAt(t, 10, 1)
    const ahead = pointAt(t, 12, 0)
    const cross = (ahead.x - a.x) * (b.y - a.y) - (ahead.y - a.y) * (b.x - a.x)
    expect(cross).toBeGreaterThan(0) // screen y points down: right of travel is a clockwise step
  })

  it('stored reference laps match the reference driver', () => {
    for (const id of CIRCUIT_IDS) expect(Math.abs(measureLap(id) - REFERENCE_LAP[id])).toBeLessThan(0.05)
  })
})

describe('the car', () => {
  it('sits on the grid until the lights go out, whatever is pressed', () => {
    let s = newRace('grid', 'harbour')
    s = run(s, { steer: 1, brake: false, boost: true }, GRID_TICKS)
    expect(s).toMatchObject({ status: 'grid', v: 0, lat: 0, boosts: BOOSTS })
    expect(s.s).toBeLessThanOrEqual(0)
    s = step(s, NO_INPUT)
    expect(s.status).toBe('racing')
  })

  it('accelerates, and never beyond its top speed on a straight', () => {
    let s = go(newRace('acc', 'harbour'))
    s = run(s, NO_INPUT, 6)
    expect(s.v).toBeGreaterThan(1)
    for (let i = 0; i < 60; i++) {
      s = step(s, NO_INPUT)
      expect(s.v).toBeLessThanOrEqual(V_TOP + 1e-9)
    }
  })

  it('steers across the road and stops at the edges', () => {
    let s = go(newRace('steer', 'harbour'))
    s = run(s, { steer: 1, brake: false, boost: false }, 8)
    expect(s.lat).toBeGreaterThan(0.3)
    s = run(s, { steer: 1, brake: false, boost: false }, 60)
    expect(s.lat).toBe(1)
    s = run(s, { steer: -1, brake: false, boost: false }, 120)
    expect(s.lat).toBe(-1)
  })

  it('braking slows the car, and never to a standstill', () => {
    let s = run(go(newRace('brake', 'harbour')), NO_INPUT, 40)
    const before = s.v
    s = run(s, { steer: 0, brake: true, boost: false }, 10)
    expect(s.v).toBeLessThan(before)
    s = run(s, { steer: 0, brake: true, boost: false }, 100)
    expect(s.v).toBeGreaterThanOrEqual(3)
  })

  it('boost is spent once per press, lasts a while, and adds speed', () => {
    let s = run(go(newRace('boost', 'harbour')), NO_INPUT, 30)
    const plain = run(s, NO_INPUT, 20)
    s = step(s, { steer: 0, brake: false, boost: true })
    expect(s.boosts).toBe(BOOSTS - 1)
    s = run(s, { steer: 0, brake: false, boost: true }, 5)
    expect(s.boosts).toBe(BOOSTS - 1) // holding the button does not spend more while it is active
    expect(s.boostTicks).toBeGreaterThan(0)
    s = run(s, NO_INPUT, 14)
    expect(s.s).toBeGreaterThan(plain.s - 1)
  })

  it('arriving too fast at a corner is a slide that costs speed and tyres; braking early is not', () => {
    const t = buildTrack('peak')
    // Find the tightest bend and start the car just before it, at top speed.
    const apex = t.k.reduce((best, k, i) => (Math.abs(k) > Math.abs(t.k[best]) ? i : best), 0)
    const at = (apex / t.k.length) * t.length - 4
    const fast: State = { ...go(newRace('slide', 'peak')), s: at, v: V_TOP, lat: 0 }
    const slid = run(fast, NO_INPUT, 6)
    expect(slid.tyre).toBeLessThan(100)
    expect(slid.v).toBeLessThan(cornerLimit(curvatureAt(t, at), 0, 100) + 1)
    const slow: State = { ...fast, v: 5 }
    expect(run(slow, NO_INPUT, 3).tyre).toBe(100)
  })

  it('worn tyres grip less', () => {
    expect(grip(100)).toBe(1)
    expect(grip(0)).toBeCloseTo(0.8)
    expect(cornerLimit(0.2, 0, 0)).toBeLessThan(cornerLimit(0.2, 0, 100))
  })

  it('the inside line is shorter on a bend and the outside line is longer', () => {
    expect(lineGain(0.2, 1)).toBeGreaterThan(1)
    expect(lineGain(0.2, -1)).toBeLessThan(1)
    expect(lineGain(0, 1)).toBe(1)
    expect(lineGain(-0.2, -1)).toBeGreaterThan(1) // a left bend: the inside is on the left
    expect(bestLine(0.2, 100)).toBeGreaterThan(0)
    expect(bestLine(-0.2, 100)).toBeLessThan(0)
  })
})

describe('a race', () => {
  it('deals the same grid and rivals for the same seed, and different ones for another', () => {
    expect(newRace('a', 'ridge')).toEqual(newRace('a', 'ridge'))
    expect(newRace('a', 'ridge').rivals).not.toEqual(newRace('b', 'ridge').rivals)
    const slots = new Set(Array.from({ length: 40 }, (_, i) => newRace(`g${i}`, 'ridge').s))
    expect(slots.size).toBe(4)
    const r = newRace('a', 'ridge')
    expect(new Set([r.s, ...r.rivals.map((x) => -x.offset)]).size).toBe(4) // everyone has their own grid slot
  })

  it('the reference driver wins every seed on every circuit, with its tyres intact', () => {
    for (const id of CIRCUIT_IDS) {
      for (let i = 0; i < 40; i++) {
        const done = runRace(`win${i}`, id)
        expect(done.status, `${id} win${i}`).toBe('finished')
        expect(done.position, `${id} win${i}`).toBe(1)
        expect(done.lapTimes).toHaveLength(LAPS)
        expect(done.tyre).toBeGreaterThan(90)
      }
    }
  })

  it('driving with no input at all finishes, but with ruined tyres and worse than the reference', () => {
    for (const id of CIRCUIT_IDS) {
      const idle = runRace('idle', id, () => NO_INPUT)
      const ref = runRace('idle', id)
      expect(idle.status).toBe('finished')
      expect(idle.tyre).toBeLessThan(30)
      expect(idle.finishTick!).toBeGreaterThan(ref.finishTick!)
      expect(raceScore(idle)).toBeLessThan(raceScore(ref))
    }
  })

  it('harder circuits have faster rivals', () => {
    const mean = (id: (typeof CIRCUIT_IDS)[number]) => {
      const lo = CIRCUITS[id].skill
      return (lo[0] + lo[1]) / 2
    }
    expect(mean('harbour')).toBeLessThan(mean('ridge'))
    expect(mean('ridge')).toBeLessThan(mean('peak'))
  })

  it('counts laps and records a time for each', () => {
    const done = runRace('laps', 'harbour')
    expect(done.lapTimes.length).toBe(LAPS)
    expect(done.lapTimes.every((x) => x > 10)).toBe(true)
    expect(bestLap(done)).toBe(Math.min(...done.lapTimes))
    expect(bestLap(newRace('x', 'harbour'))).toBeNull()
  })

  it('a finished race does not change, and the position counts rivals who finished first', () => {
    const done = runRace('fin', 'harbour')
    expect(step(done, { steer: 1, brake: true, boost: true })).toBe(done)
    // Hold the car back: everyone else finishes first.
    let s = newRace('slow', 'harbour')
    for (let i = 0; i < 8000 && s.status !== 'finished'; i++) s = step(s, { steer: 0, brake: true, boost: false })
    expect(s.status).toBe('finished')
    expect(s.position).toBe(4)
    expect(standings(s)[3]).toBe('you')
    expect(raceScore(s)).toBeLessThan(raceScore(done))
  })

  it('the standings list the player and all three rivals', () => {
    const s = go(newRace('stand', 'ridge'))
    const order = standings(s)
    expect(order).toHaveLength(4)
    expect(new Set(order).size).toBe(4)
    expect(order).toContain('you')
  })

  it('replays identically for the same seed and inputs', () => {
    const once = () => runRace('same', 'peak', (s) => (s.tick % 7 < 3 ? { steer: 1, brake: false, boost: false } : { steer: -1, brake: s.tick % 11 === 0, boost: s.tick % 97 === 0 }), 3000)
    expect(once()).toEqual(once())
  })

  it('autopilot input is always a valid input', () => {
    let s = go(newRace('valid', 'ridge'))
    for (let i = 0; i < 200; i++) {
      const d = drive(s)
      expect([-1, 0, 1]).toContain(d.steer)
      s = step(s, d)
    }
  })
})
