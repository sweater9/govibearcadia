/**
 * Cosmetic game effects (no files, no network). `attachGameEffects` watches a game's container like `attachGameSound`
 * does, so games need no effect code of their own. Every game gets a "+N" pop when the score rises, a shake and a red
 * edge when a life is lost, confetti on a win panel and a shake on a loss. effectRules.ts adds each game's own moments,
 * and fx.ts draws them (a game can also call fx.ts itself when its page does not show what happened).
 * Nothing here touches game state or rules. Skipped entirely when the player prefers reduced motion.
 */
import type { GameId } from '../types'
import { EFFECTS, type GameFx, type Rule } from './effectRules'
import { FITS } from './fit'
import { burst, centreOf, flash, openStage, recentHit, reducedMotion, ring, scorePop, shake, trailDot, type Point } from './fx'
import { createRandom, type Random } from './rng'

export interface ConfettiPiece {
  x: number
  y: number
  rotate: number
  delay: number
  hue: number
}

/** Confetti landing positions as offsets in pixels from the burst origin; deterministic for a given seed. */
export function confettiPieces(count: number, random: Random): ConfettiPiece[] {
  return Array.from({ length: count }, () => {
    const angle = random() * Math.PI * 2
    const dist = 80 + random() * 160
    return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist * 0.7 + 120, rotate: Math.round(random() * 720 - 360), delay: Math.round(random() * 120), hue: Math.round(random() * 360) }
  })
}

/** The rise between two score readings, or 0 when either is not a plain number or it did not go up. */
export function scoreGain(previous: string | null, next: string | null): number {
  if (previous === null || next === null) return 0
  if (!/^-?\d+$/.test(previous.trim()) || !/^-?\d+$/.test(next.trim())) return 0
  return Math.max(0, Number(next) - Number(previous))
}

let counter = 0

function spawn(root: HTMLElement, el: HTMLElement, ms: number) {
  root.appendChild(el)
  setTimeout(() => el.remove(), ms)
}

function confetti(root: HTMLElement) {
  const box = document.createElement('div')
  box.className = 'fx-confetti'
  box.setAttribute('aria-hidden', 'true')
  for (const p of confettiPieces(36, createRandom(`fx-${counter++}`))) {
    const bit = document.createElement('i')
    bit.style.cssText = `--x:${p.x.toFixed(0)}px;--y:${p.y.toFixed(0)}px;--r:${p.rotate}deg;animation-delay:${p.delay}ms;background:hsl(${p.hue} 85% 60%)`
    box.appendChild(bit)
  }
  spawn(root, box, 1600)
}

/** Lives shown as hearts or as a number; null when the text is neither. */
export function livesIn(text: string | null | undefined): number | null {
  if (!text) return null
  const t = text.trim()
  if (/^[♥♡]+$/.test(t)) return t.split('♥').length - 1
  if (t === '–') return 0
  return /^\d+$/.test(t) ? Number(t) : null
}

const labelled = (root: HTMLElement, name: RegExp): Element | null => {
  for (const small of Array.from(root.querySelectorAll('.game-toolbar small'))) if (name.test(small.textContent?.trim() ?? '')) return small.parentElement?.querySelector('strong') ?? null
  // The other header style: <span>Score <b>12</b></span>.
  for (const b of Array.from(root.querySelectorAll('[class$="-stats"] > span > b'))) if (name.test(b.previousSibling?.textContent?.trim() ?? '')) return b
  return null
}

const percent = (v: string) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v) === 0 ? 0 : NaN)

