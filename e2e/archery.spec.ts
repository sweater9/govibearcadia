import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('ten arrows shot with the keyboard finish the round, which is saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/archery?seed=e2e')
  await expect(page.locator('.ar-field')).toBeVisible()
  await page.getByRole('button', { name: 'Start' }).click()
  for (let i = 0; i < 10; i++) {
    await page.keyboard.down('Space')
    await page.clock.runFor(400)
    await page.keyboard.up('Space')
    await page.clock.runFor(600)
    await expect(page.locator('.ar-hit')).toHaveCount(i + 1)
  }
  await expect(page.getByText(/You beat the score!|Round over/)).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'archery' })
})

test('holding on the target draws, and letting go shoots where you aimed', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/archery?seed=e2e')
  await page.getByRole('button', { name: 'Start' }).click()
  const box = (await page.locator('.ar-field').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.clock.runFor(300)
  await expect(page.locator('.ar-draw')).toBeVisible()
  await page.mouse.up()
  await expect(page.getByTestId('ar-call')).toBeVisible()
  await expect(page.locator('.ar-hit')).toHaveCount(1)
})
