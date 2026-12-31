import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'

test('the mouse moves your mallet and strikes the puck, and a full match is saved once', async ({ page }) => {
  test.setTimeout(120_000)
  await page.clock.install()
  await page.goto('/play/air-hockey?seed=e2e')
  await expect(page.locator('.ah-field')).toBeVisible()
  await page.getByRole('button', { name: 'Face off' }).click()
  const field = page.locator('.ah-field')
  const box = (await field.boundingBox())!
  // Table units (100 by 160) to screen pixels.
  const at = (x: number, y: number) => page.mouse.move(box.x + (x / 100) * box.width, box.y + (y / 160) * box.height, { steps: 3 })
  const mallet = page.locator('.ah-p1')
  const before = await mallet.getAttribute('transform')
  await at(30, 140)
  await page.clock.runFor(400)
  expect(await mallet.getAttribute('transform')).not.toBe(before)
  // Guard the middle of your goal, and knock the puck back over the line when it stops in your half.
  for (let i = 0; i < 120 && (await field.getAttribute('data-status')) !== 'over'; i++) {
    await at(50, 140)
    await page.clock.runFor(2000)
    const x = Number(await page.locator('.ah-puck').getAttribute('cx'))
    const y = Number(await page.locator('.ah-puck').getAttribute('cy'))
    if (y > 84 && (await field.getAttribute('data-status')) === 'playing') {
      await at(x, Math.min(152, y + 14))
      await page.clock.runFor(300)
      await at(x, y - 30)
      await page.clock.runFor(300)
    }
  }
  await expect(field).toHaveAttribute('data-status', 'over')
  const you = Number(await page.getByTestId('ah-you').textContent())
  const them = Number(await page.getByTestId('ah-them').textContent())
  expect(Math.max(you, them)).toBe(7)
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'air-hockey', won: you > them })
})

test('two players: the arrow keys move the bottom mallet and W A S D the top one', async ({ page }) => {
  await page.clock.install()
  await page.goto('/play/air-hockey?seed=e2e')
  await page.getByRole('button', { name: '2 players' }).click()
  await page.getByRole('button', { name: 'Face off' }).click()
  const top = await page.locator('.ah-p2').getAttribute('transform')
  const bottom = await page.locator('.ah-p1').getAttribute('transform')
  await page.keyboard.down('ArrowLeft')
  await page.keyboard.down('d')
  await page.clock.runFor(400)
  await page.keyboard.up('ArrowLeft')
  await page.keyboard.up('d')
  expect(await page.locator('.ah-p1').getAttribute('transform')).not.toBe(bottom)
  expect(await page.locator('.ah-p2').getAttribute('transform')).not.toBe(top)
})
