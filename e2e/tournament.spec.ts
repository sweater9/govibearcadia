import { expect, test, type Browser, type Page } from '@playwright/test'
import { overflowsHorizontally } from './helpers'

// Real browser sessions (one per player) through the tournament page and the match rooms, against the real Worker.

const status = (p: Page) => p.locator('.c4-status')
const col = (p: Page, n: number) => p.getByRole('button', { name: `Drop in column ${n}` })

async function newPlayer(browser: Browser, baseURL: string, mobile: boolean): Promise<Page> {
  const opts = mobile ? { baseURL, viewport: { width: 393, height: 851 }, hasTouch: true } : { baseURL }
  return (await browser.newContext(opts)).newPage()
}

/** The host makes a tournament; everyone else opens the invite link and joins. Returns the pages (host first) and the code. */
async function gather(browser: Browser, baseURL: string, mobile: boolean, players: number) {
  const pages = await Promise.all(Array.from({ length: players }, () => newPlayer(browser, baseURL, mobile)))
  const host = pages[0]
  await host.goto('/online')
  await host.getByRole('button', { name: 'Start a tournament' }).click()
  await expect(host).toHaveURL(/\/tournament\/[A-Z2-9]{6}\?g=connect-four&c=1$/)
  const code = host.url().split('/').pop()!.split('?')[0]
  for (const p of pages.slice(1)) await p.goto(`/tournament/${code}`)
  for (const p of pages) {
    await expect(p.getByRole('heading', { name: 'Connect Four tournament' })).toBeVisible()
    await p.getByRole('button', { name: 'Join the tournament' }).click()
  }
  await expect(host.getByRole('heading', { name: `Players (${players} of 8)` })).toBeVisible()
  return { pages, host, code }
}

/** Plays one Connect Four game on two pages already in the same room: whoever moves first wins with four in a column. */
async function playMatch(a: Page, b: Page): Promise<{ winner: Page; loser: Page }> {
  await expect(status(a)).toBeVisible()
  await expect(status(b)).toBeVisible()
  await expect.poll(async () => (await status(a).textContent()) === 'Your move' || (await status(b).textContent()) === 'Your move').toBe(true)
  const [first, second] = (await status(a).textContent()) === 'Your move' ? [a, b] : [b, a]
  for (let i = 0; i < 4; i++) {
    await col(first, 1).click()
    if (i < 3) {
      await expect(status(second)).toHaveText('Your move')
      await col(second, 2).click()
      await expect(status(first)).toHaveText('Your move')
    }
  }
  await expect(first.getByRole('link', { name: 'Back to the bracket' })).toBeVisible()
  await expect(second.getByRole('link', { name: 'Back to the bracket' })).toBeVisible()
  return { winner: first, loser: second }
}

/** Everyone who has a match ready opens it; pages sharing a room play it. Returns who won and lost. */
async function playRound(pages: Page[], expected: number) {
  const link = (p: Page) => p.getByRole('link', { name: 'Play your match' })
  await expect.poll(async () => (await Promise.all(pages.map((p) => link(p).isVisible()))).filter(Boolean).length).toBe(expected)
  const playing: Page[] = []
  for (const p of pages) if (await p.getByRole('link', { name: 'Play your match' }).isVisible()) playing.push(p)
  for (const p of playing) await p.getByRole('link', { name: 'Play your match' }).click()
  await Promise.all(playing.map((p) => expect(p).toHaveURL(/\/room\/[A-Z2-9]{6}\?g=connect-four&tour=[A-Z2-9]{6}$/)))
  const rooms = new Map<string, Page[]>()
  for (const p of playing) rooms.set(p.url().split('?')[0], [...(rooms.get(p.url().split('?')[0]) ?? []), p])
  const results = await Promise.all([...rooms.values()].map(([a, b]) => playMatch(a, b)))
  for (const p of playing) await p.getByRole('link', { name: 'Back to the bracket' }).click()
  return results
}

