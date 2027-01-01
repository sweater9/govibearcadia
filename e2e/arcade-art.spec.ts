import { expect, test } from '@playwright/test'
import { createRandom } from '../src/lib/rng'
import { newGame as newCarve } from '../src/games/carve/rules'
import { newGame as newVibe } from '../src/games/vibeline/rules'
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

test('Memory Grid: a hidden card is face down, and flipping it shows its picture', async ({ page }) => {
  await page.goto('/play/memory-grid?seed=art')
  const cards = page.locator('.memory-grid button')
  await expect(cards).toHaveCount(12)
  // Which way each side faces: the sign of the screen-facing axis, multiplied up from the side to the button.
  const facing = (i: number) => cards.nth(i).evaluate((b) => {
    const m = (q: string) => new DOMMatrix(getComputedStyle(b.querySelector(q)!).transform).m33
    const hidden = (q: string) => getComputedStyle(b.querySelector(q)!).backfaceVisibility
    return { front: Math.round(m('.mg-card') * m('.mg-front')), back: Math.round(m('.mg-card') * m('.mg-back')), sides: [hidden('.mg-front'), hidden('.mg-back')] }
  })
  for (let i = 0; i < 12; i++) expect(await facing(i)).toEqual({ front: -1, back: 1, sides: ['hidden', 'hidden'] })
  await cards.first().click()
  await expect.poll(() => facing(0)).toEqual({ front: 1, back: -1, sides: ['hidden', 'hidden'] })
  expect(await facing(1)).toMatchObject({ front: -1, back: 1 })
})

test('Neon Merge: every value has its own colour and its number fits the tile', async ({ page }) => {
  await page.goto('/play/neon-merge?seed=art')
  await expect(page.locator('.merge-tile')).toHaveCount(16)
  const r = await page.evaluate(() => [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 131072].map((v, i) => {
    const t = document.querySelectorAll<HTMLElement>('.merge-tile')[i]
    t.className = `merge-tile tile-${Math.min(v, 2048)}`
    t.textContent = String(v)
    const range = document.createRange()
    range.selectNodeContents(t)
    return { neon: getComputedStyle(t).getPropertyValue('--neon').trim(), over: range.getBoundingClientRect().width - t.getBoundingClientRect().width }
  }))
  expect(new Set(r.slice(0, 11).map((t) => t.neon)).size).toBe(11)
  for (const t of r) expect(t.over).toBeLessThan(0)
})

test('Rhythm Master: each lane has its target centred on the hit line, and pressing lights it', async ({ page }) => {
  await page.goto('/play/rhythm-master?seed=art')
  await expect(page.locator('.rh-pad')).toHaveCount(4)
  const off = await page.evaluate(() => {
    const mid = (e: Element) => { const b = e.getBoundingClientRect(); return b.top + b.height / 2 }
    const line = mid(document.querySelector('.rm-line')!)
    return Array.from(document.querySelectorAll('.rh-pad')).map((p) => Math.abs(mid(p) - line))
  })
  for (const d of off) expect(d).toBeLessThan(1.5)
  await page.keyboard.down('f')
  await expect(page.locator('.rm-lane[data-down]')).toHaveAttribute('data-lane', '1')
  await page.keyboard.up('f')
  await expect(page.locator('.rm-lane[data-down]')).toHaveCount(0)
})

test('Neon Snake: the drawing follows every square, and the head faces the way it moves', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/neon-snake?seed=art')
  await expect(page.locator('.snake-seg')).toHaveCount(3)
  for (const [key, angle] of [['ArrowUp', 0], ['ArrowLeft', 270]] as const) {
    await page.keyboard.press(key)
    await expect.poll(async () => { await page.clock.runFor(60); return page.locator('.snake-art > g').last().getAttribute('transform') }).toContain(`rotate(${angle})`)
    const at = await page.evaluate(() => {
      const xy = (e: Element) => [Number(e.getAttribute('data-x')) + 0.5, Number(e.getAttribute('data-y')) + 0.5]
      const segs = Array.from(document.querySelectorAll('.snake-seg')).map(xy)
      const joints = Array.from(document.querySelectorAll('.snake-art > circle')).map((c) => [Number(c.getAttribute('cx')), Number(c.getAttribute('cy'))])
      return { segs, joints, head: document.querySelector('.snake-art > g:last-child')!.getAttribute('transform'), food: document.querySelector('.snake-art > g')!.getAttribute('transform'), foodAt: xy(document.querySelector('.snake-food')!) }
    })
    expect(at.joints).toEqual(at.segs.slice(1))
    expect(at.head).toBe(`translate(${at.segs[0].join(' ')}) rotate(${angle})`)
    expect(at.food).toBe(`translate(${at.foodAt.join(' ')})`)
  }
})

