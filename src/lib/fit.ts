import type { GameId } from '../types'

/**
 * Sizes a game's board to the room it really has: as wide or as tall as the panel allows, keeping its shape and
 * leaving every control under it on screen. Each game's CSS still sets a safe size on its own (phones, and before
 * this runs); this only scales the board on wider screens. It never touches game state.
 */
export type Fit = {
  board: string
  /** A length the game's CSS builds its board from. Without it, the board's width is set directly. */
  prop?: `--${string}`
  /** Widest the board may get, in px. */
  max?: number
  /** Room to keep free under the board, in px, for messages and buttons that appear during play. */
  below?: number
  /** The controls that must stay on screen under the board. Without it, every control in the game counts. */
  controls?: string
  /** Scale the height with the width, for a board whose CSS fixes both. */
  box?: boolean
}

export const FITS: Partial<Record<GameId, Fit>> = {
  // The pad under these two is an extra for a mouse, so it may sit below the fold.
  'neon-merge': { board: '.merge-board', controls: '.game-toolbar button' },
  'memory-grid': { board: '.memory-grid' },
  minesweeper: { board: '.mines-grid' },
  'neon-snake': { board: '.snake-board' },
  'connect-four': { board: '.c4-board' },
  'tic-tac-toe': { board: '.ttt-board', max: 640 },
  checkers: { board: '.ck-board' },
  'nine-mens-morris': { board: '.nm-board', below: 60 },
  'chinese-checkers': { board: '.cc-board' },
  go: { board: '.go-board' },
  quoridor: { board: '.qr-board' },
  shogi: { board: '.sg-play' },
  battleship: { board: '.bs-board' },
  'brick-breaker': { board: '.brk-field' },
  'neon-pong': { board: '.pong-field' },
  'sudoku-master': { board: '.sdk-grid' },
  'space-defender': { board: '.sd-field' },
  'comet-caravan': { board: '.cmc-field', max: 620 },
  'asteroid-assault': { board: '.aa-field' },
  'rhythm-master': { board: '.rm-field', box: true },
  // The start hint stands beside these two boards.
  'marble-maze': { board: '.mz-board', max: 620 },
  'neon-circuit': { board: '.nc-board' },
  cricket: { board: '.cri-field' },
  'pixel-run': { board: '.pr-field' },
  'gravity-flip': { board: '.gf-board' },
  // Their help line belongs with the board.
  vibeline: { board: '.vl-board', below: 46 },
  twofold: { board: '.tf-board', below: 46 },
  carve: { board: '.cv-board', below: 46 },
  'color-sort': { board: '.csort-tubes', below: 40 },
  'dots-and-boxes': { board: '.db-board' },
  klondike: { board: '.kl-board', prop: '--w' },
  'ghata-bara': { board: '.gb-board', controls: '.gb-roll', below: 60 },
  'aadu-puli-attam': { board: '.ap-board', below: 40 },
  'world-trip': { board: '.wt-board', max: 620, below: 42 },
  'stack-tower': { board: '.stk-field', prop: '--h' },
  nonogram: { board: '.ng-board', prop: '--c', max: 700 },
  'traffic-dodger': { board: '.tr-field', prop: '--h' },
  'lane-hopper': { board: '.hp-field', prop: '--h' },
  pinball: { board: '.pb-table', prop: '--h' },
  'tower-defense': { board: '.td-board', prop: '--h' },
  'mole-mash': { board: '.mm-board', prop: '--s' },
  chess: { board: '.ch-board', prop: '--b', below: 40 },
  ludo: { board: '.ld-board', below: 60 },
  'maze-runner': { board: '.mz-board', max: 620, controls: '.game-toolbar button' },
  reversi: { board: '.rv-board', below: 40 },
  'switch-off': { board: '.so-board', below: 40 },
  'slide-puzzle': { board: '.sl-board', below: 40 },
  bridges: { board: '.br-board', below: 40 },
  'mini-golf': { board: '.mg-field', max: 560, below: 40 },
  archery: { board: '.ar-field', max: 640, below: 40 },
  'air-hockey': { board: '.ah-field', max: 560 },
  'neon-type': { board: '.nt-field', max: 620 },
  'penalty-shootout': { board: '.ps-field', below: 40 },
  'kite-fight': { board: '.kf-field' },
}

