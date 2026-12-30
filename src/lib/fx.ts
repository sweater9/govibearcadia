/**
 * The effects kit: small, short-lived visuals any game can call. Positions are viewport pixels (what
 * getBoundingClientRect gives). Everything draws on one overlay above the game, takes no input, never touches
 * game state, and does nothing when the player prefers reduced motion or no game is on screen.
 */
import { createRandom } from './rng'

export type Point = { x: number; y: number }
type Spark = Point & { vx: number; vy: number; age: number; life: number; r: number; colour: string }
type Ring = Point & { age: number; r: number; colour: string }
type Dot = Point & { age: number; r: number; colour: string }

export const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

const MAX_SPARKS = 240
const RING_S = 0.38
const TRAIL_S = 0.22
// Decoration has its own random stream, so it can never shift what a seeded game deals.
const random = createRandom('fx')

type Stage = { root: HTMLElement; canvas: HTMLCanvasElement | null; sparks: Spark[]; rings: Ring[]; dots: Dot[]; raf: number; last: number; hit: (Point & { at: number }) | null }
let stage: Stage | null = null

/** Points the kit at a game's container. Returns a cleanup function. */
export function openStage(root: HTMLElement): () => void {
  const mine: Stage = { root, canvas: null, sparks: [], rings: [], dots: [], raf: 0, last: -1, hit: null }
  stage = mine
  return () => {
    cancelAnimationFrame(mine.raf)
    mine.canvas?.remove()
    if (stage === mine) stage = null
  }
}

const ready = () => (stage && !reducedMotion() ? stage : null)

/** Where the latest effect happened, if that was just now: a score pop belongs there. */
export function recentHit(now = performance.now()): Point | null {
  return stage?.hit && now - stage.hit.at < 120 ? stage.hit : null
}

function run(s: Stage) {
  if (s.raf || /jsdom/i.test(navigator.userAgent)) return
  if (!s.canvas) {
    s.canvas = document.createElement('canvas')
    s.canvas.className = 'fx-stage'
    s.canvas.setAttribute('aria-hidden', 'true')
    s.root.appendChild(s.canvas)
  }
  const canvas = s.canvas
  const c = canvas.getContext('2d')
  if (!c) return
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const w = Math.round(canvas.clientWidth * dpr)
  const h = Math.round(canvas.clientHeight * dpr)
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  s.last = -1
  const frame = (t: number) => {
    const dt = s.last < 0 ? 0.016 : Math.min(0.05, (t - s.last) / 1000)
    s.last = t
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.globalCompositeOperation = 'lighter'
    const disc = (x: number, y: number, r: number) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2) }

    s.dots = s.dots.filter((d) => (d.age += dt) < TRAIL_S)
    for (const d of s.dots) {
      const k = 1 - d.age / TRAIL_S
      c.globalAlpha = k * 0.3
      c.fillStyle = d.colour
      disc(d.x, d.y, d.r * (0.4 + 0.6 * k)); c.fill()
    }
    s.rings = s.rings.filter((r) => (r.age += dt) < RING_S)
    for (const r of s.rings) {
      const k = r.age / RING_S
      c.globalAlpha = (1 - k) * 0.8
      c.strokeStyle = r.colour
      c.lineWidth = 1 + 3 * (1 - k)
      disc(r.x, r.y, r.r * (0.35 + 0.65 * (1 - (1 - k) ** 3))); c.stroke()
    }
    s.sparks = s.sparks.filter((p) => (p.age += dt) < p.life)
    const drag = Math.pow(0.06, dt)
    for (const p of s.sparks) {
      p.vx *= drag
      p.vy = p.vy * drag + 160 * dt
      p.x += p.vx * dt
      p.y += p.vy * dt
      const k = 1 - p.age / p.life
      c.fillStyle = p.colour
      c.globalAlpha = k * 0.25
      disc(p.x, p.y, p.r * 2.6); c.fill()
      c.globalAlpha = Math.min(1, k * 1.6)
      disc(p.x, p.y, p.r * (0.5 + 0.5 * k)); c.fill()
    }
    s.raf = s.sparks.length || s.rings.length || s.dots.length ? requestAnimationFrame(frame) : 0
  }
  s.raf = requestAnimationFrame(frame)
}

