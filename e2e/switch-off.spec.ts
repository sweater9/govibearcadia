import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { newPuzzle, shortest } from '../src/games/lights/rules'

test('the seeded board solved in the fewest presses scores 1000 and is saved once', async ({ page }) => {
  await page.goto('/play/switch-off?seed=e2e')
  await expect(page.locator('.so-board')).toBeVisible()
  const p = newPuzzle('e2e', 1)
  await expect(page.getByTestId('so-lit')).toHaveText(String(p.lights.filter(Boolean).length))
  const cells = page.locator('.so-light')
  for (const i of shortest(p.lights, p.size)) await cells.nth(i).click()
  await expect(page.getByText('All lights off!')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'switch-off', won: true, score: 1000 })
})

test('keys move between lights and press them, and Z undoes', async ({ page }) => {
  await page.goto('/play/switch-off?seed=e2e')
  await page.locator('.so-light').first().focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.getByTestId('so-moves')).toHaveText('1')
  await page.keyboard.press('z')
  await expect(page.getByTestId('so-moves')).toHaveText('2')
  await expect(page.getByTestId('so-lit')).toHaveText(String(newPuzzle('e2e', 1).lights.filter(Boolean).length))
})