/** Middle of a board piece from its own inline position or SVG centre, so it also works once it is off the page. */
export function pieceCentre(piece: Element, parent: Element): Point | null {
  const round = piece.matches('circle') ? piece : piece.querySelector('circle')
  const svg = parent.closest('svg')
  if (round && svg) {
    const view = (svg.getAttribute('viewBox') ?? '').split(/\s+/).map(Number)
    const r = svg.getBoundingClientRect()
    if (view.length !== 4 || !view[2] || !view[3]) return null
    return { x: r.left + ((Number(round.getAttribute('cx')) - view[0]) / view[2]) * r.width, y: r.top + ((Number(round.getAttribute('cy')) - view[1]) / view[3]) * r.height }
  }
  const st = (piece as HTMLElement).style
  const [l, t] = [percent(st.left), percent(st.top)]
  if (Number.isNaN(l) || Number.isNaN(t)) return null
  const r = parent.getBoundingClientRect()
  const [w, h] = [percent(st.width) || 0, percent(st.height) || 0]
  // Some games move a piece with translate(), in shares of its own size.
  const [, tx, ty] = /translate\((-?[\d.]+)%,\s*(-?[\d.]+)%\)/.exec(st.transform) ?? [null, '0', '0']
  return { x: r.left + (l + w * (0.5 + Number(tx) / 100)) * r.width, y: r.top + (t + h * (0.5 + Number(ty) / 100)) * r.height }
}

/** More than this at once is a new board being dealt, not something the player did. */
const CROWD = 14

function show(root: HTMLElement, board: Element | null, rule: Rule, el: Element, where: Point | null) {
  const others = rule.at ? root.querySelectorAll(rule.at) : null
  const target = others ? others[others.length - 1] : el
  const p = rule.at ? (target ? centreOf(target) : null) : where
  if (rule.shake) shake(board, rule.shake)
  if (rule.flash) flash(target ?? el)
  if (!p) return
  const colour = (typeof rule.colour === 'function' ? rule.colour(el) : rule.colour) ?? '#6fd3ff'
  if (rule.count !== 0) burst(p.x, p.y, colour, rule.count, rule.speed)
  if (rule.ring) ring(p.x, p.y, colour, rule.ring)
}

/** Draws the ball's trail, and answers when it turns back at a paddle. */
function followBall(root: HTMLElement, t: NonNullable<GameFx['trail']>): () => void {
  let raf = 0
  let last: Point | null = null
  let down = 0
  const frame = () => {
    raf = requestAnimationFrame(frame)
    const ball = root.querySelector(t.ball)
    const field = root.querySelector(t.field)
    const p = ball && field ? pieceCentre(ball, field) : null
    if (!p || !field) { last = null; return }
    const moved = last ? Math.hypot(p.x - last.x, p.y - last.y) : 0
    // A jump across the field is a new serve, not a shot.
    if (last && moved > 0.5 && moved < 120) {
      const steps = Math.min(4, Math.ceil(moved / 7))
      for (let i = 1; i <= steps; i++) trailDot(last.x + ((p.x - last.x) * i) / steps, last.y + ((p.y - last.y) * i) / steps, 7, t.colour)
      const dir = Math.sign(p.y - last.y)
      if (t.paddles && dir && down && dir !== down) {
        for (const paddle of Array.from(root.querySelectorAll(t.paddles))) {
          const r = paddle.getBoundingClientRect()
          if (Math.abs(r.top + r.height / 2 - p.y) > 26 || p.x < r.left - 14 || p.x > r.right + 14) continue
          flash(paddle)
          burst(p.x, p.y, t.colour, 6, 0.7)
        }
      }
      if (dir) down = dir
    } else if (moved >= 120) down = 0
    last = p
  }
  raf = requestAnimationFrame(frame)
  return () => cancelAnimationFrame(raf)
}

