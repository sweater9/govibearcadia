import { expect, type Page } from '@playwright/test'

export const GAMES = [
  { id: 'neon-merge', title: 'Neon Merge', category: 'Puzzle', chunk: 'NeonMerge' },
  { id: 'memory-grid', title: 'Memory Grid', category: 'Focus', chunk: 'MemoryGrid' },
  { id: 'pulse-tap', title: 'Pulse Tap', category: 'Arcade', chunk: 'PulseTap' },
  { id: 'minesweeper', title: 'Minesweeper', category: 'Logic', chunk: 'Minesweeper' },
  { id: 'neon-snake', title: 'Neon Snake', category: 'Retro', chunk: 'NeonSnake' },
  { id: 'color-sort', title: 'Color Sort', category: 'Puzzle', chunk: 'ColorSort' },
  { id: 'connect-four', title: 'Connect Four', category: 'Strategy', chunk: 'ConnectFour' },
  { id: 'tic-tac-toe', title: 'Tic-Tac-Toe', category: 'Strategy', chunk: 'TicTacToe' },
  { id: 'checkers', title: 'Checkers', category: 'Strategy', chunk: 'Checkers' },
  { id: 'battleship', title: 'Battleship', category: 'Strategy', chunk: 'Battleship' },
  { id: 'daily-word', title: 'Daily Word', category: 'Word', chunk: 'DailyWord' },
  { id: 'brick-breaker', title: 'Brick Breaker', category: 'Arcade', chunk: 'BrickBreaker' },
  { id: 'neon-pong', title: 'Neon Pong', category: 'Arcade', chunk: 'NeonPong' },
  { id: 'nonogram', title: 'Nonogram', category: 'Logic', chunk: 'Nonogram' },
  { id: 'traffic-dodger', title: 'Traffic Dodger', category: 'Arcade', chunk: 'TrafficDodger' },
  { id: 'stack-tower', title: 'Stack Tower', category: 'Arcade', chunk: 'StackTower' },
  { id: 'lane-hopper', title: 'Lane Hopper', category: 'Arcade', chunk: 'LaneHopper' },
  { id: 'mole-mash', title: 'Mole Mash', category: 'Arcade', chunk: 'MoleMash' },
  { id: 'sudoku-master', title: 'Sudoku Master', category: 'Logic', chunk: 'SudokuMaster' },
  { id: 'space-defender', title: 'Space Defender', category: 'Arcade', chunk: 'SpaceDefender' },
  { id: 'gravity-flip', title: 'Gravity Flip', category: 'Puzzle', chunk: 'GravityFlip' },
  { id: 'vibeline', title: 'VibeLine', category: 'Puzzle', chunk: 'VibeLine' },
  { id: 'twofold', title: 'Twofold', category: 'Logic', chunk: 'Twofold' },
  { id: 'carve', title: 'Carve', category: 'Logic', chunk: 'Carve' },
  { id: 'ghata-bara', title: 'Ghata Bara', category: 'Strategy', chunk: 'GhataBara' },
  { id: 'aadu-puli-attam', title: 'Aadu Puli Attam', category: 'Strategy', chunk: 'AaduPuliAttam' },
  { id: 'pallanguzhi', title: 'Pallanguzhi', category: 'Strategy', chunk: 'Pallanguzhi' },
  { id: 'carrom', title: 'Carrom', category: 'Arcade', chunk: 'Carrom' },
  { id: 'taiwanese-mahjong', title: 'Taiwanese Mahjong', category: 'Strategy', chunk: 'Mahjong' },
  { id: 'world-trip', title: 'World Trip', category: 'Strategy', chunk: 'WorldTrip' },
  { id: 'ludo', title: 'Ludo', category: 'Strategy', chunk: 'Ludo' },
  { id: 'indian-rummy', title: 'Indian Rummy', category: 'Strategy', chunk: 'Rummy' },
  { id: 'klondike', title: 'Klondike Solitaire', category: 'Cards', chunk: 'Klondike' },
  { id: 'call-break', title: 'Call Break', category: 'Cards', chunk: 'CallBreak' },
  { id: 'chess', title: 'Chess', category: 'Strategy', chunk: 'Chess' },
  { id: 'blackjack', title: 'Blackjack', category: 'Strategy', chunk: 'Blackjack' },
  { id: 'poker', title: 'Poker', category: 'Strategy', chunk: 'Poker' },
  { id: 'nine-mens-morris', title: "Nine Men's Morris", category: 'Strategy', chunk: 'Morris' },
  { id: 'cribbage', title: 'Cribbage', category: 'Cards', chunk: 'Cribbage' },
  { id: 'chinese-checkers', title: 'Star Hop', category: 'Strategy', chunk: 'ChineseCheckers' },
  { id: 'asteroid-assault', title: 'Rock Blaster', category: 'Arcade', chunk: 'AsteroidAssault' },
  { id: 'pinball', title: 'Pinball', category: 'Arcade', chunk: 'Pinball' },
  { id: 'tower-defense', title: 'Tower Defense', category: 'Arcade', chunk: 'TowerDefense' },
  { id: 'go', title: 'Go', category: 'Strategy', chunk: 'Go' },
  { id: 'quoridor', title: 'Wall Race', category: 'Strategy', chunk: 'Quoridor' },
  { id: 'durak', title: 'Durak', category: 'Cards', chunk: 'Durak' },
  { id: 'scopa', title: 'Scopa', category: 'Cards', chunk: 'Scopa' },
  { id: 'maze-runner', title: 'Maze Runner', category: 'Arcade', chunk: 'MazeRunner' },
  { id: 'dots-and-boxes', title: 'Dots and Boxes', category: 'Strategy', chunk: 'DotsAndBoxes' },
  { id: 'hangman', title: 'Hangman', category: 'Word', chunk: 'Hangman' },
  { id: 'crazy-eights', title: 'Crazy Eights', category: 'Cards', chunk: 'CrazyEights' },
  { id: 'shogi', title: 'Shogi', category: 'Strategy', chunk: 'Shogi' },
  { id: 'rhythm-master', title: 'Rhythm Master', category: 'Arcade', chunk: 'RhythmMaster' },
  { id: 'slap-pile', title: 'Slap Pile', category: 'Cards', chunk: 'SlapPile' },
  { id: 'marble-maze', title: 'Marble Maze', category: 'Arcade', chunk: 'MarbleMaze' },
  { id: 'neon-circuit', title: 'Neon Circuit', category: 'Arcade', chunk: 'NeonCircuit' },
  { id: 'pixel-run', title: 'Pixel Run', category: 'Arcade', chunk: 'PixelRun' },
  { id: 'cricket', title: 'Cricket', category: 'Arcade', chunk: 'Cricket' },
  { id: 'shade-spark', title: 'Shade & Spark', category: 'Arcade', chunk: 'ShadeSpark' },
  { id: 'solaris-rush', title: 'Solaris Rush', category: 'Arcade', chunk: 'SolarisRush' },
  { id: 'apex-spin', title: 'Apex Spin', category: 'Arcade', chunk: 'ApexSpin' },
  { id: 'solaris-court', title: 'Solaris Court', category: 'Arcade', chunk: 'SolarisCourt' },
  { id: 'crown-bowl', title: 'Crown Bowl', category: 'Arcade', chunk: 'CrownBowl' },
  { id: 'reversi', title: 'Reversi', category: 'Strategy', chunk: 'Reversi' },
  { id: 'mini-golf', title: 'Mini Golf', category: 'Arcade', chunk: 'MiniGolf' },
  { id: 'neon-type', title: 'Neon Type', category: 'Word', chunk: 'NeonType' },
  { id: 'air-hockey', title: 'Air Hockey', category: 'Arcade', chunk: 'AirHockey' },
  { id: 'slide-puzzle', title: 'Slide Puzzle', category: 'Puzzle', chunk: 'SlidePuzzle' },
  { id: 'archery', title: 'Archery', category: 'Arcade', chunk: 'Archery' },
  { id: 'switch-off', title: 'Switch Off', category: 'Puzzle', chunk: 'SwitchOff' },
  { id: 'bridges', title: 'Bridges', category: 'Logic', chunk: 'Bridges' },
  { id: 'kite-fight', title: 'Kite Fight', category: 'Arcade', chunk: 'KiteFight' },
  { id: 'tambola', title: 'Tambola', category: 'Cards', chunk: 'Tambola' },
  { id: 'penalty-shootout', title: 'Penalty Shootout', category: 'Arcade', chunk: 'PenaltyShootout' },
  { id: 'daily-trivia', title: 'Daily Trivia', category: 'Word', chunk: 'DailyTrivia' },
  { id: 'comet-caravan', title: 'Comet Caravan', category: 'Arcade', chunk: 'CometCaravan' },
] as const

