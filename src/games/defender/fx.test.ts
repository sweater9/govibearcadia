import { describe, expect, it } from 'vitest'
import { changes } from './fx'
import { newGame, start, TOTAL } from './rules'

const playing = () => start(newGame())

describe('Space Defender effect events', () => {
  it('reports each invader that was shot, where it stood and what it was worth', () => {
    const a = playing()
    const b = { ...a, enemies: a.enemies.map((e, i) => (i === 7 ? false : e)) }
    const { kills, hit } = changes(a, b)
    expect(kills).toEqual([{ x: a.formX + 32 + 10, y: a.formY + 24 + 7, row: 1, points: 30 }])
    expect(hit).toBe(false)
  })
  it('reports the last invader when the next wave has already been dealt', () => {
    const a = { ...playing(), enemies: Array<boolean>(TOTAL).fill(false).map((_, i) => i === 3) }
    expect(changes(a, { ...playing(), wave: 2 }).kills).toHaveLength(1)
  })
  it('reports a hit on the ship, and nothing for a new game', () => {
    const a = playing()
    expect(changes(a, { ...a, lives: 2 }).hit).toBe(true)
    expect(changes({ ...a, enemies: a.enemies.map(() => false), lives: 1 }, newGame())).toEqual({ kills: [], hit: false })
  })
})
