import { describe, expect, it } from 'vitest'
import { APPROACH, BALLS, WICKETS, aim, bestShot, grade, makeDeliveries, matchScore, maxRuns, newMatch, play, resolve, type Delivery, type Level, type Shot } from './rules'

const LEVELS: Level[] = ['club', 'county', 'international']
const ball = (over: Partial<Delivery> = {}): Delivery => ({ line: 0, length: 'good', pace: 'medium', ...over })
const attack = (dir: -1 | 0 | 1, loft = false): Shot => ({ kind: 'attack', dir, loft })

describe('deliveries', () => {
  it('are the same for the same seed and differ between seeds', () => {
    expect(makeDeliveries('abc', 'county')).toEqual(makeDeliveries('abc', 'county'))
    expect(makeDeliveries('abc', 'county')).not.toEqual(makeDeliveries('abd', 'county'))
    expect(makeDeliveries('abc', 'club')).toHaveLength(BALLS)
  })

  it('use every pace across many seeds, and faster levels bowl more fast balls', () => {
    const count = (level: Level) => {
      let fast = 0
      for (let i = 0; i < 200; i++) fast += makeDeliveries(`s${i}`, level).filter((d) => d.pace === 'fast').length
      return fast
    }
    expect(count('international')).toBeGreaterThan(count('club'))
    const paces = new Set(Array.from({ length: 50 }, (_, i) => makeDeliveries(`p${i}`, 'county').map((d) => d.pace)).flat())
    expect(paces).toEqual(new Set(['fast', 'medium', 'spin']))
  })

  it('give slower balls more time', () => {
    expect(APPROACH.fast).toBeLessThan(APPROACH.medium)
    expect(APPROACH.medium).toBeLessThan(APPROACH.spin)
  })
})

describe('timing and aim', () => {
  it('grades by distance from the ideal tick, early or late', () => {
    expect([0, 1, -1].map(grade)).toEqual(['perfect', 'perfect', 'perfect'])
    expect([2, -3].map(grade)).toEqual(['good', 'good'])
    expect([4, -6].map(grade)).toEqual(['okay', 'okay'])
    expect([7, -9, 40].map(grade)).toEqual(['miss', 'miss', 'miss'])
  })

  it('scores aim by how far the shot is from the line of the ball', () => {
    expect(aim(0, 0)).toBe(2)
    expect(aim(-1, 0)).toBe(1)
    expect(aim(-1, 1)).toBe(0)
  })
})

describe('one ball', () => {
  it('a perfect, well-aimed drive is four and a perfect loft is six', () => {
    expect(resolve(ball(), attack(0), 0, 0.9).runs).toBe(4)
    expect(resolve(ball(), attack(0, true), 0, 0.9).runs).toBe(6)
  })

  it('a yorker cannot be lofted for six', () => {
    expect(resolve(ball({ length: 'yorker' }), attack(0, true), 0, 0.9).runs).toBe(4)
    expect(maxRuns(ball({ length: 'yorker' }))).toBe(4)
  })

  it('a short ball is hard to keep down on the ground', () => {
    expect(resolve(ball({ length: 'short' }), attack(0), 0, 0.9).runs).toBe(2)
    expect(resolve(ball({ length: 'short' }), attack(0, true), 0, 0.9).runs).toBe(6)
  })

  it('missing the ball or not playing at all is bowled', () => {
    expect(resolve(ball(), null, 0, 0.9)).toMatchObject({ runs: 0, out: 'bowled' })
    expect(resolve(ball(), attack(0), 12, 0.9)).toMatchObject({ out: 'bowled' })
    expect(resolve(ball(), attack(0), -12, 0.9)).toMatchObject({ out: 'bowled' })
  })

  it('a block is safe unless it is badly timed, and never scores', () => {
    expect(resolve(ball(), { kind: 'block' }, 4, 0.9)).toMatchObject({ runs: 0, out: null })
    expect(resolve(ball(), { kind: 'block' }, 9, 0.9)).toMatchObject({ runs: 0, out: 'bowled' })
  })

  it('a poorly timed loft is caught, a gamble in between depends on the roll', () => {
    expect(resolve(ball(), attack(1, true), 6, 0.9).out).toBe('caught')
    expect(resolve(ball(), attack(1, true), 3, 0.2).out).toBe('caught')
    expect(resolve(ball(), attack(1, true), 3, 0.8)).toMatchObject({ runs: 2, out: null })
  })

  it('the right side beats the wrong side at the same timing', () => {
    const right = resolve(ball({ line: 1 }), attack(1), 2, 0.9).runs
    const wrong = resolve(ball({ line: 1 }), attack(-1), 2, 0.9).runs
    expect(right).toBeGreaterThan(wrong)
  })
})