const EDGE = 16
const MIN = 200
const WIDE = 700

/** The scale that makes a w x h board fill the room without leaving it. */
export const fitScale = (w: number, h: number, roomW: number, roomH: number, max = Infinity): number =>
  w > 0 && h > 0 ? Math.max(MIN / w, Math.min(roomW / w, roomH / h, max / w)) : 1

const px = (v: string) => parseFloat(v) || 0

function clear(shell: HTMLElement) {
  shell.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => {
    for (const p of (el.dataset.fit ?? '').split(' ')) el.style.removeProperty(p)
    delete el.dataset.fit
  })
}

function set(el: HTMLElement, name: string, value: string) {
  el.style.setProperty(name, value, 'important')
  const had = (el.dataset.fit ?? '').split(' ').filter(Boolean)
  if (!had.includes(name)) el.dataset.fit = [...had, name].join(' ')
}

export function fitBoard(shell: HTMLElement, fit: Fit): void {
  const board = shell.querySelector<HTMLElement>(fit.board)
  if (!board) return
  clear(shell)
  if (innerWidth < WIDE || document.documentElement.classList.contains('screen-locked')) return
  const first = board.getBoundingClientRect()
  if (!first.width) return
  const ratio = first.height / first.width
  const shellStyle = getComputedStyle(shell)
  const roomW = shell.clientWidth - px(shellStyle.paddingLeft) - px(shellStyle.paddingRight)

  // The game's own root carries the length its CSS uses.
  let root: HTMLElement = board
  while (root.parentElement && root.parentElement !== shell) root = root.parentElement
  let value = fit.prop ? 40 : first.width
  if (fit.prop) set(root, fit.prop, `${value}px`)

  // Things around the board can wrap differently as it grows, so measure again after each step.
  for (let pass = 0; pass < 5; pass++) {
    const b = board.getBoundingClientRect()
    // Controls under the board must stay on screen too.
    let under = fit.below ?? 0
    shell.querySelectorAll(fit.controls ?? 'button, select, input').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.height && r.top >= b.bottom - 1) under = Math.max(under, r.bottom - b.bottom)
    })
    const top = b.top + scrollY
    const k = fitScale(b.width, b.height, roomW, innerHeight - EDGE - top - under, fit.max)
    if (Math.abs(k - 1) < 0.004) break
    value = Math.floor(value * k * 100) / 100
    if (fit.prop) set(root, fit.prop, `${value}px`)
    else {
      // Widen whatever holds the board just enough, so the toolbar above lines up with it.
      let need = value
      for (let el = board.parentElement; el && el !== shell; el = el.parentElement) {
        const s = getComputedStyle(el)
        need += px(s.paddingLeft) + px(s.paddingRight) + px(s.borderLeftWidth) + px(s.borderRightWidth)
        if (px(s.maxWidth) && px(s.maxWidth) < need) set(el, 'max-width', `${Math.ceil(need)}px`)
      }
      set(board, 'max-width', 'none')
      set(board, 'max-height', 'none')
      set(board, 'width', `${value}px`)
      if (fit.box) set(board, 'height', `${value * ratio}px`)
    }
  }
}

/** Keeps the game in `shell` fitted as the window changes and as a new board appears. Returns a cleanup function. */
export function attachFit(shell: HTMLElement, id: GameId): () => void {
  const fit = FITS[id]
  if (!fit) return () => {}
  let fitted: Element | null = null
  const run = () => {
    fitted = shell.querySelector(fit.board)
    fitBoard(shell, fit)
  }
  // Only when the board itself is new (first load, new level, setup screen closed): never in the middle of play.
  const observer = new MutationObserver(() => {
    if (shell.querySelector(fit.board) !== fitted) run()
  })
  observer.observe(shell, { childList: true, subtree: true })
  const locks = new MutationObserver(run)
  locks.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  addEventListener('resize', run)
  let alive = true
  void document.fonts?.ready.then(() => alive && run())
  run()
  return () => {
    alive = false
    observer.disconnect()
    locks.disconnect()
    removeEventListener('resize', run)
    clear(shell)
  }
}
