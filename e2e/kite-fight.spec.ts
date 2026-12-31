import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('holding pulls your kite, and losing all three kites ends the game, saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/kite-fight?seed=e2e')
  await expect(page.locator('.kf-field')).toBeVisible()
  await page.getByRole('button', { name: 'Fly' }).click()
  const kite = page.locator('.kf-kite').last()
  const at = await kite.getAttribute('transform')
  await page.keyboard.down('Space')
  await page.clock.runFor(600)
  await page.keyboard.up('Space')
  expect(await kite.getAttribute('transform')).not.toBe(at)
  await expect(page.locator('.kf-flyer').first()).not.toHaveAttribute('data-pulling', 'true')
  // Never pull again: the kite sinks onto the rooftops or gets cut, three times.
  for (let i = 0; i < 120 && !(await page.getByText(/Out of kites|You rule the sky!/).count()); i++) await page.clock.runFor(1000)
  await expect(page.getByText('Out of kites')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'kite-fight', won: false })
})
