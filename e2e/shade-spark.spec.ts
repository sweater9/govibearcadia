import { expect, test } from '@playwright/test'

// The 3D game is a pre-built bundle in a frame: these tests cover what the arcade controls (embedding, headers,
// offline, no outside requests) and that the game itself starts and reacts to real input.

test('Shade & Spark loads in its frame, starts a sector and makes no outside requests', async ({ page }) => {
  const origin = new URL(test.info().project.use.baseURL ?? 'http://localhost:4173').origin
  const outside: string[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith(origin) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) outside.push(r.url())
  })
  const csp: string[] = []
  page.on('console', (m) => {
    if (/content security policy|refused to/i.test(m.text())) csp.push(m.text())
  })

  await page.goto('/play/shade-spark')
  const frame = page.frameLocator('iframe[title^="Shade & Spark"]')
  await expect(frame.getByRole('heading', { name: 'Shade & Spark' })).toBeVisible({ timeout: 30_000 })
  await frame.getByRole('button', { name: 'Start Infiltration' }).click()
  // The start screen closes and the HUD shows the first sector with its nodes still to hack.
  await expect(frame.getByRole('heading', { name: 'Shade & Spark' })).toBeHidden()
  await expect(frame.locator('#hud-sector')).toHaveText('1')
  await expect(frame.locator('#hud-nodes')).toHaveText(/^0\/\d+$/)
  // Real input reaches the game: a dash starts the cooldown, so the dash bar drops below full.
  await frame.locator('#gameCanvas').click()
  await page.keyboard.press('Space')
  await expect.poll(async () => frame.locator('#dash-fill').evaluate((el) => parseInt((el as HTMLElement).style.width, 10))).toBeLessThan(100)

  expect(outside, 'requests outside the arcade').toEqual([])
  expect(csp, 'content security policy violations').toEqual([])
})

test('the bundle is served frameable only for its own folder', async ({ request }) => {
  const game = await request.get('/games/shade-spark/index.html')
  expect(game.status()).toBe(200)
  expect(game.headers()['x-frame-options']).toBe('SAMEORIGIN')
  expect(game.headers()['content-security-policy']).toContain("frame-ancestors 'self'")
  const home = await request.get('/')
  expect(home.headers()['x-frame-options']).toBe('DENY')
  expect(home.headers()['content-security-policy']).toContain("frame-ancestors 'none'")
})

test('Shade & Spark still starts with the network off after the first visit', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  await page.goto('/play/shade-spark')
  const frame = page.frameLocator('iframe[title^="Shade & Spark"]')
  await expect(frame.getByRole('heading', { name: 'Shade & Spark' })).toBeVisible({ timeout: 30_000 })
})

test('the New badge lasts one month, and no card says Original', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2027, 0, 20, 12))
  await page.goto('/')
  const card = page.locator('.game-card', { has: page.getByRole('link', { name: 'Shade & Spark' }) }).first()
  await expect(card.getByText('New', { exact: true })).toBeVisible()
  await expect(page.locator('.game-card .badge', { hasText: 'Original' })).toHaveCount(0)
  // Past a month from the newest game too (Comet Caravan, added on 2 January).
  await page.clock.setFixedTime(new Date(2027, 1, 3, 12))
  await page.reload()
  await expect(card).toBeVisible()
  await expect(page.locator('.badge-new')).toHaveCount(0)
})
