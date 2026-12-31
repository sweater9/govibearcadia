import { describe, expect, it } from 'vitest'
import { GROUND, LIVES, RIVALS, crossing, newGame, rivalSkill, scoreFor, start, step, won, type KState } from './rules'

describe('kite fight rules', () => {
  it('waits until you fly', () => {
    const s = newGame('k')
    expect(step(s, 16, true)).toBe(s)
    expect(start(s).status).toBe('playing')
  })
  it('a slack kite spins; a pulled kite flies along its nose', () => {
    const s = start(newGame('k'))
    const slack = step(s, 200, false)
    expect(slack.you.heading).not.toBeCloseTo(s.you.heading, 3)
    const pulled = step({ ...s, you: { ...s.you, heading: -Math.PI / 2 } }, 200, true)
    expect(pulled.you.y).toBeLessThan(s.you.y)
  })
  it('strings that cross are found, and ones that do not are not', () => {
    const s = newGame('k')
    expect(crossing({ ...s.you, x: 100, y: 20 }, { ...s.rival, x: 20, y: 20 })).not.toBeNull()
    expect(crossing({ ...s.you, x: 20, y: 20 }, { ...s.rival, x: 100, y: 20 })).toBeNull()
  })
  it('pulling while the strings cross cuts the rival, and the next rival comes up', () => {
    let s: KState = start(newGame('cut'))
    // Your string runs up to the right, across the rival's, which runs up to the left; you pull and it does not.
    const fix = (x: KState): KState => ({ ...x, you: { ...x.you, x: 100, y: 25, heading: Math.PI * 1.5 }, rival: { ...x.rival, x: 20, y: 25, pulling: false, heading: Math.PI * 1.5 } })
    for (let i = 0; i < 400 && s.status === 'playing'; i++) s = step(fix(s), 16, true)
    expect(s.status).toBe('between')
    expect(s.result).toBe('cut')
    expect(s.cuts).toBe(1)
    for (let i = 0; i < 200 && s.status === 'between'; i++) s = step(s, 16, false)
    expect(s.status).toBe('playing')
    expect(s.bout).toBe(1)
    expect(s.rival.health).toBe(1)
  })
  it('a kite that sinks to the rooftops is lost, and three losses end the game', () => {
    let s: KState = { ...start(newGame('low')), lives: 1 }
    s = { ...s, you: { ...s.you, y: GROUND + 1 } }
    s = step(s, 16, false)
    expect(s.result).toBe('lost')
    for (let i = 0; i < 200 && s.status === 'between'; i++) s = step(s, 16, false)
    expect(s.status).toBe('over')
    expect(won(s)).toBe(false)
    expect(LIVES).toBe(3)
  })
  it('rivals get sharper, and cutting all five wins', () => {
    expect(rivalSkill(4)).toBeGreaterThan(rivalSkill(0))
    const all: KState = { ...newGame('w'), status: 'over', cuts: RIVALS, lives: 2 }
    expect(won(all)).toBe(true)
    expect(scoreFor(all)).toBe(RIVALS * 200 + 200)
  })
})
