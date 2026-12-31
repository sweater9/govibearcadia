import { describe, expect, it } from 'vitest'
import { H, MALLET, PUCK, TO_WIN, W, computerAim, computerPace, newGame, scoreFor, start, step, winner, type HState } from './rules'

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

describe('a puck at rest', () => {
  it('never stays stuck in the computer’s half, wherever it stops and whatever the level', () => {
    for (const skill of [0.15, 0.55, 0.95]) {
      for (let x = PUCK; x <= W - PUCK + 0.01; x += (W - 2 * PUCK) / 12) {
        for (let y = PUCK; y < H / 2; y += 8) {
          let s = start(newGame('rest'))
          s = { ...s, puck: { x, y, vx: 0, vy: 0 } }
          let t = 0
          for (; t < 15_000 && s.status === 'playing' && s.puck.y < H / 2 + 5; t += 16) s = step(s, 16, { x: 50, y: 140 }, computerAim(s, skill), computerPace(skill))
          expect(t, `level ${skill}, puck at ${x.toFixed(0)},${y}`).toBeLessThan(15_000)
        }
      }
    }
  })
  it('drifts off every wall, so a mallet can get behind it', () => {
    for (const [x, y] of [[PUCK, 120], [W - PUCK, 120], [10, H - PUCK], [90, PUCK]]) {
      let s = start(newGame('wall'))
      s = { ...s, puck: { x, y, vx: 0, vy: 0 } }
      for (let t = 0; t < 4000; t += 16) s = step(s, 16, null, null)
      expect(Math.min(s.puck.x, W - s.puck.x, s.puck.y, H - s.puck.y)).toBeGreaterThan(PUCK + MALLET)
    }
  })
})
