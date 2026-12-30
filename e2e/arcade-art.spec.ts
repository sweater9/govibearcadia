import { expect, test } from '@playwright/test'
import { BUMPERS, WALLS } from '../src/games/pinball/rules'

// The drawn versions of the arcade games: the art must follow the rules' positions exactly.

test('Traffic Dodger: every car is drawn inside its own lane and the whole road is on screen', async ({ page }) => {
  await page.goto('/play/traffic-dodger?seed=art')
  await page.getByRole('button', { name: 'Start', exact: true }).click()
  await expect.poll(() => page.locator('.tr-car:not(.tr-me)').count()).toBeGreaterThan(1)
  const r = await page.evaluate(() => {
    const f = document.querySelector('.tr-field')!.getBoundingClientRect()
    const scene = document.querySelector('.tr-scene')!.getBoundingClientRect()
    const wide = [...Array.from(document.querySelectorAll('.tr-car'))].filter((c) => c.querySelector('svg')!.getBoundingClientRect().width > c.getBoundingClientRect().width + 1).length
    return { left: f.left - scene.left, right: scene.right - f.right, wide, scroll: document.documentElement.scrollWidth - innerWidth }
  })
  expect(r.left).toBeGreaterThanOrEqual(-1)
  expect(r.right).toBeGreaterThanOrEqual(-1)
  expect(r.wide).toBe(0)
  expect(r.scroll).toBeLessThanOrEqual(0)
})

test('Traffic Dodger: tapping the roadside steers too', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'the road fills a phone')
  await page.goto('/play/traffic-dodger?seed=art')
  await page.getByRole('button', { name: 'Start', exact: true }).click()
  const s = (await page.locator('.tr-scene').boundingBox())!
  await page.mouse.click(s.x + s.width - 12, s.y + s.height / 2)
  await expect(page.locator('.tr-field')).toHaveAttribute('data-lane', '2')
})

test('Lane Hopper: the frog turns the way it hops', async ({ page }) => {
  await page.goto('/play/lane-hopper?seed=art')
  await page.getByRole('button', { name: 'Start', exact: true }).click()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.hp-me > i')).toHaveAttribute('style', /rotate\(90deg\)/)
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.hp-me > i')).toHaveAttribute('style', /rotate\(-90deg\)/)
})

test('Mole Mash: a hit shows a dizzy mole and a mallet, and reduced motion leaves them out', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion })
    await page.goto('/play/mole-mash?seed=art')
    await page.getByRole('button', { name: 'Start', exact: true }).click()
    const target = await page.getByTestId('mm-target').getAttribute('data-colour')
    await page.locator(`.mm-hole[data-kind="mole"][data-colour="${target}"]`).first().click({ force: true, timeout: 15_000 })
    await expect(page.locator('.mm-bonk')).toHaveCount(1)
    expect(await page.locator('.mm-mallet').evaluate((e) => getComputedStyle(e).display)).toBe(reducedMotion === 'reduce' ? 'none' : 'block')
  }
})

test('Stack Tower: a cut-off piece falls away and is cleared up, and reduced motion hides it', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion })
    await page.clock.install()
    await page.goto('/play/stack-tower?seed=e2e-stack')
    await page.getByRole('button', { name: 'Start' }).click()
    const top = Number(/left:\s*([\d.]+)%/.exec((await page.locator('.stk-block:not(.stk-cur)').last().getAttribute('style')) ?? '')![1])
    for (let i = 0; i < 500 && Math.abs(Number(await page.locator('.stk-cur').getAttribute('data-x')) - top - 8) > 1.5; i++) await page.clock.runFor(8)
    await page.keyboard.press('Space')
    await expect(page.locator('.stk-field')).toHaveAttribute('data-floors', '1')
    if (reducedMotion === 'reduce') await expect(page.locator('.stk-cut')).toBeHidden()
    else await expect(page.locator('.stk-cut')).toHaveCount(0, { timeout: 5000 })
  }
})

test('Rock Blaster: rocks are drawn at the size they collide at, and thrust lights the engine', async ({ page }) => {
  await page.goto('/play/asteroid-assault?seed=art')
  await expect(page.locator('.aa-field')).toBeVisible()
  await page.keyboard.press('Space')
  await expect(page.locator('.aa-field')).toHaveAttribute('data-status', 'playing')
  await expect(page.locator('.aa-rock[data-size="3"]').first()).toBeAttached()
  const sizes = await page.locator('.aa-rock[data-size="3"] > path').evaluateAll((all) => all.map((p) => { const b = (p as SVGPathElement).getBBox(); return [b.width, b.height] }))
  expect(sizes.length).toBeGreaterThan(0)
  for (const side of sizes.flat()) { expect(side).toBeGreaterThan(11.5); expect(side).toBeLessThan(15.1) } // the rules use a circle 14 across
  await expect(page.locator('.aa-flame')).toHaveCount(0)
  await page.keyboard.down('ArrowUp')
  await expect(page.locator('.aa-flame')).toHaveCount(1)
  await page.keyboard.up('ArrowUp')
  await expect(page.locator('.aa-flame')).toHaveCount(0)
})

test('Pinball: every wall and bumper in the rules is drawn where the ball meets it', async ({ page }) => {
  await page.goto('/play/pinball?seed=art')
  await expect(page.locator('.pb-wall')).toHaveCount(WALLS.length)
  const drawn = await page.locator('.pb-wall').evaluateAll((all) => all.map((l) => ['x1', 'y1', 'x2', 'y2'].map((k) => Number(l.getAttribute(k)))))
  expect(drawn).toEqual(WALLS.map((w) => [...w].slice(0, 4)))
  const caps = await page.locator('.pb-cap > circle').evaluateAll((all) => all.map((c) => [Number(c.getAttribute('cx')), Number(c.getAttribute('cy'))]))
  expect(caps).toEqual(BUMPERS.map((b) => [b.x, b.y]))
})