test('Pulse Tap: the target stays the same size and changes colour after a hit', async ({ page }) => {
  await page.goto('/play/pulse-tap?seed=art')
  await page.getByRole('button', { name: 'Start run' }).click()
  const target = page.locator('.pulse-field > .target')
  const look = () => target.evaluate((e) => ({ w: (e as HTMLElement).offsetWidth, h: (e as HTMLElement).offsetHeight, hue: getComputedStyle(e).getPropertyValue('--hue') }))
  const first = await look()
  expect([first.w, first.h]).toEqual([66, 66])
  await target.click({ force: true })
  await expect.poll(async () => (await look()).hue).not.toBe(first.hue)
  expect([(await look()).w, (await look()).h]).toEqual([66, 66])
})

test('Neon Pong: the big court numbers are decoration and match the score', async ({ page }) => {
  await page.goto('/play/neon-pong?seed=art')
  await expect(page.locator('.pong-digit')).toHaveText(['0', '0'])
  for (const side of ['ai', 'you']) await expect(page.locator(`.pong-digit.${side}`)).toHaveAttribute('aria-hidden', 'true')
})

test('Minesweeper: flowers and grass never hint at where the mines are', async ({ page }) => {
  const turf = async (seed: string) => {
    await page.goto(`/play/minesweeper?seed=${seed}`)
    await expect(page.locator('.mine-cell')).toHaveCount(81)
    return page.locator('.mine-cell').evaluateAll((all) => all.map((c) => c.innerHTML))
  }
  const first = await turf('art-one')
  expect(first.filter(Boolean).length).toBeGreaterThan(10)
  expect(await turf('art-two')).toEqual(first) // different mines, same garden
  await page.locator('.mine-cell').nth(5).click({ button: 'right' })
  await expect(page.locator('.mine-cell.flagged .ms-flag')).toHaveCount(1)
})

test('Tic-Tac-Toe: each mark is drawn in its square', async ({ page }) => {
  await page.goto('/play/tic-tac-toe?seed=art')
  await page.locator('[data-cell="0"]').click()
  await expect(page.locator('[data-cell="0"] .ttt-mark')).toBeVisible()
  await expect(page.locator('.ttt-mark')).toHaveCount(2) // the computer has answered
  await expect(page.locator('.ttt-cell[data-p="2"] .ttt-mark')).toHaveCount(1)
  await expect(page.locator('.ttt-strike')).toHaveCount(0)
})

test('Tic-Tac-Toe: the result panel is on top of the board, so Play again works', async ({ page }) => {
  await page.goto('/play/tic-tac-toe?seed=art')
  for (let i = 0; i < 9 && !(await page.locator('.game-over').count()); i++) {
    await expect(page.locator('.ttt-cell:enabled').or(page.locator('.game-over')).first()).toBeVisible()
    if (await page.locator('.game-over').count()) break
    await page.locator('.ttt-cell:enabled').first().click()
    await page.waitForTimeout(100)
  }
  await page.getByRole('button', { name: 'Play again' }).click()
  await expect(page.locator('.ttt-mark')).toHaveCount(0)
})

test('Dots and Boxes: the paper covers the whole board and lines use the owner’s crayon', async ({ page }) => {
  await page.goto('/play/dots-and-boxes?seed=art')
  await expect(page.locator('.db-paper')).toBeVisible()
  await page.locator('[data-edge="0"]').click({ force: true })
  await expect(page.locator('.db-line[data-owner="2"]').first()).toBeAttached() // the computer has answered
  const [one, two] = await page.evaluate(() => ['1', '2'].map((o) => getComputedStyle(document.querySelector(`.db-line[data-owner="${o}"]`)!).stroke))
  expect(one).toBe('rgb(18, 119, 207)')
  expect(two).toBe('rgb(232, 89, 12)')
})