/** Returns a cleanup function. */
export function attachGameEffects(root: HTMLElement, id?: GameId): () => void {
  if (reducedMotion()) return () => {}
  const fx: GameFx = (id && EFFECTS[id]) || {}
  const rules = fx.rules ?? []
  const closeStage = openStage(root)
  const stopBall = fx.trail ? followBall(root, fx.trail) : null
  const board = () => (id && FITS[id] ? root.querySelector(FITS[id]!.board) : null) ?? root.firstElementChild

  let announced = false
  let lastScore = labelled(root, /^score$/i)?.textContent ?? null
  let lastLives = livesIn(labelled(root, /^lives$/i)?.textContent)
  let lastPair: string | null = null
  // What each rule saw last time. The first look only takes stock, so a dealt or resumed board stays quiet.
  const seen = new Map<Rule, Set<Element>>()
  const spots = new Map<Rule, { key: string; p: Point }>()
  const counts = new Map<Rule, number>()

  const observer = new MutationObserver((mutations) => {
    const scoreEl = labelled(root, /^score$/i)
    const score = scoreEl?.textContent ?? null
    const gain = scoreGain(lastScore, score)
    lastScore = score
    const lives = livesIn(labelled(root, /^lives$/i)?.textContent)
    const hurt = lives !== null && lastLives !== null && lives < lastLives
    lastLives = lives

    for (const rule of rules) {
      const fire = (el: Element, p: Point | null) => { if (!rule.scored || gain > 0) show(root, board(), rule, el, p) }
      if (rule.on) {
        const now = new Set(Array.from(root.querySelectorAll(rule.on)))
        const before = seen.get(rule)
        seen.set(rule, now)
        const fresh = before ? Array.from(now).filter((el) => !before.has(el)) : []
        if (fresh.length <= CROWD) fresh.forEach((el) => fire(el, centreOf(el)))
      } else if (rule.gone) {
        const left: [Element, Element][] = []
        for (const m of mutations) m.removedNodes.forEach((n) => { if (n instanceof Element && n.matches(rule.gone!)) left.push([n, m.target as Element]) })
        if (!hurt && left.length <= CROWD) for (const [el, parent] of left) if (parent.isConnected) fire(el, pieceCentre(el, parent))
      } else if (rule.moved) {
        const el = root.querySelector<HTMLElement>(rule.moved)
        const was = spots.get(rule)
        if (!el) { if (was && gain > 0) fire(root, was.p); spots.delete(rule); continue }
        const key = `${el.style.left}|${el.style.top}|${el.dataset.x ?? ''}|${el.dataset.y ?? ''}`
        if (was?.key === key) continue
        if (was) fire(el, was.p)
        spots.set(rule, { key, p: centreOf(el) })
      } else if (rule.up) {
        const el = root.querySelector(rule.up[0])
        const n = Number(el?.getAttribute(rule.up[1]) ?? NaN)
        const was = counts.get(rule)
        if (el && was !== undefined && n > was) fire(el, centreOf(el))
        counts.set(rule, n)
      }
    }

    if (hurt && !fx.own) {
      shake(board(), 6)
      root.classList.remove('fx-hurt')
      void root.offsetWidth
      root.classList.add('fx-hurt')
    }

    if (gain > 0 && scoreEl && !fx.own) {
      const hit = recentHit()
      // Beside what earned it when we know, or else just after the number, never on top of its label.
      if (hit) scorePop(hit.x, hit.y - 26, `+${gain}`)
      else if (scoreEl.matches('strong')) {
        const r = scoreEl.getBoundingClientRect()
        scorePop(r.right + 22, r.top, `+${gain}`)
      }
    }
    // A match score such as "2 : 1" is worth a big one in the middle of the field.
    const pair = root.querySelector('.pong-bar strong')?.textContent?.trim() ?? null
    if (pair !== lastPair && lastPair !== null && pair && !/^0\s*:\s*0$/.test(pair)) {
      const b = board()
      if (b) { const c = centreOf(b); scorePop(c.x, c.y, pair, true) }
    }
    lastPair = pair

    const panel = root.querySelector('.game-over, .win-message:not(.gf-dead)')
    if (!panel) announced = false
    else if (!announced) {
      announced = true
      // Minesweeper uses the same panel for a loss.
      if (panel.matches('.win-message')) { if (!root.querySelector('.mine-cell.boom')) confetti(root) }
      // A win brings its own confetti a moment later; only a loss shakes.
      else setTimeout(() => { if (!root.querySelector('.celebrate')) shake(root, 6) }, 60)
    }
  })
  observer.observe(root, { childList: true, subtree: true, characterData: true, ...(fx.attrs?.length ? { attributes: true, attributeFilter: fx.attrs } : {}) })
  return () => {
    observer.disconnect()
    stopBall?.()
    closeStage()
    root.classList.remove('fx-hurt')
  }
}
