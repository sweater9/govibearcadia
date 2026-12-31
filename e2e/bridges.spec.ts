import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { newGame, placed, solved, type BState } from '../src/games/bridges/rules'

function answer(s: BState): number[] {
  const p = s.puzzle
  const val = p.edges.map(() => 0)
  const go = (e: number): boolean => {
    if (e === p.edges.length) return solved({ ...s, bridges: val })
    for (let v = 0; v <= 2; v++) {
      if (v && p.edges[e].cross.some((x) => x < e && val[x] > 0)) continue
      val[e] = v
      if ([p.edges[e].a, p.edges[e].b].every((i) => placed({ ...s, bridges: val }, i) <= p.islands[i].n) && go(e + 1)) return true
    }
    val[e] = 0
    return false
  }
  go(0)
  return [...val]
}

test('an easy puzzle solved by tapping bridges is saved once as a win', async ({ page }) => {
  await page.goto('/play/bridges?seed=e2e')
  await page.getByRole('button', { name: 'Easy' }).click()
  await expect(page.locator('.br-board')).toBeVisible()
  const want = answer(newGame('e2e:1', 0))
  const edges = page.locator('.br-edge .br-hit')
  for (let k = 0; k < want.length; k++) for (let n = 0; n < want[k]; n++) await edges.nth(k).click({ force: true })
  await expect(page.getByText('Every island joined!')).toBeVisible()
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'bridges', won: true })
})

test('dragging from an island toward a neighbour builds a bridge', async ({ page }) => {
  await page.goto('/play/bridges?seed=e2e')
  await page.getByRole('button', { name: 'Easy' }).click()
  const s = newGame('e2e:1', 0)
  const e = s.puzzle.edges[0]
  const from = page.locator('.br-island').nth(e.a)
  const to = page.locator('.br-island').nth(e.b)
  const a = (await from.boundingBox())!
  const b = (await to.boundingBox())!
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(page.locator('.br-edge').first()).toHaveAttribute('data-n', '1')
})
