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
const SAW = 0.00042
/** A bout that runs this long without a cut is settled by whose string is more worn (ms). */
export const BOUT_MS = 45000
/** How long a line can be pulled without a break before the kite stalls and drifts as if slack (ms). */
export const TENSION_MS = 2400
/** How long the line must be let out again before a stalled kite answers the pull once more. */
const RECOVER_MS = 500

export type Vec = { x: number; y: number }
export type Kite = { x: number; y: number; heading: number; spin: 1 | -1; pulling: boolean; speed: number; health: number; cut: boolean; anchor: Vec; fall: Vec; held: number; slack: number; stalled: boolean }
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
  result: 'cut' | 'lost' | 'calm' | null
  /** Time into the current bout (ms). */
  boutT: number
  random: Random
}

const kite = (anchor: Vec, x: number, y: number, heading: number, spin: 1 | -1): Kite => ({ x, y, heading, spin, pulling: false, speed: 0, health: 1, cut: false, anchor, fall: { x: 0, y: 0 }, held: 0, slack: 0, stalled: false })

function freshBout(s: Omit<KState, 'you' | 'rival'> & Partial<KState>): KState {
  const r = s.random
  return {
    ...(s as KState),
    you: kite({ x: 12, y: 92 }, 34, 38 + r() * 8, -Math.PI / 2, 1),
    rival: kite({ x: 108, y: 92 }, 86, 34 + r() * 10, -Math.PI / 2, -1),
    crossing: false,
    wait: 0,
    result: null,
    boutT: 0,
  }
}

export function newGame(seed: string): KState {
  return freshBout({ status: 'ready', bout: 0, cuts: 0, lives: LIVES, crossing: false, t: 0, wait: 0, result: null, boutT: 0, random: createRandom(`kite:${seed}`) })
}

export const start = (s: KState): KState => (s.status === 'ready' ? { ...s, status: 'playing' } : s)

/** How sharp the rival flies, from the first bout to the last. */
export const rivalSkill = (bout: number) => 0.35 + bout * 0.14

function fly(k: Kite, dt: number, steer: number): Kite {
  if (k.cut) {
    // A cut kite drifts away on the wind and sinks.
    return { ...k, x: k.x + (WIND * 3 + k.fall.x) * dt, y: k.y + (0.01 + k.fall.y) * dt, heading: k.heading + SPIN * 2 * dt, pulling: false, speed: 0 }
  }
  // A line pulled too long goes taut and the kite stalls; it answers again once the line has been let out a moment.
  const held = k.pulling ? k.held + dt : 0
  const slack = k.pulling ? 0 : k.slack + dt
  const stalled = k.stalled ? slack < RECOVER_MS : held > TENSION_MS
  k = { ...k, held, slack, stalled }
  let heading = k.heading
  let x = k.x
  let y = k.y
  let speed = 0
  if (k.pulling && !k.stalled) {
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

/**
 * The rival pulls when its nose points at a spot just past your string and above it, so its line comes down across
 * yours, or up when it is flying too low. Once the strings cross, it saws: a sharper rival pulls more of the time.
 */
export function rivalPulls(s: KState): boolean {
  const k = s.rival
  const skill = rivalSkill(s.bout)
  if (k.stalled) return false
  const low = k.y > GROUND - 32
  // Let a taut line out before it stalls, as a good flyer would, unless the kite is about to hit the roofs.
  if (k.held > TENSION_MS - 300 && !low) return false
  if (s.crossing && k.y < GROUND - 16) return s.random() < 0.35 + skill * 0.55
  const mid = { x: s.you.anchor.x + (s.you.x - s.you.anchor.x) * 0.55, y: s.you.anchor.y + (s.you.y - s.you.anchor.y) * 0.55 }
  const away = Math.sign(s.you.anchor.x - k.anchor.x) || 1
  const goal = low ? { x: k.x, y: k.y - 30 } : { x: Math.max(4, Math.min(SKY_W - 4, mid.x + away * 10)), y: Math.max(6, Math.min(GROUND - 46, mid.y - 14)) }
  const want = Math.atan2(goal.y - k.y, goal.x - k.x)
  let diff = Math.abs(want - k.heading) % (Math.PI * 2)
  if (diff > Math.PI) diff = Math.PI * 2 - diff
  // Climbing away from the roofs is urgent, so any nose that points upward will do.
  if (low) return diff < 1.1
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
    const toRival = SAW * dt * (0.25 + (you.pulling && !you.stalled ? 1 : 0) * 1.2)
    const toYou = SAW * dt * (0.25 + (rival.pulling && !rival.stalled ? 1 : 0) * (0.7 + skill * 0.6))
    rival = { ...rival, health: rival.health - toRival }
    you = { ...you, health: you.health - toYou }
  }
  let result: KState['result'] = null
  const boutT = s.boutT + dt
  // A bout that drags on is settled by the strings: the more worn one gives way. Level strings fly it again.
  const timeUp = boutT >= BOUT_MS
  if (timeUp && Math.abs(rival.health - you.health) < 0.01) return { ...s, you, rival, crossing: false, status: 'between', wait: 1600, result: 'calm', boutT, t: s.t + dt }
  if (rival.health <= 0 || rival.y > GROUND || (timeUp && rival.health < you.health)) {
    rival = { ...rival, cut: true, health: Math.max(0, rival.health), fall: { x: 0.01, y: -0.004 } }
    result = 'cut'
  } else if (you.health <= 0 || you.y > GROUND || timeUp) {
    you = { ...you, cut: true, health: Math.max(0, you.health), fall: { x: 0.012, y: -0.004 } }
    result = 'lost'
  }
  if (result) {
    const cuts = s.cuts + (result === 'cut' ? 1 : 0)
    const lives = s.lives - (result === 'lost' ? 1 : 0)
    return { ...s, you, rival, crossing: false, status: 'between', wait: 1600, result, cuts, lives, bout: s.bout + (result === 'cut' ? 1 : 0), boutT, t: s.t + dt }
  }
  return { ...s, you, rival, crossing: !!cross, boutT, t: s.t + dt }
}

export const won = (s: KState) => s.status === 'over' && s.cuts >= RIVALS
export const scoreFor = (s: KState) => s.cuts * 200 + s.lives * 100 * (s.cuts >= RIVALS ? 1 : 0)
