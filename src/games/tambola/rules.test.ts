import { describe, expect, it } from 'vitest'
import { createRandom } from '../../lib/rng'
import { BOGEY, call, calledSet, claim, computerClaims, earned, makeTicket, mark, newGame, numbersOn, scoreFor } from './rules'

describe('tambola rules', () => {
  it('makes valid tickets: 15 numbers, five a row, every column used, columns in range and ascending', () => {
    const random = createRandom('tickets')
    for (let k = 0; k < 200; k++) {
      const t = makeTicket(random)
      expect(numbersOn(t)).toHaveLength(15)
      for (const row of t) expect(row.filter((n) => n !== null)).toHaveLength(5)
      for (let c = 0; c < 9; c++) {
        const col = t.map((row) => row[c]).filter((n): n is number => n !== null)
        expect(col.length).toBeGreaterThan(0)
        const lo = c === 0 ? 1 : c * 10
        const hi = c === 8 ? 90 : c * 10 + 9
        for (const n of col) expect(n >= lo && n <= hi).toBe(true)
        expect([...col].sort((a, b) => a - b)).toEqual(col)
      }
      expect(new Set(numbersOn(t)).size).toBe(15)
    }
  })
  it('calls all ninety numbers once each, in a seeded order', () => {
    let s = newGame('calls')
    for (let i = 0; i < 90; i++) s = call(s)
    expect(calledSet(s).size).toBe(90)
    expect(s.over).toBe(true)
    expect(newGame('calls').draw).toEqual(s.draw)
  })
  it('only lets you mark numbers that have been called', () => {
    let s = newGame('mark')
    const n = numbersOn(s.seats[0].ticket)[0]
    expect(mark(s, 0, n)).toBe(s)
    while (!calledSet(s).has(n)) s = call(s)
    s = mark(s, 0, n)
    expect(s.seats[0].marked.has(n)).toBe(true)
    expect(mark(s, 0, n).seats[0].marked.has(n)).toBe(false)
  })
  it('a right claim wins the prize; a bogey costs points', () => {
    let s = newGame('claim')
    const bad = claim(s, 0, 'top')
    expect(bad.ok).toBe(false)
    expect(bad.state.seats[0].points).toBe(-BOGEY)
    expect(scoreFor(bad.state)).toBe(0)
    const top = s.seats[0].ticket[0].filter((n): n is number => n !== null)
    while (!top.every((n) => calledSet(s).has(n))) s = call(s)
    for (const n of top) s = mark(s, 0, n)
    expect(earned(s.seats[0].ticket, 'top', s.seats[0].marked)).toBe(true)
    const good = claim(s, 0, 'top')
    expect(good.ok).toBe(true)
    expect(good.state.claimed.top).toBe(0)
    expect(claim(good.state, 1, 'top').ok).toBe(false)
  })
  it('computer players mark every number and know what they can claim', () => {
    let s = newGame('cpu')
    while (!s.over && !computerClaims(s, 1).includes('full')) s = call(s)
    expect(numbersOn(s.seats[1].ticket).every((n) => s.seats[1].marked.has(n))).toBe(true)
  })
})
