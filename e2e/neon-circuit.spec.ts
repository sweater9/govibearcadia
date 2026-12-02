import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { LEVELS, newGame, start, step } from '../src/games/circuit/rules'
import { autopilot } from '../src/games/circuit/solver'

/** Plays a whole circuit through the real UI by tapping switches, using the same autopilot as the unit tests, on a clock that only moves when the test moves it. */
test('a seeded circuit is won by tapping the switches, and the saved result matches', async ({ page }) => {
  test.setTimeout(240_000)
  const seed = 'e2e-nc'
  let g = start(newGame(`${seed}:0`, 'steady'))
  await page.clock.install({ time: new Date('2026-12-02T10:00:00Z') })
  await page.goto(`/play/neon-circuit?seed=${seed}`)
  await page.clock.pauseAt(new Date('2026-12-02T10:00:05Z'))
  const board = page.locator('.nc-board')
  await expect(board).toBeVisible()
  await expect(board).toHaveAttribute('data-status', 'ready')
  await page.getByRole('button', { name: 'Start' }).click()
  await expect(board).toHaveAttribute('data-status', 'playing')

  for (let beat = 0; beat < 400 && g.status === 'playing'; beat++) {
    const want = autopilot(g)
    for (let l = 0; l < want.on.length; l++)
      for (let lane = 0; lane < want.on[l].length; lane++)
        if (want.on[l][lane] !== g.on[l][lane]) await page.locator(`.nc-cell[data-l="${l}"][data-lane="${lane}"]`).click()
    g = step(want)
    await page.clock.runFor(LEVELS.steady.beatMs)
    await expect(board).toHaveAttribute('data-beat', String(g.beat))
  }
  expect(g.status).toBe('won')
  await expect(board).toHaveAttribute('data-status', 'won')
  await expect(board).toHaveAttribute('data-score', String(g.score))
  await expect(board).toHaveAttribute('data-lives', '3')

  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'neon-circuit', won: true, score: g.score })
})

test('doing nothing loses the run, which is saved once as a loss', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-02T10:00:00Z') })
  await page.goto('/play/neon-circuit?seed=e2e-idle')
  await page.clock.pauseAt(new Date('2026-12-02T10:00:05Z'))
  const board = page.locator('.nc-board')
  await page.getByRole('button', { name: 'Start' }).click()
  for (let i = 0; i < 200 && (await board.getAttribute('data-status')) === 'playing'; i++) await page.clock.runFor(LEVELS.steady.beatMs)
  await expect(board).toHaveAttribute('data-status', 'lost')
  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'neon-circuit', won: false })
})

test('the keyboard moves a cursor over the switches and flips them', async ({ page }) => {
  await page.goto('/play/neon-circuit?seed=e2e-key')
  const board = page.locator('.nc-board')
  await expect(board).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowDown')
  const cell = page.locator('.nc-cell[data-l="1"][data-lane="3"]')
  await expect(cell).toBeFocused()
  const was = await cell.getAttribute('aria-pressed')
  await page.keyboard.press('Space')
  if (was !== null) await expect(cell).toHaveAttribute('aria-pressed', was === 'true' ? 'false' : 'true')
  await expect(board).toHaveAttribute('data-status', was === null ? 'ready' : 'playing')
})
