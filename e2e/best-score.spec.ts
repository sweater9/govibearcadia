import { expect, test } from '@playwright/test'
import { hitTarget } from './helpers'

test('the best score shows on the game page, a better run is announced, and it survives a reload', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/pulse-tap?daily=none')
  const best = page.locator('.best-score')
  await expect(best).toHaveCount(0) // nothing to show before the first run
  const run = async (hits: number, start: string) => {
    await page.getByRole('button', { name: start }).click()
    for (let i = 0; i < hits; i++) await hitTarget(page)
    await page.clock.runFor(30_000)
    await expect(page.getByText('Run complete')).toBeVisible()
  }
  const shown = async () => Number((await best.locator('b').innerText()).replace(/\D/g, ''))
  await run(2, 'Start run')
  await expect(best).toContainText('Your best:')
  const first = await shown()
  await run(1, 'Play again')
  await expect(best).toContainText('Your best:')
  expect(await shown()).toBe(first)
  await run(4, 'Play again')
  await expect(best).toContainText('New best:')
  const top = await shown()
  expect(top).toBeGreaterThan(first)
  await page.reload()
  await expect(best).toHaveText(`Your best: ${top.toLocaleString('en-US')}`)
})
