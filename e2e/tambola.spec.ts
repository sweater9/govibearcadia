import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('mark called numbers, a wrong claim is a bogey, and the game is saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/tambola?seed=e2e')
  await page.getByRole('button', { name: 'Play with the computer' }).click()
  await page.getByRole('combobox', { name: 'Calling speed' }).selectOption('Fast')
  await page.clock.runFor(1000)
  // Wait for a number on the ticket to be called, then mark it.
  const called = page.locator('.tb-num[data-called]')
  for (let i = 0; i < 60 && !(await called.count()); i++) await page.clock.runFor(2300)
  await called.first().click()
  await expect(page.locator('.tb-num[data-marked]')).toHaveCount(1)
  await page.getByRole('button', { name: /Full House/ }).click()
  await expect(page.getByText(/bogey/)).toBeVisible()
  await expect(page.getByTestId('tb-score')).toHaveText('-15')
  for (let i = 0; i < 120 && !(await page.getByText(/Game over|You win!/).count()); i++) await page.clock.runFor(2300)
  await expect(page.getByText(/Game over|You win!/)).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'tambola', won: false, score: 0 })
})

test('the family caller shows the board and calls the next number on request', async ({ page }) => {
  await page.goto('/play/tambola?seed=e2e')
  await page.getByRole('button', { name: 'Call for a family game' }).click()
  await page.getByRole('button', { name: 'Call next number' }).click()
  await expect(page.getByTestId('tb-last')).toHaveText(/^\d+$/)
  await expect(page.locator('.tb-board [data-called]')).toHaveCount(1)
})
