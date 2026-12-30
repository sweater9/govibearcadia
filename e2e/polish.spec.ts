import { expect, test, type Page } from '@playwright/test'

// The parts every game shares: one table, one look for buttons you cannot press, and words kept off the board.

const box = async (page: Page, sel: string) => (await page.locator(sel).first().boundingBox())!
const apart = (a: { x: number; y: number; width: number; height: number }, b: typeof a) => a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y

test('card games share one table, and the title line one colour', async ({ page }) => {
  const felts = new Set<string>()
  const lines = new Set<string>()
  for (const [id, felt] of [['durak', '.du-felt'], ['scopa', '.sc-felt'], ['cribbage', '.cb-felt'], ['call-break', '.cb-table'], ['klondike', '.kl-board'], ['blackjack', '.bj-table'], ['slap-pile', '.sp-felt']]) {
    await page.goto(`/play/${id}`)
    await expect(page.locator(felt).first()).toBeVisible()
    felts.add(await page.locator(felt).first().evaluate((e) => getComputedStyle(e).backgroundImage))
    lines.add(await page.locator('.play-title .eyebrow').first().evaluate((e) => getComputedStyle(e).color))
  }
  expect(felts.size).toBe(1)
  expect(lines.size).toBe(1)
})

test('a button you cannot press looks different from one you can', async ({ page }) => {
  await page.goto('/play/cribbage?seed=a')
  const send = page.getByRole('button', { name: /^Send to/ })
  await expect(send).toBeDisabled()
  const look = () => send.evaluate((e) => getComputedStyle(e).backgroundColor)
  const off = await look()
  await page.keyboard.press('1')
  await page.keyboard.press('2')
  await expect(send).toBeEnabled()
  expect(await look()).not.toBe(off)
})

test('a hand is never see-through', async ({ page }) => {
  await page.goto('/play/durak?seed=a')
  await expect(page.locator('button.du-card').first()).toBeVisible()
  const faded = await page.locator('button.du-card').evaluateAll((all) => all.filter((e) => getComputedStyle(e).opacity !== '1').length)
  expect(faded).toBe(0)
})

test('help text sits clear of the board', async ({ page }) => {
  for (const [id, board] of [['checkers', '.ck-board'], ['chinese-checkers', '.cc-board'], ['quoridor', '.qr-board'], ['scopa', '.sc-felt']]) {
    await page.goto(`/play/${id}`)
    await expect(page.locator(board)).toBeVisible()
    const help = page.locator('.game-shell .game-help').first()
    if (!(await help.isVisible())) continue
    const [b, h] = [await box(page, board), (await help.boundingBox())!]
    expect(h.y, id).toBeGreaterThanOrEqual(b.y + b.height + 2)
  }
})

test('start hints leave the hero and the goal in view', async ({ page, isMobile }) => {
  await page.goto('/play/pixel-run')
  expect(apart(await box(page, '.pr-hero'), await box(page, '.pr-hint'))).toBe(true)
  await page.goto('/play/marble-maze')
  if (!isMobile) await page.setViewportSize({ width: 1280, height: 720 })
  await expect.poll(async () => apart(await box(page, '.mz-goal'), await box(page, '.mz-hint')) && apart(await box(page, '.mz-marble'), await box(page, '.mz-hint'))).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0)
})
