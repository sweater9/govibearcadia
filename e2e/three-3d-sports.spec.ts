import { expect, test, type FrameLocator, type Page } from '@playwright/test'

// These games are built pages shown in a frame. The tests cover what the arcade adds (embedding, headers, offline,
// fit, keys) and that each game starts and plays with real input.
const watch = (page: Page) => {
  const origin = new URL(test.info().project.use.baseURL ?? 'http://localhost:4173').origin
  const wrong: string[] = []
  page.on('request', (r) => { if (!r.url().startsWith(origin) && !/^(data|blob):/.test(r.url())) wrong.push(`outside: ${r.url()}`) })
  page.on('console', (m) => { if (/content security policy|refused to/i.test(m.text())) wrong.push(m.text()) })
  page.on('pageerror', (e) => wrong.push(`error: ${e.message}`))
  return wrong
}
const open = async (page: Page, id: string, title: string): Promise<FrameLocator> => {
  await page.goto(`/play/${id}`)
  const frame = page.frameLocator(`iframe[title^="${title}"]`)
  await expect(frame.locator('#game-canvas')).toBeVisible({ timeout: 30_000 })
  return frame
}

test('Apex Spin: the match starts, and Space serves', async ({ page }) => {
  test.setTimeout(90_000)
  const wrong = watch(page)
  const frame = await open(page, 'apex-spin', 'Apex Spin')
  await expect(frame.getByRole('button', { name: 'GRAND HALL' })).toBeVisible()
  await expect(frame.getByText(/olympic/i)).toHaveCount(0)
  await frame.getByRole('button', { name: 'PLAY MATCH' }).click()
  await expect(frame.locator('body')).not.toHaveClass(/menu-open/)
  await expect(frame.locator('.as-board')).toBeVisible()
  await page.keyboard.down('ArrowLeft')
  await page.waitForTimeout(400)
  await page.keyboard.up('ArrowLeft')
  await page.keyboard.press('Space')
  // Somebody wins a point in the end, whoever it is.
  await expect.poll(async () => (await frame.locator('.as-pts').allInnerTexts()).some((t) => Number(t) > 0), { timeout: 40_000 }).toBe(true)
  expect(wrong).toEqual([])
})

test('Solaris Court: a tour match starts, and Space serves and hits', async ({ page }) => {
  test.setTimeout(90_000)
  const wrong = watch(page)
  const frame = await open(page, 'solaris-court', 'Solaris Court')
  await frame.getByRole('button', { name: 'START TOUR' }).click()
  await expect(frame.locator('.sc-overlay:not(.hidden)')).toHaveCount(0)
  const shown = async () => `${await frame.locator('.sc-board').innerText()} ${await frame.locator('.sc-rally').innerText()}`
  const before = await shown()
  // The ball goes over the net (the rally count rises) or a point is scored.
  await expect.poll(async () => { await page.keyboard.press('Space'); return shown() }, { timeout: 45_000, intervals: [600] }).not.toBe(before)
  expect(wrong).toEqual([])
})

test('Crown Bowl: the keyboard rolls the ball, and a swipe does too', async ({ page }) => {
  test.setTimeout(90_000)
  const wrong = watch(page)
  const frame = await open(page, 'crown-bowl', 'Crown Bowl')
  await frame.getByRole('button', { name: 'PLAY', exact: true }).click()
  const turn = frame.locator('.cb-meta').first()
  await expect(turn).toContainText(/F1\/5 · R1/i)
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('Space')
  await expect(turn).not.toContainText(/F1\/5 · R1/i, { timeout: 20_000 })
  const after = await turn.innerText()
  await page.waitForTimeout(1500)
  const box = (await page.locator('.bg-wrap').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.8)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.3, { steps: 5 })
  await page.mouse.up()
  await expect.poll(() => turn.innerText(), { timeout: 20_000 }).not.toBe(after)
  expect(wrong).toEqual([])
})

test('the menus fit their frame, with every button on screen', async ({ page }) => {
  test.setTimeout(120_000)
  const sizes = test.info().project.name === 'desktop' ? [[1280, 650], [1280, 800]] : [[375, 667], [412, 839]]
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    for (const [id, title, play] of [['apex-spin', 'Apex Spin', 'PLAY MATCH'], ['solaris-court', 'Solaris Court', 'START TOUR'], ['crown-bowl', 'Crown Bowl', 'PLAY']]) {
      const frame = await open(page, id, title)
      const fits = await frame.getByRole('button', { name: play, exact: true }).evaluate((b) => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight })
      expect(fits, `${id} at ${width}x${height}`).toBe(true)
      const name = await frame.locator('h1, h2, .as-title').first().evaluate((h) => { const r = h.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.right <= innerWidth })
      expect(name, `${id} title at ${width}x${height}`).toBe(true)
      await frame.getByRole('button', { name: play, exact: true }).click()
      await page.waitForTimeout(300)
      const off = await frame.locator('button').evaluateAll((all) => all.filter((b) => b.checkVisibility()).filter((b) => { const r = b.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight }).map((b) => b.textContent))
      expect(off, `${id} buttons off screen at ${width}x${height}`).toEqual([])
    }
  }
})

test('the three games start with the network off after the first visit, and only they may be framed', async ({ page, context, request }) => {
  for (const id of ['apex-spin', 'solaris-court', 'crown-bowl']) {
    const r = await request.get(`/games/${id}/index.html`)
    expect(r.headers()['x-frame-options']).toBe('SAMEORIGIN')
    expect(r.headers()['content-security-policy']).toContain("frame-ancestors 'self'")
  }
  expect((await request.get('/')).headers()['x-frame-options']).toBe('DENY')
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true)
  await context.setOffline(true)
  for (const [id, title, play] of [['apex-spin', 'Apex Spin', 'PLAY MATCH'], ['solaris-court', 'Solaris Court', 'START TOUR'], ['crown-bowl', 'Crown Bowl', 'PLAY']]) {
    const frame = await open(page, id, title)
    await expect(frame.getByRole('button', { name: play, exact: true })).toBeVisible()
  }
})