describe('a match', () => {
  it('perfect play wins every seed at every level', () => {
    for (const level of LEVELS) {
      for (let i = 0; i < 60; i++) {
        let s = newMatch(`seed${i}`, level)
        while (s.status === 'playing') s = play(s, bestShot(s.deliveries[s.ball]), 0).state
        expect(s.status, `${level} seed${i}`).toBe('won')
        expect(s.wickets).toBe(0)
      }
    }
  })

  it('sets a target below the perfect total, harder on higher levels', () => {
    for (let i = 0; i < 30; i++) {
      const best = (l: Level) => newMatch(`t${i}`, l).deliveries.reduce((n, d) => n + maxRuns(d), 0)
      for (const level of LEVELS) expect(newMatch(`t${i}`, level).target).toBeLessThan(best(level))
    }
    const avg = (level: Level) => Array.from({ length: 40 }, (_, i) => newMatch(`a${i}`, level).target).reduce((a, b) => a + b, 0) / 40
    expect(avg('club')).toBeLessThan(avg('county'))
    expect(avg('county')).toBeLessThan(avg('international'))
  })

  it('is lost after three wickets', () => {
    let s = newMatch('out', 'county')
    for (let i = 0; i < WICKETS; i++) s = play(s, null, 0).state
    expect(s).toMatchObject({ status: 'lost', wickets: WICKETS, ball: WICKETS })
  })

  it('is lost when the balls run out, and a finished match does not change', () => {
    let s = newMatch('dots', 'international')
    for (let i = 0; i < BALLS; i++) s = play(s, { kind: 'block' }, 0).state
    expect(s).toMatchObject({ status: 'lost', ball: BALLS, runs: 0 })
    const again = play(s, bestShot(s.deliveries[0]), 0)
    expect(again.state).toBe(s)
    expect(again.outcome).toBeNull()
  })

  it('counts fours and sixes and wins the moment the target is reached', () => {
    let s = newMatch('win', 'club')
    while (s.status === 'playing') s = play(s, bestShot(s.deliveries[s.ball]), 0).state
    expect(s.runs).toBeGreaterThanOrEqual(s.target)
    expect(s.fours + s.sixes).toBe(s.log.filter((o) => o.runs >= 4).length)
    expect(s.ball).toBeLessThanOrEqual(BALLS)
  })

  it('replays identically for the same seed and inputs', () => {
    const run = () => {
      let s = newMatch('same', 'county')
      let i = 0
      while (s.status === 'playing') s = play(s, attack(((i++ % 3) - 1) as -1 | 0 | 1, i % 2 === 0), (i % 5) - 2).state
      return s
    }
    expect(run()).toEqual(run())
  })

  it('scores more for winning with balls to spare', () => {
    const win = (n: number) => matchScore({ ...newMatch('x', 'club'), status: 'won', runs: 30, ball: n })
    expect(win(6)).toBeGreaterThan(win(12))
    expect(matchScore({ ...newMatch('x', 'club'), status: 'lost', runs: 30, ball: 12 })).toBe(300)
  })
})
