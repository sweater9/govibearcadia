import type { GameId } from '../types'

/** What a moment looks like. The colour defaults to the element's own background. */
export type Look = { colour?: string | ((el: Element) => string | undefined); count?: number; speed?: number; ring?: number; shake?: number; flash?: boolean }
export type Rule = Look & {
  /** Fires for an element that starts matching. */
  on?: string
  /** Fires for an element that is taken off the board. */
  gone?: string
  /** Fires where an element was, when its data-x/data-y or inline position changes. */
  moved?: string
  /** Fires when a number in an attribute goes up: [selector, attribute]. */
  up?: [string, string]
  /** Draw it at this element instead (the last one that matches). */
  at?: string
  /** Only when the score went up at the same moment. */
  scored?: boolean
}
export type GameFx = {
  rules?: Rule[]
  /** Attributes the rules depend on, besides elements coming and going. */
  attrs?: string[]
  /** A ball that leaves a trail, and the paddles it bounces off. */
  trail?: { ball: string; field: string; colour: string; paddles?: string }
  /** This game draws its own hits and score pops. */
  own?: boolean
}

const BRICKS = ['#ef4b6c', '#ff8f3f', '#ffcc3d', '#3fd08a', '#4fa8ff']
const hue = (el: Element) => `hsl(${(el as HTMLElement).style.getPropertyValue('--hue') || 200} 80% 65%)`

