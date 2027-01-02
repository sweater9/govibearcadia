import { expect, test, type Page } from '@playwright/test'
import { laneBlock, lanesFrom, launch, newVoyage, start, step, upgrade } from '../src/games/caravan/rules'
import { expectRows, readTable } from './helpers'

const num = async (page: Page, id: string) => Number((await page.getByTestId(id).textContent())?.split('/')[0].trim())

test('trading moves the hold and credits, a flight reaches the next outpost, and a wreck ends the voyage, saved once', async ({ page }) => {
  // A whole voyage, played through the real page.
  test.setTimeout(120_000)
  await page.clock.install()
  await page.goto('/play/comet-caravan?seed=e2e')
  await expect(page.locator('.cmc-field')).toBeVisible()
  await page.getByRole('button', { name: 'Set out' }).click()

  // Buy one crate of ice, then sell it again.
  const credits = await num(page, 'cmc-credits')
  await page.getByRole('button', { name: /^Buy one Ice for/ }).click()
  await expect(page.getByTestId('cmc-hold')).toHaveText('Hold 1/12')
  expect(await num(page, 'cmc-credits')).toBeLessThan(credits)
  await page.getByRole('button', { name: /^Sell one Ice for/ }).click()
  await expect(page.getByTestId('cmc-hold')).toHaveText('Hold 0/12')

  // Fly, steering with the keys: the ship moves.
  const home = await page.locator('.cmc-head strong').textContent()
  await page.getByRole('tab', { name: 'Shipyard' }).click()
  await page.locator('[data-upgrade="fill"]').click()
  await page.getByRole('tab', { name: 'Star map' }).click()
  await page.getByRole('button', { name: /^Fly to / }).click()
  await expect(page.locator('.cmc-ship')).toBeVisible()
  const at = await page.locator('.cmc-ship').getAttribute('transform')
  await page.keyboard.down('ArrowLeft')
  await page.clock.runFor(400)
  await page.keyboard.up('ArrowLeft')
  expect(await page.locator('.cmc-ship').getAttribute('transform')).not.toBe(at)
  for (let i = 0; i < 30 && (await page.locator('.cmc-ship').count()); i++) await page.clock.runFor(500)

  // Keep flying without steering until the raiders wreck the freighter.
  for (let trip = 0; trip < 12 && !(await page.getByText('Your freighter broke apart').count()); trip++) {
    if (await page.locator('.cmc-ship').count()) {
      await page.clock.runFor(1000)
      continue
    }
    await expect(page.locator('.cmc-head strong')).toBeVisible()
    if (trip === 0) expect(await page.locator('.cmc-head strong').textContent()).not.toBe(home)
    await page.getByRole('tab', { name: 'Shipyard' }).click()
    const fill = page.locator('[data-upgrade="fill"]')
    if (await fill.isEnabled()) await fill.click()
    await page.getByRole('tab', { name: 'Star map' }).click()
    const fly = page.locator('.cmc-dest .primary-btn')
    if (!(await fly.isEnabled())) await page.locator('.cmc-lane-btn:not([data-blocked])').first().click()
    await page.locator('.cmc-dest .primary-btn').click()
    for (let i = 0; i < 30 && (await page.locator('.cmc-ship').count()); i++) await page.clock.runFor(500)
  }
  await expect(page.getByText('Your freighter broke apart')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'comet-caravan', won: false })
})

test('a voyage in port carries on after a reload', async ({ page }) => {
  await page.goto('/play/comet-caravan')
  await page.getByRole('button', { name: 'Set out' }).click()
  await page.getByRole('button', { name: /^Buy one Ice for/ }).click()
  await expect(page.getByTestId('cmc-hold')).toHaveText('Hold 1/12')
  await page.reload()
  await page.getByRole('button', { name: /Continue voyage/ }).click()
  await expect(page.getByTestId('cmc-hold')).toHaveText('Hold 1/12')
})

/** A voyage whose first flight survives with Left held all the way, and that can then fly on. */
const safeSeed = () => {
  for (let n = 0; n < 300; n++) {
    let v = start(newVoyage(`held-${n}`))
    const lane = lanesFrom(v).find((l) => !laneBlock(v, l.i))
    if (!lane) continue
    v = launch(v, lane.i)
    while (v.status === 'flight') v = step(v, 16, { target: null, keys: -1 })
    if (v.status !== 'port' || v.hull < 2) continue
    v = upgrade(v, 'fill')
    if (lanesFrom(v).some((l) => !laneBlock(v, l.i))) return `held-${n}`
  }
  throw new Error('no such voyage')
}

test('a key held while landing does not steer the next flight', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/comet-caravan?seed=' + safeSeed())
  await page.getByRole('button', { name: 'Set out' }).click()
  const fly = async () => {
    await page.getByRole('tab', { name: 'Star map' }).click()
    await page.locator('.cmc-lane-btn:not([data-blocked])').first().click()
    await page.locator('.cmc-dest .primary-btn').click()
    await expect(page.locator('.cmc-ship')).toBeVisible()
  }
  await fly()
  await page.keyboard.down('ArrowLeft')
  for (let i = 0; i < 30 && (await page.locator('.cmc-ship').count()); i++) await page.clock.runFor(500)
  await expect(page.locator('.cmc-head strong')).toBeVisible() // landed, with the key still down
  await page.keyboard.up('ArrowLeft')
  await page.getByRole('tab', { name: 'Shipyard' }).click()
  const fill = page.locator('[data-upgrade="fill"]')
  if (await fill.isEnabled()) await fill.click()
  await fly()
  await page.clock.runFor(600)
  await expect(page.locator('.cmc-ship')).toHaveAttribute('transform', /^translate\(50[ ,]/)
})

test('the Fly and Star map buttons are in view on a small phone', async ({ page }) => {
  test.skip(test.info().project.name !== 'phone', 'phone layout')
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/play/comet-caravan?seed=e2e')
  await page.getByRole('button', { name: 'Set out' }).click()
  const inside = (selector: string) => page.locator(selector).evaluate((b) => b.getBoundingClientRect().bottom <= document.querySelector('.cmc-field')!.getBoundingClientRect().bottom)
  expect(await inside('.cmc-actions .primary-btn')).toBe(true)
  await page.getByRole('tab', { name: 'Star map' }).click()
  expect(await inside('.cmc-dest .primary-btn')).toBe(true)
})
