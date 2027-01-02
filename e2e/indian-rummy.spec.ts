import { expect, test } from '@playwright/test'
import { chooseAction } from '../src/games/rummy/bot'
import { nearlyWon } from '../src/games/rummy/endgame'
import { newPool, startDeal } from '../src/games/rummy/pool'
import { applyAction, scoringPlan, type Action } from '../src/games/rummy/rules'
import { expectRows, overflowsHorizontally, readTable } from './helpers'

test('a new game deals 13 cards, a draw makes 14, and the stock shrinks', async ({ page }) => {
  await page.goto('/play/indian-rummy?seed=e2e-rummy')
  await page.getByRole('button', { name: 'Start game' }).click()
  await expect(page.locator('.rm-hand .rm-card')).toHaveCount(13)
  await page.getByRole('button', { name: /Draw from the stock/ }).click()
  await expect(page.locator('.rm-hand .rm-card')).toHaveCount(14)
  await expect(page.getByRole('button', { name: /Draw from the stock, 77 cards/ })).toBeDisabled()
  expect(await overflowsHorizontally(page)).toBe(false)
})

test('a staged pool is won with real clicks, the result is saved once, and the next deals carry points', async ({ page }) => {
  const { seed, limit, past, actions, declare } = nearlyWon('e2e-rummy-')
  await page.addInitScript(([key, value]) => { if (!sessionStorage.getItem('staged')) { localStorage.setItem(key, value); sessionStorage.setItem('staged', '1') } }, ['govibearcadia.rummy.v1', JSON.stringify({ players: 2, seed, limit, deals: [...past, actions], startedAt: 1, layout: declare.groups, fair: true })])
  await page.goto(`/play/indian-rummy?seed=${seed}`)
  await expect(page.locator('.rm-group[data-kind="pure"]').first()).toBeVisible()
  await expect(page.getByRole('list', { name: 'Players and points' })).toContainText(`/${limit}`)
  await page.locator(`.rm-hand [data-card="${declare.card}"]`).click()
  await page.getByRole('button', { name: 'Declare' }).click()
  await expect(page.locator('.rm-status.win-message')).toContainText('You win the pool')
  const board = page.getByRole('table', { name: 'Scoreboard' })
  await expect(board.getByRole('row', { name: /You/ })).toContainText('1st')
  await expect(board.getByRole('row', { name: /Computer 1/ })).toContainText('Out')
  expect(await overflowsHorizontally(page)).toBe(false)
  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'indian-rummy', won: true })
  await page.reload()
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible()
  await expectRows(page, 'history', 1)
})

test('drawing names the card and marks it in the hand', async ({ page }) => {
  await page.goto('/play/indian-rummy?seed=e2e-rummy-draw')
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.getByRole('button', { name: /Draw from the stock/ }).click()
  await expect(page.locator('.rm-hand .rm-card[data-new]')).toHaveCount(1)
  await expect(page.locator('.rm-status')).toContainText(/You drew .+ from the stock/)
})

test('pressing S draws from the stock', async ({ page }) => {
  await page.goto('/play/indian-rummy?seed=e2e-rummy-key')
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.keyboard.press('s')
  await expect(page.locator('.rm-hand .rm-card')).toHaveCount(14)
})

test('dropping out of a deal costs 20 before the first draw and is shown in the points', async ({ page }) => {
  await page.goto('/play/indian-rummy?seed=e2e-rummy-drop')
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.getByRole('button', { name: 'Drop (20)' }).click()
  await expect(page.getByRole('table', { name: 'Scoreboard' }).getByRole('row', { name: /You/ })).toContainText('+20')
  expect(await overflowsHorizontally(page)).toBe(false)
})

test('when a computer declares, your hand is shown in the groups it was scored by, above every total', async ({ page }) => {
  // Play a four-player deal by computer, and stop just before a rival declares against a hand that holds a pure sequence.
  const staged = () => {
    for (let n = 0; n < 400; n++) {
      const seed = `e2e-rummy-loss-${n}`
      let { state } = startDeal(newPool(4), seed)
      const actions: Action[] = []
      while (state.phase !== 'done' && actions.length < 600) {
        const a = chooseAction(state)
        actions.push(a)
        state = applyAction(state, a)
      }
      const plan = scoringPlan(state.hands[0], state.wild)
      if (actions[actions.length - 1].type === 'declare' && state.winner !== 0 && state.out[0] === null && plan.pure && plan.groups.length > 1 && plan.points > 0) return { seed, actions: actions.slice(0, -1), groups: plan.groups.length, points: state.scores![0] }
    }
    throw new Error('no seed found')
  }
  const { seed, actions, groups, points } = staged()
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), ['govibearcadia.rummy.v1', JSON.stringify({ players: 4, seed, limit: 300, deals: [actions], startedAt: 1, layout: [], fair: true })])
  await page.goto(`/play/indian-rummy?seed=${seed}`)
  await expect(page.locator('.rm-status')).toContainText(`You score ${points},`)
  const board = page.getByRole('table', { name: 'Scoreboard' })
  await expect(board.getByRole('row')).toHaveCount(5)
  await expect(board.getByRole('row', { name: /You/ })).toContainText(`+${points}`)
  await expect(page.locator('.rm-group:not([data-kind="loose"]):not([data-kind="none"])')).toHaveCount(groups)
  expect(await overflowsHorizontally(page)).toBe(false)
})
