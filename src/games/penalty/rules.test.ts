import { describe, expect, it } from 'vitest'
import { KICKS, cpuShot, isOver, keep, newGame, nextKicker, scoreFor, shoot, tally, winner, type Kick, type PState } from './rules'

const withKicks = (kicks: Partial<Kick>[]): PState => ({ ...newGame('t'), kicks: kicks.map((k) => ({ by: 'you', goal: true, at: { x: 0, y: 0 }, dive: { x: 0, y: 0 }, note: 'goal', ...k }) as Kick) })

describe('penalty shootout rules', () => {
  it('you shoot first in every pair', () => {
    let s = newGame('o')
    expect(nextKicker(s)).toBe('you')
    s = shoot(s, { x: 0.5, y: 0.5 }, 0.6).state
    expect(nextKicker(s)).toBe('cpu')
    s = keep(s, { at: { x: 0, y: 0.3 }, power: 0.6 }, null, true).state
    expect(nextKicker(s)).toBe('you')
  })
  it('ends early when one side cannot catch up', () => {
    // You score three, the computer misses three: it can only reach two more.
    const s = withKicks([{ by: 'you' }, { by: 'cpu', goal: false }, { by: 'you' }, { by: 'cpu', goal: false }, { by: 'you' }, { by: 'cpu', goal: false }])
    expect(isOver(s)).toBe(true)
    expect(winner(s)).toBe('you')
  })
  it('goes to sudden death when level after five each', () => {
    const level = withKicks(Array.from({ length: KICKS * 2 }, (_, i) => ({ by: i % 2 ? 'cpu' : 'you', goal: true }) as Partial<Kick>))
    expect(isOver(level)).toBe(false)
    const decided = withKicks([...level.kicks, { by: 'you', goal: true }, { by: 'cpu', goal: false }])
    expect(isOver(decided)).toBe(true)
    expect(winner(decided)).toBe('you')
  })
  it('a shot far over the bar or wide is not a goal', () => {
    expect(shoot(newGame('w'), { x: 0, y: 1.6 }, 0.6).kick.note).toBe('over')
    expect(shoot(newGame('w'), { x: 1.6, y: 0.4 }, 0.6).kick.note).toBe('wide')
  })
  it('a well placed shot beats a keeper that guesses wrong more often than not', () => {
    let goals = 0
    for (let i = 0; i < 200; i++) if (shoot(newGame(`c${i}`), { x: 0.8, y: 0.3 }, 0.7, 0.3).kick.goal) goals++
    expect(goals).toBeGreaterThan(100)
  })
  it('a shot into the corner scores more often than one down the middle', () => {
    const rate = (aim: { x: number; y: number }) => {
      let goals = 0
      for (let i = 0; i < 600; i++) if (shoot(newGame(`m${i}`), aim, 0.7, 0.45).kick.goal) goals++
      return goals / 600
    }
    expect(rate({ x: 0.85, y: 0.2 })).toBeGreaterThan(rate({ x: 0, y: 0.4 }) + 0.1)
    expect(rate({ x: 0.85, y: 0.8 })).toBeGreaterThan(rate({ x: 0, y: 0.4 }) + 0.1)
  })
  it('diving the way the taker leans saves far more than standing still', () => {
    const s = newGame('lean')
    let read = 0
    let still = 0
    for (let i = 0; i < 600; i++) {
      const shot = cpuShot(s, 0.45)
      if (!keep(s, shot, { x: shot.hint * 0.65, y: 0.3 }, false).kick.goal) read++
      if (!keep(s, shot, null, false).kick.goal) still++
    }
    expect(read).toBeGreaterThan(still * 3)
    expect(read / 600).toBeGreaterThan(0.3)
  })
  it('a dive to the right spot saves; a late dive does not', () => {
    const s = newGame('k')
    const shot = { at: { x: -0.6, y: 0.3 }, power: 0.6 }
    expect(keep(s, shot, { x: -0.6, y: 0.3 }, false).kick.goal).toBe(false)
    expect(keep(s, shot, { x: -0.6, y: 0.3 }, true).kick.goal).toBe(true)
    expect(keep(s, shot, { x: 0.6, y: 0.3 }, false).kick.goal).toBe(true)
  })
  it('the computer aims inside the goal', () => {
    const s = newGame('cpu')
    for (let i = 0; i < 50; i++) {
      const c = cpuShot(s, 0.75)
      expect(Math.abs(c.at.x)).toBeLessThan(1)
      expect(c.at.y).toBeLessThan(1)
    }
  })
  it('scores goals and saves', () => {
    const s = withKicks([{ by: 'you' }, { by: 'cpu', goal: false }, { by: 'you' }, { by: 'cpu', goal: false }, { by: 'you' }, { by: 'cpu', goal: false }])
    expect(tally(s)).toMatchObject({ you: 3, cpu: 0 })
    expect(scoreFor(s)).toBe(300 + 300 + 300)
  })
})
