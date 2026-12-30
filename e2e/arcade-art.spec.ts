import { expect, test } from '@playwright/test'

// The drawn versions of Traffic Dodger, Lane Hopper and Mole Mash: the art must follow the rules' positions exactly.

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