const local = (s: Stage, x: number, y: number): Point => {
  const r = s.root.getBoundingClientRect()
  return { x: x - r.left - s.root.clientLeft, y: y - r.top - s.root.clientTop }
}

/** Sparks flying out of a point. */
export function burst(x: number, y: number, colour: string, count = 14, speed = 1): void {
  const s = ready()
  if (!s) return
  s.hit = { x, y, at: performance.now() }
  const p = local(s, x, y)
  for (let i = 0; i < count && s.sparks.length < MAX_SPARKS; i++) {
    const a = random() * Math.PI * 2
    const v = (60 + random() * 260) * speed
    s.sparks.push({ ...p, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, age: 0, life: 0.35 + random() * 0.4, r: 1.4 + random() * 2.2, colour })
  }
  run(s)
}

/** One ring spreading out from a point. */
export function ring(x: number, y: number, colour: string, radius = 36): void {
  const s = ready()
  if (!s) return
  s.hit = { x, y, at: performance.now() }
  s.rings.push({ ...local(s, x, y), age: 0, r: radius, colour })
  run(s)
}

/** One fading step of a trail behind something that moves. */
export function trailDot(x: number, y: number, radius: number, colour: string): void {
  const s = ready()
  if (!s) return
  s.dots.push({ ...local(s, x, y), age: 0, r: radius, colour })
  run(s)
}

/** A number or word that floats up and fades. */
export function scorePop(x: number, y: number, text: string, big = false): void {
  const s = ready()
  if (!s) return
  const p = local(s, x, y)
  const el = document.createElement('span')
  el.className = big ? 'fx-pop fx-big' : 'fx-pop'
  el.setAttribute('aria-hidden', 'true')
  el.textContent = text
  el.style.left = `${p.x}px`
  el.style.top = `${p.y}px`
  s.root.appendChild(el)
  setTimeout(() => el.remove(), 900)
}

/** Brightens something for a moment. */
export function flash(el: Element | null): void {
  if (!el || !ready()) return
  el.animate?.([{ filter: 'brightness(1.9)' }, { filter: 'brightness(1)' }], { duration: 260, easing: 'ease-out' })
}

/** A short shake; strength is roughly how many pixels it moves. */
export function shake(el: Element | null, strength = 5): void {
  if (!el || !ready()) return
  const at = (x: number, y: number) => ({ translate: `${x * strength}px ${y * strength}px` })
  el.animate?.([at(0, 0), at(-1, 0.4), at(0.9, -0.5), at(-0.6, 0.3), at(0.3, -0.1), at(0, 0)], { duration: 340, easing: 'ease-out' })
}

/** Slides something in from where it used to be, optionally lifting over an arc on the way. */
export function slideFrom(el: Element | null, from: Point, duration = 120, lift = 0): void {
  if (!el || !ready()) return
  const r = el.getBoundingClientRect()
  const dx = from.x - (r.left + r.width / 2)
  const dy = from.y - (r.top + r.height / 2)
  if (!r.width || (!dx && !dy)) return
  const path = lift ? [{ translate: `${dx}px ${dy}px` }, { translate: `${dx / 2}px ${Math.min(dy, 0) - lift}px` }, { translate: '0px 0px' }] : [{ translate: `${dx}px ${dy}px` }, { translate: '0px 0px' }]
  el.animate?.(path, { duration, easing: lift ? 'ease-in-out' : 'cubic-bezier(.2,.7,.3,1)' })
}

export const centreOf = (el: Element): Point => {
  const r = el.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}
