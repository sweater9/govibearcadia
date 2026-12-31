import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { dealQuiz } from '../src/games/trivia/rules'
import { dailySeed } from '../src/lib/rng'

test('ten right answers win, are saved once, and start a streak for today', async ({ page }) => {
  await page.goto('/play/daily-trivia')
  const cards = dealQuiz(dailySeed())
  await page.getByRole('button', { name: 'Start' }).click()
  for (const c of cards) {
    await expect(page.locator('.tq-q')).toHaveText(c.q)
    await page.keyboard.press(String(c.answer + 1))
    await expect(page.locator('.tq-opt[data-right]')).toHaveCount(1)
    await page.getByRole('button', { name: /Next question|See results/ }).click()
  }
  await expect(page.getByText('Well played!')).toBeVisible()
  await expect(page.getByText(/1\s*day streak/)).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'daily-trivia', won: true })
})

test('a question left too long runs out of time', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/daily-trivia?seed=2027-01-01')
  await page.getByRole('button', { name: 'Start' }).click()
  await page.clock.runFor(16_000)
  await expect(page.getByText('Out of time.')).toBeVisible()
})
