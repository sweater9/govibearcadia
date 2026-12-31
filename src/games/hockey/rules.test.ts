import { describe, expect, it } from 'vitest'
import { H, TO_WIN, W, computerAim, newGame, scoreFor, start, step, winner, type HState } from './rules'

describe('air hockey rules', () => {
  it('waits for the face-off', () => {
    const s = newGame('a')
    expect(step(s, 16, null, null)).toBe(s)
    expect(start(s).status).toBe('playing')
  })
  it('a mallet stays in its own half', () => {
    let s = start(newGame('a'))
    for (let i = 0; i < 200; i++) s = step(s, 16, { x: 50, y: 10 }, { x: 50, y: 150 })
    expect(s.p1.y).toBeGreaterThan(H / 2)
    expect(s.p2.y).toBeLessThan(H / 2)
  })
  it('the puck bounces off the side walls and stays on the table', () => {
    let s: HState = { ...start(newGame('a')), puck: { x: 10, y: 80, vx: -0.1, vy: 0 } }
    for (let i = 0; i < 30; i++) s = step(s, 16, null, null)
    expect(s.puck.vx).toBeGreaterThan(0)
    expect(s.puck.x).toBeGreaterThan(0)
    expect(s.puck.x).toBeLessThan(W)
  })
  it('a puck into the top goal scores for the bottom player, and seven wins', () => {
    let s: HState = { ...start(newGame('a')), puck: { x: W / 2, y: 20, vx: 0, vy: -0.15 }, p2: { x: 10, y: 10, vx: 0, vy: 0 } }
    for (let i = 0; i < 30 && s.status === 'playing'; i++) s = step(s, 16, null, { x: 10, y: 10 })
    expect(s.status).toBe('goal')
    expect(s.score).toEqual([1, 0])
    const near: HState = { ...s, status: 'playing', score: [TO_WIN - 1, 2], puck: { x: W / 2, y: 6, vx: 0, vy: -0.15 } }
    let end = near
    for (let i = 0; i < 10 && end.status === 'playing'; i++) end = step(end, 16, null, { x: 10, y: 10 })
    expect(end.status).toBe('over')
    expect(winner(end)).toBe(1)
    expect(scoreFor(end)).toBe(TO_WIN * 100 + 500 - 40)
  })
  it('the computer guards its goal and goes for a puck in its half', () => {
    const s = start(newGame('a'))
    expect(computerAim(s, 0.5).y).toBeLessThan(H / 2)
    const attack = computerAim({ ...s, puck: { x: 30, y: 50, vx: 0, vy: 0 } }, 0.5)
    expect(Math.abs(attack.x - 30)).toBeLessThan(10)
  })
  it('a moving mallet sends the puck away', () => {
    let s: HState = { ...start(newGame('a')), puck: { x: 50, y: 120, vx: 0, vy: 0 }, p1: { x: 50, y: 140, vx: 0, vy: 0 } }
    for (let i = 0; i < 20; i++) s = step(s, 16, { x: 50, y: 100 }, null)
    expect(s.puck.vy).toBeLessThan(0)
    expect(s.hits).toBeGreaterThan(0)
  })
})