test('four friends play a whole tournament to a champion, outsiders cannot take a seat, and the host alone can start it', async ({ browser, baseURL, isMobile }) => {
  test.setTimeout(240_000)
  const { pages, host, code } = await gather(browser, baseURL!, !!isMobile, 4)
  for (const p of pages.slice(1)) {
    await expect(p.getByRole('button', { name: 'Start the tournament' })).toHaveCount(0)
    await expect(p.getByText('will start it')).toBeVisible()
  }
  await expect(host.getByRole('button', { name: 'Start the tournament' })).toBeEnabled()
  await host.getByRole('button', { name: 'Start the tournament' }).click()
  for (const p of pages) await expect(p.getByRole('heading', { name: 'Semi-finals', exact: true })).toBeVisible()
  await expect(host.getByRole('heading', { name: 'Final', exact: true })).toBeVisible()

  // A latecomer cannot join once it has started.
  const late = await newPlayer(browser, baseURL!, !!isMobile)
  await late.goto(`/tournament/${code}`)
  await expect(late.getByRole('heading', { name: 'Semi-finals', exact: true })).toBeVisible()
  await expect(late.getByRole('button', { name: 'Join the tournament' })).toHaveCount(0)

  // Semi-finals: two rooms at once.
  const semis = await playRound(pages, 4)
  expect(semis).toHaveLength(2)
  const roomOfSemi = semis[0].winner.url()
  expect(roomOfSemi).toMatch(/\/tournament\/[A-Z2-9]{6}$/) // back on the bracket
  const finalists = semis.map((s) => s.winner)
  for (const f of finalists) await expect(f.getByRole('link', { name: 'Play your match' })).toBeVisible()
  for (const s of semis) await expect(s.loser.getByText('Waiting for your next match.')).toBeVisible()

  // An outsider cannot sit in the final's room, but can watch it.
  await finalists[0].getByRole('link', { name: 'Play your match' }).click()
  await expect(finalists[0]).toHaveURL(/\/room\//)
  const roomPath = new URL(finalists[0].url()).pathname + new URL(finalists[0].url()).search
  await late.goto(roomPath)
  await expect(late.getByText('Could not join this room')).toBeVisible()
  await late.goto(`${roomPath}&w=1`)
  await expect(late.getByText('You are watching')).toBeVisible()
  await finalists[0].getByRole('link', { name: 'Back to the tournament' }).click()

  const finals = await playRound(pages, 2)
  expect(finals).toHaveLength(1)
  const { winner, loser } = finals[0]
  await expect(winner.getByText('You won the tournament!')).toBeVisible()
  await expect(loser.getByText('won the tournament.')).toBeVisible()
  await expect(host.getByText(/won the tournament/)).toBeVisible()
  expect(await overflowsHorizontally(winner)).toBe(false)
})

test('three players: a bye, a withdrawal and a host walkover still produce a champion', async ({ browser, baseURL, isMobile }) => {
  test.setTimeout(180_000)
  const { pages, host } = await gather(browser, baseURL!, !!isMobile, 3)
  await host.getByRole('button', { name: 'Start the tournament' }).click()
  for (const p of pages) await expect(p.getByRole('heading', { name: 'Final', exact: true })).toBeVisible()
  await expect(host.getByText('Bye').first()).toBeVisible()
  // Whoever has the first-round match withdraws; their opponent (the bye holder) is left to meet the final.
  let leaver: Page | undefined
  for (const p of pages) if (await p.getByRole('link', { name: 'Play your match' }).isVisible()) leaver = p
  expect(leaver).toBeDefined()
  await leaver!.getByRole('button', { name: 'Withdraw' }).click()
  await leaver!.getByRole('button', { name: 'Yes, withdraw' }).click()
  await expect(host.getByText('(walkover)').first()).toBeVisible()
  // The final is ready between the other two; the host gives it to the first player listed.
  await host.getByRole('button', { name: 'Give it to the first' }).click()
  await expect(host.getByText(/won the tournament/)).toBeVisible()
})

test('a tournament that does not exist says so, and a bad code is rejected', async ({ page }) => {
  await page.goto('/tournament/K7M2PQ')
  await expect(page.getByText('does not exist or has expired')).toBeVisible()
  await page.goto('/tournament/abc')
  await expect(page.getByText('That tournament code is not valid')).toBeVisible()
})

test('when tournaments are switched off the entry point is hidden and a tournament link explains why', async ({ page }) => {
  await page.route('**/api/tournaments/status', (route) => route.fulfill({ json: { enabled: false } }))
  await page.route('**/api/tournaments/*/ws', (route) => route.abort())
  await page.goto('/online')
  await expect(page.getByRole('button', { name: 'Create a room' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Start a tournament' })).toHaveCount(0)
  await page.goto('/tournament/K7M2PQ')
  await expect(page.getByText('Tournaments are switched off right now')).toBeVisible()
})

test('the lobby and the bracket fit the screen', async ({ browser, baseURL, isMobile }) => {
  test.setTimeout(120_000)
  const { pages, host } = await gather(browser, baseURL!, !!isMobile, 3)
  expect(await overflowsHorizontally(host)).toBe(false)
  await host.getByRole('button', { name: 'Start the tournament' }).click()
  await expect(pages[1].getByRole('heading', { name: 'Final', exact: true })).toBeVisible()
  expect(await overflowsHorizontally(pages[1])).toBe(false)
})
