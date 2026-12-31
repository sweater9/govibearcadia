/**
 * Kite Fight (patang): steer your kite so your string crosses the rival's and saws through it. A kite spins slowly
 * while its line is slack and darts the way its nose points while you pull. Strings rub where they cross; the kite
 * that is pulling cuts faster. Pure rules: the sky is 120 wide and 90 tall, y grows downward, time in ms.
 */
import { createRandom, type Random } from '../../lib/rng'

export const SKY_W = 120
export const SKY_H = 90
export const GROUND = 84
export const RIVALS = 5
export const LIVES = 3
const PULL_SPEED = 0.042
const SPIN = 0.0021
const SINK = 0.006
const WIND = 0.004
const MAX_LINE = 105
const SAW = 0.00055

export type Vec = { x: number; y: number }
export type Kite = { x: number; y: number; heading: number; spin: 1 | -1; pulling: boolean; speed: number; health: number; cut: boolean; anchor: Vec; fall: Vec }
export type KState = {
  status: 'ready' | 'playing' | 'between' | 'over'
  you: Kite
  rival: Kite
  bout: number
  cuts: number
  lives: number
  crossing: boolean
  t: number
  wait: number
  result: 'cut' | 'lost' | null
  random: Random
}

const kite = (anchor: Vec, x: number, y: number, heading: number, spin: 1 | -1): Kite => ({ x, y, heading, spin, pulling: false, speed: 0, health: 1, cut: false, anchor, fall: { x: 0, y: 0 } })

function freshBout(s: Omit<KState, 'you' | 'rival'> & Partial<KState>): KState {
  const r = s.random
  return {
    ...(s as KState),
    you: kite({ x: 12, y: 92 }, 34, 38 + r() * 8, -Math.PI / 2, 1),
    rival: kite({ x: 108, y: 92 }, 86, 34 + r() * 10, -Math.PI / 2, -1),
    crossing: false,
    wait: 0,
    result: null,
  }
}

export function newGame(seed: string): KState {
  return freshBout({ status: 'ready', bout: 0, cuts: 0, lives: LIVES, crossing: false, t: 0, wait: 0, result: null, random: createRandom(`kite:${seed}`) })
}

export const start = (s: KState): KState => (s.status === 'ready' ? { ...s, status: 'playing' } : s)

/** How sharp the rival flies, from the first bout to the last. */
export const rivalSkill = (bout: number) => 0.35 + bout * 0.14

