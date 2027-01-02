import { expect, test, type Page } from '@playwright/test'
import { expectRows, readTable } from './helpers'

// `moves`: something that changes by itself while the game runs. `push`: a player's move, which must do nothing while paused.
const GAMES = [
  { id: 'traffic-dodger', field: '.tr-field', moves: (p: Page) => p.locator('.tr-road').getAttribute('style'), push: 'ArrowLeft', after: (p: Page) => p.locator('.tr-field').getAttribute('data-lane') },
  { id: 'lane-hopper', field: '.hp-field', moves: (p: Page) => p.locator('.hp-eagle i').getAttribute('style'), push: 'ArrowUp', after: (p: Page) => p.locator('.hp-field').getAttribute('data-row') },
  { id: 'mole-mash', field: '.mm-board', moves: (p: Page) => p.locator('.mm-timer').getAttribute('style'), push: '5', after: (p: Page) => p.getByTestId('mm-lives').innerText() },
  { id: 'stack-tower', field: '.stk-field', moves: (p: Page) => p.locator('.stk-cur').getAttribute('data-x'), push: 'ArrowDown', after: (p: Page) => p.locator('.stk-field').getAttribute('data-floors') },
  { id: 'pulse-tap', start: 'Start run', field: '.pulse-field', moves: (p: Page) => p.locator('.game-toolbar strong').nth(1).innerText(), push: 'x', after: (p: Page) => p.locator('.game-toolbar strong').first().innerText() },
  { id: 'neon-type', field: '.nt-field', moves: (p: Page) => p.locator('.nt-word').first().getAttribute('transform'), push: 'a', after: (p: Page) => p.getByTestId('nt-typed').innerText(), typing: true },
  { id: 'air-hockey', start: 'Face off', field: '.ah-field', moves: (p: Page) => p.locator('.ah-p1').getAttribute('transform').then(async (a) => `${a} ${await p.locator('.ah-p2').getAttribute('transform')}`), push: 'ArrowLeft', after: (p: Page) => p.getByTestId('ah-you').innerText() },
  { id: 'kite-fight', start: 'Fly', field: '.kf-field', moves: (p: Page) => p.locator('.kf-kite').last().getAttribute('transform'), push: 'ArrowUp', after: (p: Page) => p.getByTestId('kf-cuts').innerText() },
] as { id: string; start?: string; field: string; moves: (p: Page) => Promise<string | null>; push: string; after: (p: Page) => Promise<string | null>; typing?: boolean }[]
const begin = async (page: Page, id: string, start = 'Start') => {
  await page.clock.install()
  await page.goto(`/play/${id}?seed=pause`)
  await expect(page.getByRole('button', { name: start, exact: true })).toBeVisible()
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000))
  await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: start, exact: true }).click()
  await page.clock.runFor(100)
}

for (const g of GAMES) {
  test(`${g.id}: pausing stops everything, and Carry on goes on from the same moment`, async ({ page }) => {
    await begin(page, g.id, g.start)
    if (g.typing) await page.clock.runFor(2500) // the first word has to fall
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
    const covered = await field.evaluate((f) => { const r = f.getBoundingClientRect(); return [0.15, 0.5, 0.88].every((x) => [0.06, 0.5, 0.94].every((y) => document.elementFromPoint(r.left + r.width * x, r.top + r.height * y)?.closest('[class$="-over"], .kit-paused'))) })
    expect(covered).toBe(true)
    const card = await page.getByRole('button', { name: 'Carry on' }).evaluate((b, f) => { const r = b.getBoundingClientRect(); const o = document.querySelector(f)!.getBoundingClientRect(); return r.top >= o.top && r.bottom <= o.bottom }, g.field)
    expect(card, 'the Carry on button fits on the board').toBe(true)

    await page.keyboard.press('Space') // the button has the focus; the game must not take the key
    await expect(field).toHaveAttribute('data-status', 'playing')
    expect(await g.after(page)).toBe(still[1])
    await page.clock.runFor(1100)
    expect(await g.moves(page)).not.toBe(still[0])

    if (g.typing) {
      await page.keyboard.press('p') // a letter here, not a pause
      await expect(field).toHaveAttribute('data-status', 'playing')
    }
    await page.keyboard.press(g.typing ? 'Escape' : 'p')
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

test('Pulse Tap: pausing again and again wins no extra time', async ({ page }) => {
  await begin(page, 'pulse-tap', 'Start run')
  const time = async () => parseInt(await page.locator('.game-toolbar strong').nth(1).innerText())
  // Ten stretches of 0.9 seconds, each ended by a pause: 9.1 seconds in all with the 0.1 already run.
  for (let i = 0; i < 10; i++) {
    await page.clock.runFor(900)
    await page.keyboard.press('p')
    await page.clock.runFor(3000)
    await page.keyboard.press('p')
  }
  expect(await time()).toBe(21)
})
