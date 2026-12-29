import { expect, test } from '@playwright/test'

// The 3D game is a pre-built bundle in a frame: these tests cover what the arcade controls (embedding, headers,
// offline, no outside requests) and that the game itself starts and reacts to real input.

test('Solaris Rush loads in its frame, starts a race and makes no outside requests', async ({ page }) => {
  const origin = new URL(test.info().project.use.baseURL ?? 'http://localhost:4173').origin
  const outside: string[] = []
  page.on('request', (r) => {
    if (!r.url().startsWith(origin) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) outside.push(r.url())
  })
  const csp: string[] = []
  page.on('console', (m) => {
    if (/content security policy|refused to/i.test(m.text())) csp.push(m.text())
  })

  await page.goto('/play/solaris-rush')
  const frame = page.frameLocator('iframe[title^="Solaris Rush"]')
  await expect(frame.getByText('SOLARIS RUSH').first()).toBeVisible({ timeout: 30_000 })
  // The Share button's script is a separate file, so the strict CSP lets it run.
  await expect(frame.getByRole('button', { name: /share/i })).toBeVisible()
  await frame.getByRole('button', { name: 'PLAY' }).click()
  // The race HUD appears once the countdown is over.
  await expect(frame.getByRole('button', { name: 'NITRO' })).toBeVisible({ timeout: 20_000 })

  expect(outside, 'requests outside the arcade').toEqual([])
  expect(csp, 'content security policy violations').toEqual([])
})

test('the bundle is served frameable only for its own folder', async ({ request }) => {
  const game = await request.get('/games/solaris-rush/index.html')
  expect(game.status()).toBe(200)
  expect(game.headers()['x-frame-options']).toBe('SAMEORIGIN')
  expect(game.headers()['content-security-policy']).toContain("frame-ancestors 'self'")
  const home = await request.get('/')
  expect(home.headers()['x-frame-options']).toBe('DENY')
  expect(home.headers()['content-security-policy']).toContain("frame-ancestors 'none'")
})

test('Solaris Rush still starts with the network off after the first visit', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  await page.goto('/play/solaris-rush')
  const frame = page.frameLocator('iframe[title^="Solaris Rush"]')
  await expect(frame.getByText('SOLARIS RUSH').first()).toBeVisible({ timeout: 30_000 })
})
