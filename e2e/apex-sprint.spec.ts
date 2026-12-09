import { expect, test, type Locator, type Page } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { drive } from '../src/games/apex/autopilot'
import { GRID_TICKS, NO_INPUT, TICK_MS, newRace, raceScore, step, type CircuitId, type Input, type State } from '../src/games/apex/rules'

const same = (a: Input, b: Input) => a.steer === b.steer && a.brake === b.brake && a.boost === b.boost

/** The reference driver's whole race, worked out in advance with the real rules, as runs of identical input. */
function plan(seed: string, circuit: CircuitId) {
  let s: State = newRace(seed, circuit)
  const runs: { input: Input; ticks: number }[] = []
  while (s.status !== 'finished') {
    const input = s.tick < GRID_TICKS ? NO_INPUT : drive(s)
    const last = runs[runs.length - 1]
    if (last && same(last.input, input) && !input.boost) last.ticks++
    else runs.push({ input, ticks: 1 })
    s = step(s, input)
  }
  return { runs, final: s }
}

const field = (page: Page) => page.locator('.ax-field')

async function begin(page: Page, seed: string, circuit = 'harbour') {
  await page.clock.install({ time: new Date('2026-12-02T10:00:00Z') })
  await page.goto(`/play/apex-sprint?seed=${seed}`)
  await page.clock.pauseAt(new Date('2026-12-02T10:00:05Z'))
  const f = field(page)
  await expect(f).toBeVisible()
  await expect(f).toHaveAttribute('data-started', 'false')
  if (circuit !== 'harbour') await page.getByLabel('Circuit').selectOption(circuit)
  await page.getByRole('button', { name: 'Start' }).click()
  await expect(f).toHaveAttribute('data-started', 'true')
  return f
}

/** Presses and releases real keys so the page sees exactly this input for `ticks` ticks. */
async function drivePlan(page: Page, f: Locator, runs: { input: Input; ticks: number }[]) {
  const down = new Set<string>()
  const set = async (key: string, on: boolean) => {
    if (on && !down.has(key)) await page.keyboard.down(key)
    if (!on && down.has(key)) await page.keyboard.up(key)
    if (on) down.add(key)
    else down.delete(key)
  }
  let elapsed = 0
  for (const { input, ticks } of runs) {
    await set('a', input.steer === -1)
    await set('d', input.steer === 1)
    await set('s', input.brake)
    if (input.boost) await page.keyboard.press('w')
    await page.clock.runFor(ticks * TICK_MS)
    elapsed += ticks
    // The page clock and the plan stay in step all the way through.
    if (elapsed % 25 < ticks || elapsed < 5) await expect(f).toHaveAttribute('data-tick', String(elapsed))
  }
  await set('a', false)
  await set('d', false)
  await set('s', false)
}

test('a seeded race is won with real key presses on a paused clock, and the saved result matches', async ({ page }) => {
  test.setTimeout(300_000)
  const seed = 'e2e-apex'
  const { runs, final } = plan(`${seed}:0`, 'harbour')
  expect(final.position).toBe(1)
  const f = await begin(page, seed)
  await drivePlan(page, f, runs)
  await expect(f).toHaveAttribute('data-status', 'finished')
  await expect(f).toHaveAttribute('data-position', '1')
  await expect(f).toHaveAttribute('data-tick', String(final.tick))
  await expect(f).toHaveAttribute('data-tyre', String(Math.round(final.tyre)))
  await expect(f).toHaveAttribute('data-boosts', String(final.boosts))
  await expect(page.locator('.ax-pop')).toContainText('You win!')
  // The play page throws confetti over the game on any win.
  await expect(page.locator('.game-shell canvas.celebrate')).toHaveCount(1)

  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'apex-sprint', won: true, score: raceScore(final) })
})

test('the on-screen buttons steer, brake and boost like the keys', async ({ page }) => {
  const f = await begin(page, 'e2e-apex-tap')
  await page.clock.runFor((GRID_TICKS + 2) * TICK_MS)
  await expect(f).toHaveAttribute('data-status', 'racing')
  // A quick tap steers for one tick: 1.6 per second x 0.05 s.
  await page.getByRole('button', { name: /^Right/ }).click()
  await page.clock.runFor(3 * TICK_MS)
  await expect(f).toHaveAttribute('data-lat', '0.08')
  await page.getByRole('button', { name: /^Left/ }).click()
  await page.clock.runFor(3 * TICK_MS)
  await expect(f).toHaveAttribute('data-lat', '0.00')
  await page.getByRole('button', { name: /^Boost/ }).click()
  await page.clock.runFor(2 * TICK_MS)
  await expect(f).toHaveAttribute('data-boosts', '2')
  // Holding Brake slows the car; letting go lets it speed up again.
  await page.clock.runFor(20 * TICK_MS)
  const fast = Number(await f.getAttribute('data-speed'))
  const brake = page.getByRole('button', { name: /^Brake/ })
  const box = (await brake.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.clock.runFor(10 * TICK_MS)
  const slow = Number(await f.getAttribute('data-speed'))
  expect(slow).toBeLessThan(fast - 1)
  await page.mouse.up()
  await page.clock.runFor(10 * TICK_MS)
  expect(Number(await f.getAttribute('data-speed'))).toBeGreaterThan(slow)
})

test('with no input the race still ends, saved once, with the tyres ruined', async ({ page }) => {
  test.setTimeout(240_000)
  const f = await begin(page, 'e2e-apex-idle', 'peak')
  for (let i = 0; i < 40 && (await f.getAttribute('data-status')) !== 'finished'; i++) await page.clock.runFor(5000)
  await expect(f).toHaveAttribute('data-status', 'finished')
  expect(Number(await f.getAttribute('data-tyre'))).toBeLessThan(30)
  await expectRows(page, 'history', 1)
  expect((await readTable(page, 'history'))[0]).toMatchObject({ gameId: 'apex-sprint' })
})

test('the track, the order and every control are on screen without scrolling', async ({ page }) => {
  await page.goto('/play/apex-sprint?seed=e2e-apex-fit')
  await expect(field(page)).toBeVisible()
  for (const size of [{ width: 1366, height: 650 }, { width: 1280, height: 720 }, { width: 375, height: 667 }]) {
    await page.setViewportSize(size)
    await page.evaluate(() => window.scrollTo(0, 0))
    const pad = (await page.locator('.ax-pad').boundingBox())!
    const box = (await field(page).boundingBox())!
    expect(box.y, `${size.width}x${size.height} field top`).toBeGreaterThanOrEqual(76)
    expect(pad.y + pad.height, `${size.width}x${size.height} pad bottom`).toBeLessThanOrEqual(size.height)
    expect(pad.x).toBeGreaterThanOrEqual(0)
    expect(pad.x + pad.width).toBeLessThanOrEqual(size.width)
  }
})