export const EFFECTS: Partial<Record<GameId, GameFx>> = {
  'space-defender': { own: true },
  'comet-caravan': {
    rules: [
      { on: '.cmc-pop[data-kind="hit"]', at: '.cmc-ship', colour: '#ff7a45', count: 14, ring: 24, shake: 5 },
      { on: '.cmc-pop[data-kind="grab"]', colour: '#7ee8ff', count: 8, ring: 16 },
      { on: '.cmc-over [data-result="paid"]', colour: '#ffd23f', count: 40, ring: 90 },
    ],
  },
  'neon-snake': {
    attrs: ['data-x', 'data-y', 'data-status'],
    rules: [
      { moved: '.snake-food', scored: true, colour: '#ff6f91', ring: 26 },
      { on: '.snake-board[data-status="over"]', at: '.snake-seg.head', colour: '#ffb454', count: 26, flash: true },
    ],
  },
  'brick-breaker': {
    rules: [{ gone: '.brk-brick', colour: (el) => BRICKS[Number((el as HTMLElement).dataset.r)], count: 12 }],
    trail: { ball: '.brk-ball', field: '.brk-field', colour: '#9be7ff', paddles: '.brk-paddle' },
  },
  'neon-pong': { trail: { ball: '.pong-ball', field: '.pong-field', colour: '#ffd166', paddles: '.pong-paddle' } },
  'pulse-tap': { attrs: ['style'], rules: [{ moved: '.pulse-field > .target', scored: true, colour: '#ff6f91', count: 16, ring: 44 }] },
  'traffic-dodger': { attrs: ['data-status'], rules: [{ on: '.tr-field[data-status="crashed"]', at: '.tr-me', colour: '#ffb454', count: 34, ring: 60, shake: 7 }] },
  'stack-tower': {
    attrs: ['data-status'],
    rules: [
      { on: '.stk-block:not(.stk-cur)', colour: hue, count: 5, speed: 0.6 },
      { on: '.stk-flash', at: '.stk-block:not(.stk-cur)', colour: '#ffd23f', count: 22, ring: 70 },
      { on: '.stk-field[data-status="over"]', shake: 6, count: 0 },
    ],
  },
  'lane-hopper': { attrs: ['data-status'], rules: [{ on: '.hp-field[data-status="dead"]', at: '.hp-me', colour: '#ffdf3f', count: 26, ring: 46, shake: 6 }] },
  'mole-mash': { attrs: ['data-kind'], rules: [{ on: '.mm-hole[data-kind="empty"]', scored: true, colour: '#ffd23f', count: 14, ring: 40 }] },
  pinball: {
    attrs: ['data-flash', 'data-lit'],
    rules: [
      { on: '.pb-bumper[data-flash="true"]', colour: '#ff6f91', count: 10, ring: 40, flash: true },
      { on: '.pb-target[data-lit="true"]', colour: '#ffd23f', count: 10, ring: 26 },
    ],
    trail: { ball: '.pb-ball', field: '.pb-table svg', colour: '#cfe6ff' },
  },
  'rhythm-master': {
    rules: [
      { on: '.rm-judge[data-j="perfect"]', at: '.rm-lane[data-down] .rh-pad', colour: '#ffd23f', count: 12, ring: 38 },
      { on: '.rm-judge[data-j="good"]', at: '.rm-lane[data-down] .rh-pad', colour: '#6fd3ff', count: 5 },
    ],
  },
  'memory-grid': { attrs: ['class'], rules: [{ on: '.memory-grid .matched', colour: '#7ff0c4', count: 10, ring: 50 }] },
  'connect-four': { attrs: ['data-win'], rules: [{ on: '.c4-cell[data-win]', colour: '#ffd23f', count: 9, ring: 40 }] },
  'tic-tac-toe': { attrs: ['data-win'], rules: [{ on: '.ttt-cell[data-win]', colour: '#ffd23f', count: 9, ring: 50 }] },
  minesweeper: { attrs: ['class'], rules: [{ on: '.mine-cell.boom', colour: '#ff7a45', count: 36, ring: 70, shake: 7 }] },
  'gravity-flip': { attrs: ['class'], rules: [{ on: '.gf-player.dead', colour: '#ff6b6b', count: 24, ring: 40, shake: 5 }] },
  'tower-defense': { rules: [{ gone: '.td-enemy', colour: '#ffb454', count: 9 }] },
  'pixel-run': { attrs: ['data-coins'], rules: [{ up: ['.pr-field', 'data-coins'], at: '.pr-hero', colour: '#ffd23f', count: 9, ring: 22 }] },
  battleship: {
    attrs: ['data-state'],
    rules: [
      { on: '.bs-cell[data-state="hit"]', colour: '#ff7a45', count: 16, ring: 26 },
      { on: '.bs-cell[data-state="miss"]', colour: '#8fd3ff', count: 7, speed: 0.6 },
      { on: '.bs-cell[data-state="sunk"]', colour: '#ff5a5a', count: 12, ring: 30, shake: 4 },
    ],
  },
  'dots-and-boxes': { rules: [{ on: '.db-box', colour: (el) => (el.getAttribute('data-owner') === '2' ? '#ffb703' : '#4cc9f0'), count: 10, ring: 34 }] },
  reversi: { rules: [{ on: '.rv-flip', colour: '#ffe08a', count: 4, speed: 0.6 }] },
  'switch-off': { attrs: ['data-done'], rules: [{ on: '.so-board[data-done]', colour: '#ffb02e', count: 40, ring: 90 }] },
  'neon-type': { rules: [{ on: '.nt-zap circle', colour: '#7ff7ff', count: 12 }, { on: '.nt-boom', colour: '#ff4f6e', count: 18, shake: 5 }] },
  'air-hockey': { rules: [{ on: '.ah-goalmsg', colour: (el) => (el.getAttribute('data-who') === '2' ? '#ff4f9e' : '#3fe0ff'), count: 30, ring: 80, shake: 5 }] },
  archery: { attrs: ['data-last'], rules: [{ on: '.ar-hit[data-last]', colour: '#ffd23f', count: 10, ring: 22 }] },
  'mini-golf': { rules: [{ on: '.mg-result', at: '.mg-cup', colour: '#ffd23f', count: 24, ring: 40 }] },
  'kite-fight': { rules: [{ on: '.kf-call[data-result="cut"]', colour: '#ffd23f', count: 30, ring: 70 }, { on: '.kf-call[data-result="lost"]', count: 0, shake: 6 }] },
  tambola: { attrs: ['data-owner'], rules: [{ on: '.tb-claim[data-owner="you"]', colour: '#ffd23f', count: 20, ring: 50 }] },
  'slide-puzzle': { attrs: ['data-home'], rules: [{ on: '.sl-tile[data-home]', colour: '#56e0b0', count: 6, speed: 0.6 }, { on: '.sl-board .kit-panel', at: '.sl-board', colour: '#ffd23f', count: 40, ring: 90 }] },
  bridges: { attrs: ['data-state'], rules: [{ on: '.br-island[data-state="full"]', colour: '#6fe0a8', count: 8, ring: 18 }, { on: '.br-board .kit-panel', at: '.br-board', colour: '#ffd23f', count: 40, ring: 90 }] },
  'penalty-shootout': { attrs: ['data-good'], rules: [{ on: '.ps-field[data-good="yes"]', at: '.ps-ball', colour: '#ffd23f', count: 26, ring: 46 }, { on: '.ps-field[data-good="no"]', count: 0, shake: 4 }] },
  'daily-trivia': { attrs: ['data-right'], rules: [{ on: '.tq-opt[data-right]', colour: '#3fd08a', count: 10, ring: 40 }] },
}
