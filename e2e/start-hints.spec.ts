import { expect, test } from '@playwright/test'

// The start hint must be readable without hiding what the player controls.
const GAMES = [
  { id: 'neon-pong', hint: '.pong-hint', pieces: '.pong-paddle, .pong-ball' },
  { id: 'brick-breaker', hint: '.brk-hint', pieces: '.brk-paddle, .brk-ball' },
  { id: 'space-defender', hint: '.sd-hint', pieces: '.sd-ship' },
]
for (const g of GAMES) {
  test(`${g.id}: the start hint does not cover the player's pieces`, async ({ page }) => {
    await page.goto(`/play/${g.id}`)
    const hint = (await page.locator(g.hint).boundingBox())!
    const pieces = page.locator(g.pieces)
    const n = await pieces.count()
    expect(n).toBeGreaterThan(0)
    for (let i = 0; i < n; i++) {
      const b = (await pieces.nth(i).boundingBox())!
      const apart = b.x + b.width <= hint.x || b.x >= hint.x + hint.width || b.y + b.height <= hint.y || b.y >= hint.y + hint.height
      expect(apart, `piece ${i} is under the hint`).toBe(true)
    }
  })
}