function fly(k: Kite, dt: number, steer: number): Kite {
  if (k.cut) {
    // A cut kite drifts away on the wind and sinks.
    return { ...k, x: k.x + (WIND * 3 + k.fall.x) * dt, y: k.y + (0.01 + k.fall.y) * dt, heading: k.heading + SPIN * 2 * dt, pulling: false, speed: 0 }
  }
  let heading = k.heading
  let x = k.x
  let y = k.y
  let speed = 0
  if (k.pulling) {
    heading += steer * SPIN * 0.6 * dt
    x += Math.cos(heading) * PULL_SPEED * dt
    y += Math.sin(heading) * PULL_SPEED * dt
    speed = PULL_SPEED
  } else {
    heading += (k.spin + steer * 1.4) * SPIN * dt
    x += WIND * dt
    y += SINK * dt
    // A slack line pays out, so the kite eases away from its flyer.
    const dx = x - k.anchor.x
    const dy = y - k.anchor.y
    const d = Math.hypot(dx, dy) || 1
    x += (dx / d) * 0.004 * dt
    y += (dy / d) * 0.004 * dt
  }
  const dx = x - k.anchor.x
  const dy = y - k.anchor.y
  const d = Math.hypot(dx, dy)
  if (d > MAX_LINE) {
    x = k.anchor.x + (dx / d) * MAX_LINE
    y = k.anchor.y + (dy / d) * MAX_LINE
  }
  x = Math.max(3, Math.min(SKY_W - 3, x))
  y = Math.max(3, y)
  return { ...k, x, y, heading: ((heading % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), speed }
}

/** Where two strings cross, if they do. */
export function crossing(a: Kite, b: Kite): Vec | null {
  const [p, q, r, s] = [a.anchor, { x: a.x, y: a.y }, b.anchor, { x: b.x, y: b.y }]
  const d = (q.x - p.x) * (s.y - r.y) - (q.y - p.y) * (s.x - r.x)
  if (!d) return null
  const t = ((r.x - p.x) * (s.y - r.y) - (r.y - p.y) * (s.x - r.x)) / d
  const u = ((r.x - p.x) * (q.y - p.y) - (r.y - p.y) * (q.x - p.x)) / d
  return t > 0.05 && t < 0.98 && u > 0.05 && u < 0.98 ? { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t } : null
}

/** The rival pulls when its nose points toward a spot just above your string, or up when it is flying too low. */
export function rivalPulls(s: KState): boolean {
  const k = s.rival
  const skill = rivalSkill(s.bout)
  const low = k.y > GROUND - 22
  const goal = low ? { x: k.x, y: k.y - 30 } : { x: (s.you.x + s.you.anchor.x) / 2 + (s.you.x - s.you.anchor.x) * 0.15, y: (s.you.y + s.you.anchor.y) / 2 - 12 }
  const want = Math.atan2(goal.y - k.y, goal.x - k.x)
  let diff = Math.abs(want - k.heading) % (Math.PI * 2)
  if (diff > Math.PI) diff = Math.PI * 2 - diff
  // Once its string is across yours, a good flyer keeps pulling to saw through.
  if (s.crossing && skill > 0.5 && k.heading > Math.PI) return s.random() < skill
  return diff < 0.25 + skill * 0.2 && s.random() < 0.4 + skill
}

/** One step. `pull` is whether you are pulling, `steer` -1, 0 or 1 from the arrow keys. */
export function step(s: KState, dt: number, pull: boolean, steer = 0): KState {
  if (s.status === 'ready' || s.status === 'over') return s
  if (s.status === 'between') {
    const wait = s.wait - dt
    const you = fly(s.you, dt, 0)
    const rival = fly(s.rival, dt, 0)
    if (wait > 0) return { ...s, wait, you, rival, t: s.t + dt }
    if (s.lives <= 0 || s.bout >= RIVALS) return { ...s, status: 'over', you, rival }
    return { ...freshBout({ ...s }), status: 'playing' }
  }
  let you = fly({ ...s.you, pulling: pull }, dt, steer)
  let rival = fly({ ...s.rival, pulling: rivalPulls(s) }, dt, 0)
  const cross = crossing(you, rival)
  if (cross) {
    // Each string wears down by the other kite's pull; a pulling kite also cuts a little faster itself.
    const skill = rivalSkill(s.bout)
    const toRival = SAW * dt * (0.25 + (you.pulling ? 1 : 0) * 1.2)
    const toYou = SAW * dt * (0.25 + (rival.pulling ? 1 : 0) * (0.7 + skill * 0.6))
    rival = { ...rival, health: rival.health - toRival }
    you = { ...you, health: you.health - toYou }
  }
  let result: KState['result'] = null
  if (rival.health <= 0 || rival.y > GROUND) {
    rival = { ...rival, cut: true, health: Math.max(0, rival.health), fall: { x: 0.01, y: -0.004 } }
    result = 'cut'
  } else if (you.health <= 0 || you.y > GROUND) {
    you = { ...you, cut: true, health: Math.max(0, you.health), fall: { x: 0.012, y: -0.004 } }
    result = 'lost'
  }
  if (result) {
    const cuts = s.cuts + (result === 'cut' ? 1 : 0)
    const lives = s.lives - (result === 'lost' ? 1 : 0)
    return { ...s, you, rival, crossing: false, status: 'between', wait: 1600, result, cuts, lives, bout: s.bout + (result === 'cut' ? 1 : 0), t: s.t + dt }
  }
  return { ...s, you, rival, crossing: !!cross, t: s.t + dt }
}

export const won = (s: KState) => s.status === 'over' && s.cuts >= RIVALS
export const scoreFor = (s: KState) => s.cuts * 200 + s.lives * 100 * (s.cuts >= RIVALS ? 1 : 0)
