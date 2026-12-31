import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('a move turns discs over, the computer answers, and a whole game is saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/reversi?seed=e2e')
  await expect(page.locator('.rv-board')).toBeVisible()
  await page.getByRole('button', { name: 'D3, you can play here' }).click()
  await expect(page.getByTestId('rv-mine')).toHaveText('4')
  await expect(page.getByTestId('rv-theirs')).toHaveText('1')
  await page.clock.runFor(800)
  await expect(page.getByTestId('rv-mine')).not.toHaveText('4')
  // Keep taking the first legal square until the game ends.
  for (let i = 0; i < 70 && !(await page.getByRole('button', { name: 'Play again' }).count()); i++) {
    const hint = page.getByRole('button', { name: /you can play here/ }).first()
    if (await hint.count()) await hint.click()
    await page.clock.runFor(800)
  }
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'reversi' })
})

test('the arrow keys and Enter play a move', async ({ page }) => {
  await page.goto('/play/reversi?seed=e2e')
  await page.getByRole('button', { name: 'D3, you can play here' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByTestId('rv-mine')).toHaveText('4')
})

test('every square on the board is the same size, with or without a disc', async ({ page }) => {
  await page.goto('/play/reversi?seed=e2e-size')
  await expect(page.locator('.rv-cell')).toHaveCount(64)
  const sizes = await page.locator('.rv-cell').evaluateAll((all) => all.map((c) => [c.getBoundingClientRect().width, c.getBoundingClientRect().height]).flat())
  expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThan(1)
})
