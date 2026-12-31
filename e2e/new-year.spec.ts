import { expect, test } from '@playwright/test'

test('the New Year banner shows on the home page on 1 January 2027 only, and fits a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const [day, shown] of [['2026-12-31T12:00:00', 0], ['2027-01-01T12:00:00', 1], ['2027-01-02T12:00:00', 0]] as const) {
    await page.clock.setFixedTime(new Date(day))
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('.ny-banner')).toHaveCount(shown)
  }
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00'))
  await page.goto('/')
  await expect(page.getByText('Happy New Year 2027')).toBeVisible()
  const fits = await page.locator('.ny-banner p').evaluate((p) => { const r = p.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth })
  expect(fits).toBe(true)
  await page.goto('/play/neon-merge')
  await expect(page.locator('.game-shell')).toBeVisible()
  await expect(page.locator('.ny-banner')).toHaveCount(0)
})