test('VibeLine: the ribbon has one coloured piece for every step and follows Undo', async ({ page }) => {
  await page.goto('/play/vibeline?seed=e2e-vibeline')
  const board = page.locator('.vl-board')
  await expect(board).toBeVisible()
  const pieces = page.locator('.vl-line line:not(.vl-shine)')
  await expect(pieces).toHaveCount(0)
  await board.focus()
  const path = newVibe(5, createRandom('e2e-vibeline')).puzzle.solution
  for (let i = 1; i < 6; i++) await page.keyboard.press({ 1: 'ArrowRight', [-1]: 'ArrowLeft', 5: 'ArrowDown', [-5]: 'ArrowUp' }[path[i] - path[i - 1]]!)
  const on = 6
  await expect(page.locator('[data-on]')).toHaveCount(on)
  await expect(pieces).toHaveCount(on - 1)
  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(pieces).toHaveCount(on - 2)
})

test('Nonogram: a filled square gets a tile and a marked one does not', async ({ page }) => {
  await page.goto('/play/nonogram?seed=art')
  const cell = page.locator('.ng-cell')
  const face = (i: number) => cell.nth(i).evaluate((c) => getComputedStyle(c, '::after').content)
  expect(await face(0)).toBe('none')
  await cell.nth(0).click()
  await expect.poll(() => face(0)).toBe('""')
  await page.getByRole('button', { name: 'Mark empty' }).click()
  await cell.nth(1).click()
  await expect.poll(() => face(1)).toBe('"×"')
})

test('Gravity Flip: spikes point away from their wall and the astronaut stands on the ceiling', async ({ page }) => {
  await page.goto('/play/gravity-flip')
  const player = page.getByTestId('gf-player')
  await expect(player.locator('svg')).toBeVisible()
  await page.keyboard.press(' ')
  await expect(player).toHaveClass(/up/)
  expect(await player.evaluate((p) => getComputedStyle(p).transform)).toBe('matrix(1, 0, 0, -1, 0, 0)')
  for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Next level' }).click()
  // Spike corridor: one spike hangs from the ceiling and two stand on the floor.
  const turned = await page.locator('.gf-cell.spike svg > g').evaluateAll((g) => g.map((e) => e.getAttribute('transform')))
  expect(turned).toEqual(['rotate(180 16 16)', null, null])
})

test('Carve: a cut piece is joined inside and has edges only around the outside', async ({ page }) => {
  await page.goto('/play/carve?seed=art')
  const piece = newCarve(5, createRandom('art')).puzzle.solution.find((r) => r.r1 > r.r0 && r.c1 > r.c0)!
  const at = async (r: number, c: number) => { const b = (await page.locator(`[data-cell="${r * 5 + c}"]`).boundingBox())!; return [b.x + b.width / 2, b.y + b.height / 2] as const }
  await page.mouse.move(...(await at(piece.r0, piece.c0)))
  await page.mouse.down()
  await page.mouse.move(...(await at(piece.r1, piece.c1)), { steps: 4 })
  await page.mouse.up()
  const sides = (r: number, c: number) => page.locator(`[data-cell="${r * 5 + c}"]`).evaluate((e) => ['--t', '--r', '--b', '--l'].map((v) => getComputedStyle(e).getPropertyValue(v).trim()).join(''))
  expect(await sides(piece.r0, piece.c0)).toBe('1001')
  expect(await sides(piece.r1, piece.c1)).toBe('0110')
})

test('Twofold: a tap draws a sun, then a moon, then clears the tile', async ({ page }) => {
  await page.goto('/play/twofold?seed=art')
  const cell = page.locator('.tf-cell:not(.given)').first()
  await expect(cell.locator('svg')).toHaveCount(0)
  await cell.click()
  await expect(cell).toHaveClass(/s0/)
  await expect(cell.locator('svg')).toBeVisible()
  await cell.click()
  await expect(cell).toHaveClass(/s1/)
  await expect(cell.locator('svg')).toBeVisible()
  await cell.click()
  await expect(cell.locator('svg')).toHaveCount(0)
})
