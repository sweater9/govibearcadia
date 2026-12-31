import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('typing a falling word zaps it, and the run ends and is saved once when words land', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/neon-type?seed=e2e')
  await expect(page.locator('.nt-field')).toBeVisible()
  await page.getByRole('button', { name: 'Start' }).click()
  const word = page.locator('.nt-word text').first()
  for (let i = 0; i < 40 && !(await word.count()); i++) await page.clock.runFor(100)
  const text = (await word.textContent())!.trim()
  await page.keyboard.type(text)
  await expect(page.locator('.game-toolbar strong').first()).not.toHaveText('0')
  await expect(page.locator('.nt-word')).toHaveCount(0)
  // Leave the next words alone until three land.
  for (let i = 0; i < 120 && !(await page.getByText('The city went dark').count()); i++) await page.clock.runFor(1000)
  await expect(page.getByText('The city went dark')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'neon-type', won: false })
  expect(Number(row.score)).toBeGreaterThan(0)
})

test('the text box takes typing too, as a phone keyboard would', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/neon-type?seed=e2e')
  await page.getByRole('button', { name: 'Start' }).click()
  const word = page.locator('.nt-word text').first()
  for (let i = 0; i < 40 && !(await word.count()); i++) await page.clock.runFor(100)
  const text = (await word.textContent())!.trim()
  await page.getByRole('textbox', { name: 'Type the falling words' }).fill(text.slice(0, 1))
  await expect(page.getByTestId('nt-typed')).toHaveText(text.slice(0, 1))
})
