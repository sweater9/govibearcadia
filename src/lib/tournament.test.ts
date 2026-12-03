import { describe, expect, it } from 'vitest'
import { bracketSize, champion, currentMatch, isTournamentGame, makeBracket, ready, record, roundName, seedOrder, withdraw } from './tournament'
import { createRandom } from './rng'

const order = (n: number) => Array.from({ length: n }, (_, i) => i)

describe('tournament bracket', () => {
  it('needs three to eight players and rounds the bracket up to four or eight places', () => {
    expect(() => makeBracket(order(2))).toThrow()
    expect(() => makeBracket(order(9))).toThrow()
    expect([3, 4, 5, 8].map(bracketSize)).toEqual([4, 4, 8, 8])
    expect(makeBracket(order(4)).matches).toHaveLength(3)
    expect(makeBracket(order(8)).matches).toHaveLength(7)
  })

  it('gives the byes to the top seeds and moves those players straight on', () => {
    const three = makeBracket(order(3)) // seeds 0,1,2; seed 3 is empty, so seed 0 has a bye
    expect(three.matches[0]).toMatchObject({ a: 0, b: null, winner: 0, how: 'bye' })
    expect(three.matches[2].a).toBe(0)
    expect(ready(three.matches[1])).toBe(true)
    const six = makeBracket(order(6))
    expect(six.matches.filter((m) => m.how === 'bye').map((m) => m.winner).sort()).toEqual([0, 1])
    expect(makeBracket(order(7)).matches.filter((m) => m.how === 'bye')).toHaveLength(1)
    expect(makeBracket(order(8)).matches.filter((m) => m.how === 'bye')).toHaveLength(0)
  })

  it('advances winners round by round to a champion, and ignores nonsense results', () => {
    let b = makeBracket(order(4))
    expect(champion(b)).toBeNull()
    const [m0, m1] = b.matches
    expect(record(b, m0.id, 99)).toBe(b) // not a player in that match
    expect(record(b, 2, 0)).toBe(b) // the final has no players yet
    b = record(b, m0.id, m0.a!)
    expect(record(b, m0.id, m0.b!)).toBe(b) // already decided
    b = record(b, m1.id, m1.b!)
    expect(b.matches[2]).toMatchObject({ a: m0.a, b: m1.b })
    expect(currentMatch(b, m0.a!)?.id).toBe(2)
    expect(currentMatch(b, m0.b!)).toBeNull()
    b = record(b, 2, m1.b!)
    expect(champion(b)).toBe(m1.b)
    expect(b.matches.every((m) => m.winner !== null)).toBe(true)
  })

  it('plays out an eight-player bracket with seven results and one champion', () => {
    let b = makeBracket(order(8))
    for (let guard = 0; guard < 10 && champion(b) === null; guard++) {
      const m = b.matches.find(ready)!
      b = record(b, m.id, m.a!)
    }
    expect(champion(b)).not.toBeNull()
    expect(b.matches.filter((m) => m.how === 'played')).toHaveLength(7)
  })

  it('hands a withdrawn player\'s matches to their opponents, now and in later rounds', () => {
    let b = makeBracket(order(4))
    const gone = new Set([b.matches[0].a!])
    b = withdraw(b, gone)
    expect(b.matches[0]).toMatchObject({ winner: b.matches[0].b, how: 'walkover' })
    // Withdrawing after reaching the final gives the final to the other finalist.
    const m1 = b.matches[1]
    b = record(b, m1.id, m1.a!)
    const finalist = b.matches[2].a!
    b = withdraw(b, new Set([finalist]))
    expect(champion(b)).toBe(b.matches[2].b)
  })

  it('seeds in a reproducible random order that covers every player once', () => {
    const a = seedOrder(7, createRandom('t'))
    expect(a).toEqual(seedOrder(7, createRandom('t')))
    expect([...a].sort()).toEqual(order(7))
  })

  it('names the rounds and knows which games it supports', () => {
    const b = makeBracket(order(8))
    expect([0, 1, 2].map((r) => roundName(b, r))).toEqual(['Quarter-finals', 'Semi-finals', 'Final'])
    expect(isTournamentGame('connect-four')).toBe(true)
    expect(isTournamentGame('tic-tac-toe')).toBe(false)
  })
})
