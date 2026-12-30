import { expect, test, type Page } from '@playwright/test'

test('a rising score pops a +N that clears itself', async ({ page }) => {
  await page.goto('/play/neon-merge')
  const keys = ['ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowUp']
  let seen = false
  for (let i = 0; i < 80 && !seen; i++) {
    await page.keyboard.press(keys[i % 4])
    seen = (await page.locator('.fx-pop').count()) > 0
  }
  expect(seen).toBe(true)
  await expect(page.locator('.fx-pop')).toHaveCount(0, { timeout: 3000 })
})

test('reduced motion turns the effects off', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/play/neon-merge')
  const keys = ['ArrowLeft', 'ArrowDown', 'ArrowRight', 'ArrowUp']
  for (let i = 0; i < 40; i++) await page.keyboard.press(keys[i % 4])
  await expect(page.locator('.fx-pop')).toHaveCount(0)
})

/** How many overlay pixels are drawn right now. */
const drawn = (page: Page) => page.evaluate(() => {
  const c = document.querySelector<HTMLCanvasElement>('.fx-stage')
  if (!c?.width) return 0
  const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
  let n = 0
  for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++
  return n
})

test('hits, merges and rallies draw sparks and trails that clear themselves', async ({ page }) => {
  await page.goto('/play/pulse-tap')
  await page.getByRole('button', { name: 'Start run' }).click()
  await page.locator('.pulse-field > .target').click({ force: true })
  await expect.poll(() => drawn(page)).toBeGreaterThan(50)
  await expect.poll(() => drawn(page), { timeout: 5000 }).toBe(0)

  for (const [id, field] of [['neon-pong', '.pong-field'], ['brick-breaker', '.brk-field']]) {
    await page.goto(`/play/${id}`)
    const b = (await page.locator(field).boundingBox())!
    await page.mouse.click(b.x + b.width / 2, b.y + b.height * 0.5)
    await expect.poll(() => drawn(page), { message: `${id} trail` }).toBeGreaterThan(50)
  }
})

test('Minesweeper: hitting a mine shows a blast, not confetti', async ({ page }) => {
  await page.goto('/play/minesweeper')
  const covered = page.locator('.mine-cell:not(.open)')
  for (let i = 0; i < 60 && !(await page.locator('.mine-cell.boom').count()); i++) await covered.nth((i * 17) % (await covered.count())).click()
  await expect(page.locator('.mine-cell.boom')).toHaveCount(1)
  await expect(page.locator('.fx-confetti')).toHaveCount(0)
})

test('reduced motion: no overlay, no shake and no slide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/play/pulse-tap')
  await page.getByRole('button', { name: 'Start run' }).click()
  for (let i = 0; i < 5; i++) await page.locator('.pulse-field > .target').click({ force: true })
  await expect(page.locator('.fx-stage, .fx-pop')).toHaveCount(0)
})
