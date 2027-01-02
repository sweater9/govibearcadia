import { expect, test, type Page } from '@playwright/test'
import { expectRows, readTable } from './helpers'

// `moves`: something that changes by itself while the game runs. `push`: a player's move, which must do nothing while paused.
const GAMES = [
  { id: 'traffic-dodger', field: '.tr-field', moves: (p: Page) => p.locator('.tr-road').getAttribute('style'), push: 'ArrowLeft', after: (p: Page) => p.locator('.tr-field').getAttribute('data-lane') },
  { id: 'lane-hopper', field: '.hp-field', moves: (p: Page) => p.locator('.hp-eagle i').getAttribute('style'), push: 'ArrowUp', after: (p: Page) => p.locator('.hp-field').getAttribute('data-row') },
  { id: 'mole-mash', field: '.mm-board', moves: (p: Page) => p.locator('.mm-timer').getAttribute('style'), push: '5', after: (p: Page) => p.getByTestId('mm-lives').innerText() },
  { id: 'stack-tower', field: '.stk-field', moves: (p: Page) => p.locator('.stk-cur').getAttribute('data-x'), push: 'ArrowDown', after: (p: Page) => p.locator('.stk-field').getAttribute('data-floors') },
]
const begin = async (page: Page, id: string) => {
  await page.clock.install()
  await page.goto(`/play/${id}?seed=pause`)
  await expect(page.getByRole('button', { name: 'Start', exact: true })).toBeVisible()
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000))
  await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Start', exact: true }).click()
  await page.clock.runFor(100)
}

for (const g of GAMES) {
  test(`${g.id}: pausing stops everything, and Carry on goes on from the same moment`, async ({ page }) => {
    await begin(page, g.id)
    const field = page.locator(g.field)
    await expect(field).toHaveAttribute('data-status', 'playing')
    await page.getByRole('button', { name: 'Pause', exact: true }).click()
    await expect(field).toHaveAttribute('data-status', 'paused')
    await expect(page.getByText('Paused', { exact: true })).toBeVisible()
    const still = [await g.moves(page), await g.after(page)]
    await page.clock.runFor(20_000)
    await page.keyboard.press(g.push)
    await page.clock.runFor(200)
    expect([await g.moves(page), await g.after(page)]).toEqual(still)
    // Nothing on the board shows through the card.
    const covered = await field.evaluate((f) => { const r = f.getBoundingClientRect(); return [0.15, 0.5, 0.88].every((x) => [0.06, 0.5, 0.94].every((y) => document.elementFromPoint(r.left + r.width * x, r.top + r.height * y)?.closest('[class$="-over"]'))) })
    expect(covered).toBe(true)
    const card = await page.getByRole('button', { name: 'Carry on' }).evaluate((b, f) => { const r = b.getBoundingClientRect(); const o = document.querySelector(f)!.getBoundingClientRect(); return r.top >= o.top && r.bottom <= o.bottom }, g.field)
    expect(card, 'the Carry on button fits on the board').toBe(true)

    await page.keyboard.press('Space') // the button has the focus; the game must not take the key
    await expect(field).toHaveAttribute('data-status', 'playing')
    expect(await g.after(page)).toBe(still[1])
    await page.clock.runFor(200)
    expect(await g.moves(page)).not.toBe(still[0])

    await page.keyboard.press('p')
    await expect(field).toHaveAttribute('data-status', 'paused')
    await page.keyboard.press('Escape')
    await expect(field).toHaveAttribute('data-status', 'playing')
  })
}

test('switching away pauses the run, and the time away is not counted', async ({ page }) => {
  await begin(page, 'traffic-dodger')
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect(page.locator('.tr-field')).toHaveAttribute('data-status', 'paused')
  await page.clock.runFor(60_000)
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')) })
  await expect(page.locator('.tr-field')).toHaveAttribute('data-status', 'paused')
  await page.getByRole('button', { name: 'Carry on' }).click()
  for (let i = 0; i < 80 && (await page.locator('.tr-field').getAttribute('data-status')) === 'playing'; i++) await page.clock.runFor(500)
  await expect(page.getByText('Crash!')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(Number(row.durationMs)).toBeGreaterThan(0)
  expect(Number(row.durationMs)).toBeLessThan(50_000)
})
