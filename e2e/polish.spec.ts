import { expect, test } from '@playwright/test'

test('page size is chosen on the Passport, applies to the whole page and survives a reload', async ({ page }) => {
  await page.goto('/passport')
  await page.getByRole('radio', { name: 'Larger' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-size', 'larger')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-size', 'larger')
  await expect(page.getByRole('radio', { name: 'Larger' })).toHaveAttribute('aria-checked', 'true')
  await page.getByRole('radio', { name: 'Normal' }).click()
  await expect(page.locator('html')).not.toHaveAttribute('data-size', /.+/)
})

test('Report a problem from the footer names the page, and the GitHub link carries it without any query string', async ({ page }) => {
  await page.goto('/play/tic-tac-toe?seed=secret123')
  await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'Report a problem' }).click()
  await expect(page).toHaveURL(/\/about\?from=.*#report/)
  const report = page.getByLabel('Report a problem')
  await expect(report).toContainText('/play/tic-tac-toe')
  await report.getByLabel('What happened?').fill('The board froze')
  const href = await report.getByRole('link', { name: /Open a report on GitHub/ }).getAttribute('href')
  const url = new URL(href!)
  expect(url.origin).toBe('https://github.com')
  const body = url.searchParams.get('body')!
  expect(body).toContain('The board froze')
  expect(body).toContain('Page: /play/tic-tac-toe')
  expect(body).not.toContain('secret123')
})

test('About says whether the games are saved for offline play', async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByRole('status').filter({ hasText: /offline play/ })).toContainText('Ready for offline play', { timeout: 15_000 })
})
