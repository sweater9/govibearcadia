import { expect, test, type Page } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { APPROACH, TICK_MS, bestShot, matchScore, newMatch, play, resolve } from '../src/games/cricket/rules'

const READY_TICKS = 14
const RESULT_TICKS = 26

const KEY = { drive: { '-1': 'a', '0': 's', '1': 'd' }, loft: { '-1': 'q', '0': 'w', '1': 'e' } } as const

/** Installs a clock that only moves when the test moves it, loads the game and presses Start. */
async function begin(page: Page, seed: string) {
  await page.clock.install({ time: new Date('2026-12-02T10:00:00Z') })
  await page.goto(`/play/cricket?seed=${seed}`)
  await page.clock.pauseAt(new Date('2026-12-02T10:00:05Z'))
  const field = page.locator('.cri-field')
  await expect(field).toBeVisible()
  await expect(field).toHaveAttribute('data-phase', 'idle')
  await page.getByRole('button', { name: 'Start' }).click()
  await expect(field).toHaveAttribute('data-phase', 'ready')
  return field
}

/** Runs the bowler in and lets the ball fly until it is exactly at the bat. */
async function toTheBat(page: Page, field: ReturnType<Page['locator']>, ticks: number) {
  await page.clock.runFor(READY_TICKS * TICK_MS)
  await expect(field).toHaveAttribute('data-phase', 'ball')
  await expect(field).toHaveAttribute('data-t', '0')
  await page.clock.runFor(ticks * TICK_MS)
  await expect(field).toHaveAttribute('data-t', String(ticks))
}

test('a seeded chase is won with real key presses at the right moment, and the saved result matches', async ({ page }) => {
  test.setTimeout(240_000)
  const seed = 'e2e-cricket'
  let m = newMatch(`${seed}:0`, 'county')
  const field = await begin(page, seed)
  await expect(field).toHaveAttribute('data-target', String(m.target))

  while (m.status === 'playing') {
    const d = m.deliveries[m.ball]
    const shot = bestShot(d)
    await toTheBat(page, field, APPROACH[d.pace])
    if (shot.kind !== 'attack') throw new Error('the best shot is always an attack')
    await page.keyboard.press(KEY[shot.loft ? 'loft' : 'drive'][String(shot.dir) as '-1' | '0' | '1'])
    m = play(m, shot, 0).state
    await expect(field).toHaveAttribute('data-phase', 'result')
    await expect(field).toHaveAttribute('data-runs', String(m.runs))
    if (m.status === 'playing') {
      await page.clock.runFor(RESULT_TICKS * TICK_MS)
      await expect(field).toHaveAttribute('data-phase', 'ready')
    }
  }
  expect(m.status).toBe('won')
  await expect(field).toHaveAttribute('data-status', 'won')
  await expect(field).toHaveAttribute('data-wickets', '0')

  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'cricket', won: true, score: matchScore(m) })
})

test('the buttons work as well as the keys: a loft on the touch pad scores what the rules say', async ({ page }) => {
  const seed = 'e2e-cricket-tap'
  const m = newMatch(`${seed}:0`, 'county')
  const d = m.deliveries[0]
  const field = await begin(page, seed)
  await toTheBat(page, field, APPROACH[d.pace])
  const side = d.line === -1 ? 'left' : d.line === 0 ? 'straight' : 'right'
  const want = resolve(d, { kind: 'attack', dir: d.line, loft: true }, 0, 0)
  await page.getByRole('button', { name: new RegExp(`^Loft ${side}`) }).click()
  await expect(field).toHaveAttribute('data-phase', 'result')
  await expect(field).toHaveAttribute('data-runs', String(want.runs))
  await expect(page.locator('.cri-pop')).toBeVisible()
  // Pressing again in the same result window does nothing.
  await page.keyboard.press('s')
  await expect(field).toHaveAttribute('data-balls', '1')
})

test('swinging far too early is out, and doing nothing loses the match, saved once as a loss', async ({ page }) => {
  test.setTimeout(240_000)
  const field = await begin(page, 'e2e-cricket-idle')
  await page.clock.runFor(READY_TICKS * TICK_MS)
  await expect(field).toHaveAttribute('data-phase', 'ball')
  await page.keyboard.press('Space') // a block at the very start of the ball's flight: far too early
  await expect(field).toHaveAttribute('data-wickets', '1')
  for (let i = 0; i < 400 && (await field.getAttribute('data-status')) === 'playing'; i++) await page.clock.runFor(TICK_MS * 10)
  await expect(field).toHaveAttribute('data-status', 'lost')
  await expect(field).toHaveAttribute('data-wickets', '3')
  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'cricket', won: false, score: 0 })
})

test('the field and every shot button are on screen without scrolling', async ({ page }) => {
  await page.goto('/play/cricket?seed=e2e-cricket-fit')
  await expect(page.locator('.cri-field')).toBeVisible()
  for (const size of [{ width: 1366, height: 650 }, { width: 1280, height: 720 }, { width: 375, height: 667 }]) {
    await page.setViewportSize(size)
    await page.evaluate(() => window.scrollTo(0, 0))
    const pad = (await page.locator('.cri-pad').boundingBox())!
    const field = (await page.locator('.cri-field').boundingBox())!
    expect(field.y, `${size.width}x${size.height} field top`).toBeGreaterThanOrEqual(76) // below the sticky header
    expect(pad.y + pad.height, `${size.width}x${size.height} pad bottom`).toBeLessThanOrEqual(size.height)
    expect(pad.x).toBeGreaterThanOrEqual(0)
    expect(pad.x + pad.width).toBeLessThanOrEqual(size.width)
  }
})
