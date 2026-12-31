import { expect, test, type Page } from '@playwright/test'
import { expectRows, readTable } from './helpers'

const num = async (page: Page, sel: string, attr: string) => Number(await page.locator(sel).getAttribute(attr))

test('putting with the keyboard plays the whole course, which is saved once', async ({ page }) => {
  // A whole game, played through the real page.
  test.setTimeout(90_000)
  await page.clock.install()
  await page.goto('/play/mini-golf?seed=e2e')
  await expect(page.locator('.mg-field')).toBeVisible()
  for (let hole = 0; hole < 6; hole++) {
    for (let stroke = 0; stroke < 8; stroke++) {
      if (await page.locator('.kit-panel').count()) break
      // Aim at the cup: the aim starts straight up and each key turns it by 0.05 radians.
      const [bx, by, cx, cy] = [await num(page, '.mg-ball', 'cx'), await num(page, '.mg-ball', 'cy'), await num(page, '.mg-cup', 'cx'), await num(page, '.mg-cup', 'cy')]
      const want = Math.atan2(cy - by, cx - bx)
      const line = page.locator('.mg-aim line')
      const [x1, y1, x2, y2] = await Promise.all(['x1', 'y1', 'x2', 'y2'].map((a) => line.getAttribute(a).then(Number)))
      let turn = want - Math.atan2(y2 - y1, x2 - x1)
      turn = Math.atan2(Math.sin(turn), Math.cos(turn))
      const steps = Math.round(turn / 0.05)
      for (let k = 0; k < Math.abs(steps); k++) await page.keyboard.press(steps > 0 ? 'ArrowRight' : 'ArrowLeft')
      await page.keyboard.press('Space')
      for (let t = 0; t < 30 && !(await page.locator('.mg-field[data-ready]').count()) && !(await page.locator('.kit-panel').count()); t++) await page.clock.runFor(300)
    }
    if (hole < 5) await page.getByRole('button', { name: 'Next hole' }).click()
  }
  await expect(page.getByText('Course complete')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'mini-golf' })
})

test('dragging back and letting go putts the ball', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/mini-golf?seed=e2e')
  const box = (await page.locator('.mg-field').boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height * 0.65, { steps: 4 })
  await page.mouse.up()
  await expect(page.getByTestId('mg-strokes')).toHaveText('1')
})
