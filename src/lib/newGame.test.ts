import { expect, it } from 'vitest'
import { games } from '../data/games'
import { isNewGame } from './newGame'

it('is new for one month, then not', () => {
  expect(isNewGame('2026-12-31', new Date(2027, 0, 1, 23))).toBe(true)
  expect(isNewGame('2026-12-31', new Date(2027, 0, 30, 23, 59))).toBe(true)
  expect(isNewGame('2026-12-31', new Date(2027, 0, 31))).toBe(false)
  expect(isNewGame('2027-01-31', new Date(2027, 1, 27, 23, 59))).toBe(true)
  expect(isNewGame('2027-01-31', new Date(2027, 1, 28))).toBe(false)
  expect(isNewGame(undefined, new Date())).toBe(false)
})
it('every added date in the registry is a real YYYY-MM-DD day', () => {
  for (const g of games) if (g.added) expect(new Date(`${g.added}T00:00:00Z`).toISOString().slice(0, 10), g.id).toBe(g.added)
})
