import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('shooting and keeping with the keyboard plays out a shootout, saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/penalty-shootout?seed=e2e')
  await expect(page.locator('.ps-field')).toBeVisible()
  await page.getByRole('button', { name: 'Kick off' }).click()
  const field = page.locator('.ps-field')
  for (let i = 0; i < 300 && (await field.getAttribute('data-phase')) !== 'over'; i++) {
    const phase = await field.getAttribute('data-phase')
    if (phase === 'aim') {
      await page.keyboard.press('ArrowLeft')
      await page.keyboard.press('Space')
      await page.clock.runFor(500)
      await page.keyboard.press('Space')
    } else if (phase === 'incoming') await page.keyboard.press('ArrowLeft')
    await page.clock.runFor(400)
  }
  await expect(field).toHaveAttribute('data-phase', 'over')
  const you = Number(await page.getByTestId('ps-you').textContent())
  const cpu = Number(await page.getByTestId('ps-cpu').textContent())
  expect(you).not.toBe(cpu)
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'penalty-shootout', won: you > cpu })
})

test('a tap on the goal aims and starts the power bar, and a second tap kicks', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/penalty-shootout?seed=e2e')
  await page.getByRole('button', { name: 'Kick off' }).click()
  const box = (await page.locator('.ps-field').boundingBox())!
  await page.mouse.click(box.x + box.width * 0.75, box.y + box.height * 0.45)
  await expect(page.locator('.ps-power')).toBeVisible()
  await page.clock.runFor(500)
  await page.mouse.click(box.x + box.width * 0.75, box.y + box.height * 0.45)
  await page.clock.runFor(2500)
  await expect(page.locator('.ps-dots i[data-r]')).toHaveCount(1)
})
