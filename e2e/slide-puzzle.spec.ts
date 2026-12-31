import { expect, test } from '@playwright/test'
import { expectRows, readTable } from './helpers'
import { newPuzzle } from '../src/games/slide/rules'

/** Shortest list of arrow keys that solves a 3x3 board (breadth-first search). */
function solve(tiles: number[]): string[] {
  const goal = '1,2,3,4,5,6,7,8,0'
  const start = tiles.join(',')
  const prev = new Map<string, [string, string] | null>([[start, null]])
  const queue = [start]
  const moves: [string, number][] = [['ArrowUp', 3], ['ArrowDown', -3], ['ArrowLeft', 1], ['ArrowRight', -1]]
  while (queue.length) {
    const s = queue.shift()!
    if (s === goal) break
    const t = s.split(',').map(Number)
    const g = t.indexOf(0)
    for (const [key, d] of moves) {
      const from = g + d
      if (from < 0 || from > 8 || (Math.abs(d) === 1 && Math.floor(from / 3) !== Math.floor(g / 3))) continue
      const n = [...t]
      n[g] = n[from]
      n[from] = 0
      const k = n.join(',')
      if (!prev.has(k)) {
        prev.set(k, [s, key])
        queue.push(k)
      }
    }
  }
  const path: string[] = []
  for (let k = goal; prev.get(k); k = prev.get(k)![0]) path.unshift(prev.get(k)![1])
  return path
}

test('a 3x3 board solved with the arrow keys is saved once as a win', async ({ page }) => {
  await page.goto('/play/slide-puzzle?seed=e2e')
  await expect(page.locator('.sl-board')).toBeVisible()
  await page.getByRole('button', { name: '3×3' }).click()
  const keys = solve(newPuzzle('e2e', 3).tiles)
  for (const k of keys) await page.keyboard.press(k)
  await expect(page.getByText('Solved!')).toBeVisible()
  await expect(page.getByTestId('sl-moves')).toHaveText(String(keys.length))
  await expectRows(page, 'history', 1)
  const [row] = await readTable(page, 'history')
  expect(row).toMatchObject({ gameId: 'slide-puzzle', won: true })
})

test('tapping a tile next to the gap moves it, and picture mode draws the picture', async ({ page }) => {
  await page.goto('/play/slide-puzzle?seed=e2e')
  const p = newPuzzle('e2e', 4)
  const gap = p.tiles.indexOf(0)
  const beside = [gap - 1, gap + 1, gap - 4, gap + 4].find((i) => i >= 0 && i < 16 && (Math.abs(i - gap) === 4 || Math.floor(i / 4) === Math.floor(gap / 4)))!
  await page.getByRole('button', { name: `Tile ${p.tiles[beside]}`, exact: true }).click()
  await expect(page.getByTestId('sl-moves')).toHaveText('1')
  await page.getByRole('button', { name: 'Show the picture' }).click()
  await expect(page.locator('.sl-tile svg')).toHaveCount(15)
})
