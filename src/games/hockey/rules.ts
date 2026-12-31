/**
 * Air Hockey on a table 100 wide and 160 long. The bottom mallet is player 1, the top one player 2 (a friend or the
 * computer). Pure rules: positions in table units, time in ms.
 */
import { createRandom, type Random } from '../../lib/rng'

export const W = 100
export const H = 160
export const PUCK = 3.6
export const MALLET = 5.8
export const GOAL = 40
export const TO_WIN = 7
const MAX_PUCK = 0.22
const FRICTION = 0.9993
const WALL = 0.9
const MALLET_SPEED = 0.18
/** Room for a mallet between the puck and a wall. */
const EDGE = PUCK + 2 * MALLET

export type Vec = { x: number; y: number }
export type Mallet = Vec & { vx: number; vy: number }
export type HState = {
  status: 'ready' | 'playing' | 'goal' | 'over'
  puck: Mallet
  p1: Mallet
  p2: Mallet
  score: [number, number]
  lastGoal: 1 | 2 | null
  wait: number
  hits: number
  t: number
  random: Random
}

const centre = (y: number) => ({ x: W / 2, y, vx: 0, vy: 0 })

export function newGame(seed: string): HState {
  return { status: 'ready', puck: centre(H / 2 + 22), p1: centre(H - 18), p2: centre(18), score: [0, 0], lastGoal: null, wait: 0, hits: 0, t: 0, random: createRandom(`hockey:${seed}`) }
}

export const start = (s: HState): HState => (s.status === 'ready' ? { ...s, status: 'playing' } : s)

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

/** Moves a mallet toward where its player wants it, no faster than a hand can, kept in its own half. */
function steer(m: Mallet, want: Vec | null, top: boolean, dt: number, pace = 1): Mallet {
  if (!want) return { ...m, vx: 0, vy: 0 }
  const tx = clamp(want.x, MALLET, W - MALLET)
  const ty = top ? clamp(want.y, MALLET, H / 2 - MALLET) : clamp(want.y, H / 2 + MALLET, H - MALLET)
  const dx = tx - m.x
  const dy = ty - m.y
  const d = Math.hypot(dx, dy)
  const reach = MALLET_SPEED * 1.6 * pace * dt
  const k = d > reach ? reach / d : 1
  const x = m.x + dx * k
  const y = m.y + dy * k
  return { x, y, vx: dt ? (x - m.x) / dt : 0, vy: dt ? (y - m.y) / dt : 0 }
}

/** How fast the computer's mallet moves, as a share of a person's, at a given skill. */
export const computerPace = (skill: number) => 0.4 + skill * 0.45

/** Where the computer wants its mallet. `skill` from 0 to 1 sets how fast it reads the puck and how hard it attacks. */
export function computerAim(s: HState, skill: number): Vec {
  const { puck, p2 } = s
  // Guard the goal, a little toward the puck, while the puck is in the other half.
  if (puck.y > H / 2 + 4) return { x: W / 2 + (puck.x - W / 2) * (0.15 + skill * 0.35), y: 11 }
  // Pick a spot in the far goal (a weaker player picks less well), then line up behind the puck and drive through it.
  // Aim for the side of the goal away from the other mallet, missing by more at the easy levels.
  const open = s.p1.x < W / 2 ? 1 : -1
  const gx = W / 2 + open * GOAL * 0.3 + Math.sin(puck.x * 0.7 + s.score[0] + s.score[1]) * GOAL * 0.4 * (1.1 - skill)
  const dx = gx - puck.x
  const dy = H - puck.y
  const d = Math.hypot(dx, dy) || 1
  const ux = dx / d
  const uy = dy / d
  // How far the mallet sits off the line through the puck toward the goal.
  const rx = p2.x - puck.x
  const ry = p2.y - puck.y
  const along = rx * ux + ry * uy
  const off = Math.abs(rx * uy - ry * ux)
  if (along < -1 && off < 2.5 + skill * 1.5) return { x: puck.x + ux * (12 + skill * 10), y: puck.y + uy * (12 + skill * 10) }
  const back = MALLET + PUCK + 5
  const setX = puck.x - ux * back
  const setY = puck.y - uy * back
  // Going round the puck rather than through it when it is on the wrong side.
  if (along > -1) return { x: puck.x + (p2.x <= puck.x ? -1 : 1) * (MALLET + PUCK + 2), y: Math.max(MALLET, setY) }
  return { x: setX, y: Math.max(MALLET, setY) }
}