type Row = Record<string, unknown>

/** Reads every row of an IndexedDB table straight from the browser, bypassing the app's own code. */
export async function readTable(page: Page, table: 'history' | 'progress' | 'favorites' | 'wallet'): Promise<Row[]> {
  return page.evaluate(
    (name) =>
      new Promise<Row[]>((resolve, reject) => {
        const open = indexedDB.open('govibearcadia')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const db = open.result
          if (!db.objectStoreNames.contains(name)) {
            db.close()
            resolve([])
            return
          }
          const request = db.transaction(name, 'readonly').objectStore(name).getAll()
          request.onerror = () => reject(request.error)
          request.onsuccess = () => {
            db.close()
            resolve(request.result as Row[])
          }
        }
      }),
    table,
  )
}

export const count = (page: Page, table: 'history' | 'progress' | 'favorites') =>
  readTable(page, table).then((rows) => rows.length)

/** Asserts a table has exactly `n` rows, and still has `n` after a short settle (catches late duplicates). */
export async function expectRows(page: Page, table: 'history' | 'progress' | 'favorites', n: number) {
  await expect.poll(() => count(page, table)).toBe(n)
  await page.waitForTimeout(400)
  expect(await count(page, table)).toBe(n)
}

/**
 * Taps the Pulse Tap target. The target pulses forever (a CSS scale animation), so Playwright can
 * never see it as "stable"; a forced click still lands on its centre, which is what a player does.
 */
export const hitTarget = (page: Page) => page.getByRole('button', { name: 'Tap target' }).click({ force: true })

/** True when the page scrolls sideways, which means something overflows the viewport. */
export const overflowsHorizontally = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)

/** Collects the hostname of every request the page makes. */
export function trackHosts(page: Page): Set<string> {
  const hosts = new Set<string>()
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.protocol === 'http:' || url.protocol === 'https:') hosts.add(url.hostname)
  })
  return hosts
}
