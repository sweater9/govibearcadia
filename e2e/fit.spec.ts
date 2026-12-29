import { expect, test } from '@playwright/test'
import { FITS, type Fit } from '../src/lib/fit'

// Boards fill the panel on a computer: each one is limited only by the panel's width, the screen's height, or its own cap.
test('every fitted board uses the room it has on a 1440x900 screen', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'wide screens only')
  test.setTimeout(240_000)
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const [id, fit] of Object.entries(FITS) as [string, Fit][]) {
    await page.goto(`/play/${id}`)
    if (id === 'chess') await page.getByRole('button', { name: 'Play White' }).click()
    const board = page.locator(fit.board).first()
    await expect(board).toBeVisible()
    const read = () => board.evaluate((el) => {
      const b = el.getBoundingClientRect()
      const p = document.querySelector('.game-shell')!.getBoundingClientRect()
      const under = Array.from(document.querySelectorAll('.game-shell :is(button, select, input)')).map((x) => x.getBoundingClientRect()).filter((r) => r.height && r.top >= b.bottom - 1).map((r) => r.bottom)
      return { w: b.width, bottom: b.bottom, low: Math.max(b.bottom, ...under), panel: p.width }
    })
    await expect.poll(async () => {
      const r = await read()
      return r.w >= r.panel * 0.85 || r.low >= 900 - 90 || (!!fit.max && r.w >= fit.max * 0.95)
    }, { message: `${id} fills the panel or the height` }).toBe(true)
    expect((await read()).bottom, `${id} is fully on screen`).toBeLessThanOrEqual(900)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${id}: no sideways scroll`).toBeLessThanOrEqual(0)
  }
})

test('the board refits when the window changes, and gives way to the phone layout', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'wide screens only')
  const width = () => page.locator('.merge-board').evaluate((el) => el.getBoundingClientRect().width)
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/play/neon-merge')
  await expect.poll(width).toBeGreaterThan(560)
  await page.setViewportSize({ width: 1280, height: 720 })
  await expect.poll(width).toBeLessThan(460)
  await page.setViewportSize({ width: 390, height: 800 })
  await expect(page.locator('.game-shell [data-fit]')).toHaveCount(0)
  expect(await width()).toBeLessThanOrEqual(390)
})

test('Apex Sprint draws at the screen sharpness', async ({ page }) => {
  await page.goto('/play/apex-sprint')
  const sharp = () => page.locator('.ax-view').evaluate((c: HTMLCanvasElement) => c.width / c.clientWidth / Math.min(2, devicePixelRatio))
  await expect.poll(sharp).toBeGreaterThan(0.99)
})
