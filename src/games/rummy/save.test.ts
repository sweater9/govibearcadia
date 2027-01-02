import { beforeEach, expect, it } from 'vitest'
import { chooseAction } from './bot'
import { newPool, startDeal } from './pool'
import { applyAction, penaltyPoints, type Action } from './rules'
import { loadMatch, saveMatch } from './save'

beforeEach(() => localStorage.clear())

/** A computer-only deal that ends with a declaration where the two rules score the loser differently. */
function dealWithADifference() {
  for (let n = 0; n < 300; n++) {
    const seed = `save-${n}`
    let { state } = startDeal(newPool(2), seed)
    const actions: Action[] = []
    while (state.phase !== 'done' && actions.length < 600) {
      const a = chooseAction(state)
      actions.push(a)
      state = applyAction(state, a)
    }
    if (actions[actions.length - 1].type !== 'declare') continue
    const loser = 1 - state.winner!
    const fair = penaltyPoints(state.hands[loser], state.wild)
    const strict = penaltyPoints(state.hands[loser], state.wild, true)
    if (fair !== strict) return { seed, actions, loser, fair, strict }
  }
  throw new Error('no such deal')
}

it('a pool saved before the fairer points is finished under its own rule; a new one uses the fairer points', () => {
  const { seed, actions, loser, fair, strict } = dealWithADifference()
  const save = { players: 2, seed, limit: 300, deals: [actions], startedAt: 1, layout: [] }
  localStorage.setItem('govibearcadia.rummy.v1', JSON.stringify(save))
  const old = loadMatch()!
  expect(old.state.scores![loser]).toBe(strict)
  saveMatch(old) // saving again keeps the rule
  expect(loadMatch()!.state.scores![loser]).toBe(strict)
  localStorage.setItem('govibearcadia.rummy.v1', JSON.stringify({ ...save, fair: true }))
  const now = loadMatch()!
  expect(now.state.scores![loser]).toBe(fair)
  saveMatch(now)
  expect(loadMatch()!.state.scores![loser]).toBe(fair)
}, 60_000)
