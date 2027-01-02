/**
 * Penalty Shootout: five kicks each, you shoot then keep, then sudden death. Pure rules.
 * The goal mouth runs from x -1 to 1 and from y 0 (the ground) to 1 (the crossbar).
 */
import { createRandom, type Random } from '../../lib/rng'

export const KICKS = 5
export type Pt = { x: number; y: number }
export type Kick = { by: 'you' | 'cpu'; goal: boolean; at: Pt; dive: Pt; note: 'goal' | 'saved' | 'wide' | 'over' | 'post' }
export type PState = { kicks: Kick[]; random: Random }

export const newGame = (seed: string): PState => ({ kicks: [], random: createRandom(`penalty:${seed}`) })

export const tally = (s: PState) => ({
  you: s.kicks.filter((k) => k.by === 'you' && k.goal).length,
  cpu: s.kicks.filter((k) => k.by === 'cpu' && k.goal).length,
  youTaken: s.kicks.filter((k) => k.by === 'you').length,
  cpuTaken: s.kicks.filter((k) => k.by === 'cpu').length,
})

/** Who kicks next: you always shoot first in each pair. */
export const nextKicker = (s: PState): 'you' | 'cpu' => (tally(s).youTaken > tally(s).cpuTaken ? 'cpu' : 'you')

/** Over when one side cannot catch up in the five, or after a sudden-death pair that is not level. */
export function isOver(s: PState): boolean {
  const t = tally(s)
  if (t.youTaken <= KICKS && t.cpuTaken <= KICKS) {
    const youLeft = KICKS - t.youTaken
    const cpuLeft = KICKS - t.cpuTaken
    if (t.you + youLeft < t.cpu || t.cpu + cpuLeft < t.you) return true
    if (youLeft > 0 || cpuLeft > 0) return false
    return t.you !== t.cpu
  }
  return t.youTaken === t.cpuTaken && t.you !== t.cpu
}

export const winner = (s: PState): 'you' | 'cpu' | null => (!isOver(s) ? null : tally(s).you > tally(s).cpu ? 'you' : 'cpu')

/**
 * Whether a keeper who threw themselves at `dive` gets a hand to a ball going to `target`. The reach is widest close
 * to where the keeper dived and shrinks for a ball struck harder and for one placed near a post, high or low: the
 * corners are the hardest spots to save, the middle the easiest, as in a real shootout.
 */
export const reach = (target: Pt, dive: Pt, power: number) => {
  const d = Math.hypot(target.x - dive.x, (target.y - dive.y) * 0.8)
  const wide = Math.max(0, Math.abs(target.x) - 0.55) / 0.45
  const corner = 1 - wide * (target.y > 0.6 ? 0.45 : target.y < 0.25 ? 0.4 : 0.2)
  return d < (0.38 - power * 0.14) * corner
}

/** Where a keeper who does not read the shot throws themselves: a side or the middle, low or high. */
const guess = (r: Random): Pt => {
  const side = [-1, 0, 1][Math.floor(r() * 3)]
  return { x: side * (0.55 + r() * 0.2), y: side === 0 ? 0.3 + r() * 0.3 : r() < 0.6 ? 0.25 : 0.65 }
}

/**
 * Your shot. `aim` is where you aimed, `power` 0 to 1. Too much power sprays the shot and can fly over the bar;
 * too little lets the keeper get there. `keeperSkill` 0 to 1 sets how often the keeper reads where it is going.
 */
export function shoot(s: PState, aim: Pt, power: number, keeperSkill = 0.4): { state: PState; kick: Kick } {
  const r = s.random
  const spray = 0.05 + Math.max(0, power - 0.75) * 0.9
  const at = { x: aim.x + (r() * 2 - 1) * spray, y: Math.max(0.02, aim.y + (r() * 2 - 1) * spray * 0.7 + Math.max(0, power - 0.88) * 1.6) }
  // A keeper who reads the shot goes the right way, though not always to the exact spot.
  const reads = r() < keeperSkill * (1.1 - power * 0.6)
  const dive = reads ? { x: at.x + (r() * 2 - 1) * 0.25, y: Math.min(0.8, Math.max(0.15, at.y + (r() * 2 - 1) * 0.2)) } : guess(r)
  let note: Kick['note']
  if (at.y > 1.02) note = 'over'
  else if (Math.abs(at.x) > 1.02) note = 'wide'
  else if (Math.abs(at.x) > 0.96 || at.y > 0.96) note = r() < 0.5 ? 'post' : 'goal'
  else note = reach(at, dive, power) ? 'saved' : 'goal'
  const kick: Kick = { by: 'you', goal: note === 'goal', at, dive, note }
  return { state: { ...s, kicks: [...s.kicks, kick] }, kick }
}

/**
 * The computer's shot: where it goes and how hard. It picks a side, and better takers go nearer the posts. The run-up
 * leans toward that side, except when the taker sells a dummy, so reading the lean pays more often than not.
 */
export function cpuShot(s: PState, skill = 0.5): { at: Pt; power: number; hint: number } {
  const r = s.random
  const side = r() < 0.5 ? -1 : 1
  const x = side * (0.3 + r() * (0.35 + skill * 0.3))
  const y = 0.1 + r() * (0.5 + skill * 0.35)
  const power = 0.55 + r() * 0.35
  const hint = r() < 0.72 - skill * 0.2 ? side : -side
  return { at: { x, y }, power, hint }
}

/** Your save attempt: `dive` is where you threw yourself (null if you never moved), `late` if after the ball. */
export function keep(s: PState, shot: { at: Pt; power: number }, dive: Pt | null, late: boolean): { state: PState; kick: Kick } {
  const d = dive ?? { x: 0, y: 0.3 }
  const saved = !late && reach(shot.at, d, shot.power * 0.6)
  const kick: Kick = { by: 'cpu', goal: !saved, at: shot.at, dive: d, note: saved ? 'saved' : 'goal' }
  return { state: { ...s, kicks: [...s.kicks, kick] }, kick }
}

export const scoreFor = (s: PState) => {
  const t = tally(s)
  return t.you * 100 + s.kicks.filter((k) => k.by === 'cpu' && !k.goal).length * 100 + (winner(s) === 'you' ? 300 : 0)
}