function hit(puck: Mallet, m: Mallet): Mallet | null {
  const dx = puck.x - m.x
  const dy = puck.y - m.y
  const d = Math.hypot(dx, dy)
  if (d >= PUCK + MALLET || d === 0) return null
  const nx = dx / d
  const ny = dy / d
  // Push the puck out, then bounce it off the moving mallet.
  const x = m.x + nx * (PUCK + MALLET + 0.01)
  const y = m.y + ny * (PUCK + MALLET + 0.01)
  const rvx = puck.vx - m.vx
  const rvy = puck.vy - m.vy
  const along = rvx * nx + rvy * ny
  let vx = puck.vx
  let vy = puck.vy
  if (along < 0) {
    vx = puck.vx - 1.9 * along * nx + m.vx * 0.35
    vy = puck.vy - 1.9 * along * ny + m.vy * 0.35
  }
  const sp = Math.hypot(vx, vy)
  if (sp > MAX_PUCK) {
    vx *= MAX_PUCK / sp
    vy *= MAX_PUCK / sp
  }
  return { x, y, vx, vy }
}

/**
 * One step. `want1` and `want2` are where each player is pointing (null: no input, the mallet rests). `pace2` slows the
 * top mallet: a computer player's hand is a little slower than a person's, more so at the easy levels.
 */
export function step(s: HState, dt: number, want1: Vec | null, want2: Vec | null, pace2 = 1): HState {
  if (s.status === 'ready' || s.status === 'over') return s
  if (s.status === 'goal') {
    const wait = s.wait - dt
    if (wait > 0) return { ...s, wait, t: s.t + dt }
    const toward = s.lastGoal === 1 ? 2 : 1
    return { ...s, status: 'playing', wait: 0, puck: centre(toward === 1 ? H / 2 + 22 : H / 2 - 22), t: s.t + dt }
  }
  const p1 = steer(s.p1, want1, false, dt)
  const p2 = steer(s.p2, want2, true, dt, pace2)
  let puck = s.puck
  let hits = s.hits
  // Small sub-steps so a fast puck cannot pass through a mallet.
  const n = Math.max(1, Math.ceil(dt / 4))
  for (let k = 0; k < n; k++) {
    const h = dt / n
    let { x, y, vx, vy } = puck
    vx *= FRICTION ** h
    vy *= FRICTION ** h
    x += vx * h
    y += vy * h
    if (x < PUCK) {
      x = PUCK
      vx = Math.abs(vx) * WALL
    }
    if (x > W - PUCK) {
      x = W - PUCK
      vx = -Math.abs(vx) * WALL
    }
    const inMouth = Math.abs(x - W / 2) < GOAL / 2 - PUCK * 0.3
    if (y < PUCK && !inMouth) {
      y = PUCK
      vy = Math.abs(vy) * WALL
    }
    if (y > H - PUCK && !inMouth) {
      y = H - PUCK
      vy = -Math.abs(vy) * WALL
    }
    // A puck that comes to rest on the centre line drifts off it, so one player can always reach it.
    if (Math.hypot(vx, vy) < 0.01 && Math.abs(y - H / 2) < 12) vy += (y < H / 2 ? -1 : 1) * 0.00003 * h
    // Nor does it settle against a wall, where a mallet cannot get behind it to knock it clear.
    if (Math.hypot(vx, vy) < 0.012) {
      if (x < EDGE) vx += 0.00004 * h
      else if (x > W - EDGE) vx -= 0.00004 * h
      if (y < EDGE) vy += 0.00004 * h
      else if (y > H - EDGE) vy -= 0.00004 * h
    }
    puck = { x, y, vx, vy }
    if (y < -PUCK || y > H + PUCK) {
      const who: 1 | 2 = y < 0 ? 1 : 2
      const score: [number, number] = who === 1 ? [s.score[0] + 1, s.score[1]] : [s.score[0], s.score[1] + 1]
      const over = score[0] >= TO_WIN || score[1] >= TO_WIN
      return { ...s, p1, p2, puck, score, lastGoal: who, hits, status: over ? 'over' : 'goal', wait: 900, t: s.t + dt }
    }
    for (const m of [p1, p2]) {
      const b = hit(puck, m)
      if (b) {
        puck = b
        hits++
      }
    }
  }
  return { ...s, p1, p2, puck, hits, t: s.t + dt }
}

export const winner = (s: HState): 1 | 2 | null => (s.status !== 'over' ? null : s.score[0] > s.score[1] ? 1 : 2)
export const scoreFor = (s: HState) => s.score[0] * 100 + (winner(s) === 1 ? 500 : 0) - s.score[1] * 20
