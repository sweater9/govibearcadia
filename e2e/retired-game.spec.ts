import { expect, test } from '@playwright/test'

// Apex Sprint was taken down on 1 January 2027. Someone who played it keeps everything they earned.
test('a retired game: old links go home, and its history and points stay', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((ok, no) => {
      const open = indexedDB.open('govibearcadia')
      open.onsuccess = () => ok(open.result)
      open.onerror = () => no(open.error)
    })
    const at = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString()
    const tx = db.transaction(['progress', 'history', 'favorites'], 'readwrite')
    tx.objectStore('progress').put({ gameId: 'apex-sprint', highScore: 740, plays: 2, lastPlayed: at(1) })
    tx.objectStore('progress').put({ gameId: 'neon-pong', highScore: 50, plays: 3, lastPlayed: at(60) })
    tx.objectStore('favorites').put({ gameId: 'apex-sprint', addedAt: at(1) })
    for (const [gameId, score, m] of [['apex-sprint', 740, 1], ['neon-pong', 50, 60]] as const) tx.objectStore('history').put({ gameId, score, durationMs: 60_000, won: true, playedAt: at(m) })
    await new Promise<void>((ok, no) => { tx.oncomplete = () => ok(); tx.onerror = () => no(tx.error) })
    db.close()
  })

  await page.goto('/play/apex-sprint')
  await expect(page).toHaveURL(/\/$/)
  // The latest game that still exists is offered instead.
  await expect(page.locator('.continue').getByRole('heading', { name: 'Neon Pong' })).toBeVisible()
  await expect(page.locator('.game-card', { hasText: 'Apex Sprint' })).toHaveCount(0)

  await page.goto('/passport')
  await expect(page.locator('.pp-records').getByRole('cell', { name: 'Apex Sprint', exact: true })).toBeVisible()
  await expect(page.locator('.pp-records')).toContainText('740')
})
