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

/** Where the keeper can reach: closer to the middle and lower is easier. */
const reach = (target: Pt, dive: Pt, power: number) => {
  const d = Math.hypot((target.x - dive.x) * 1, (target.y - dive.y) * 0.8)
  const corner = Math.abs(target.x) > 0.7 && target.y > 0.65 ? 0.7 : 1
  return d < (0.5 - power * 0.18) * corner
}

/**
 * Your shot. `aim` is where you aimed, `power` 0 to 1. Too much power sprays the shot and can fly over the bar;
 * too little lets the keeper get there. `keeperSkill` 0 to 1 sets how often the keeper guesses the right side.
 */
export function shoot(s: PState, aim: Pt, power: number, keeperSkill = 0.4): { state: PState; kick: Kick } {
  const r = s.random
  const spray = 0.05 + Math.max(0, power - 0.75) * 0.9
  const at = { x: aim.x + (r() * 2 - 1) * spray, y: Math.max(0.02, aim.y + (r() * 2 - 1) * spray * 0.7 + Math.max(0, power - 0.88) * 1.6) }
  const reads = r() < keeperSkill * (1.1 - power * 0.6)
  const side = reads ? Math.sign(at.x) || (r() < 0.5 ? -1 : 1) : [-1, 0, 1][Math.floor(r() * 3)]
  const dive = { x: side * (0.55 + r() * 0.2), y: reads ? Math.min(0.8, at.y) : r() < 0.6 ? 0.25 : 0.65 }
  let note: Kick['note']
  if (at.y > 1.02) note = 'over'
  else if (Math.abs(at.x) > 1.02) note = 'wide'
  else if (Math.abs(at.x) > 0.96 || at.y > 0.96) note = r() < 0.5 ? 'post' : 'goal'
  else note = reach(at, dive, power) ? 'saved' : 'goal'
  const kick: Kick = { by: 'you', goal: note === 'goal', at, dive, note }
  return { state: { ...s, kicks: [...s.kicks, kick] }, kick }
}

/** The computer's shot: where it goes and how hard. Better takers pick the corners more often. */
export function cpuShot(s: PState, skill = 0.5): { at: Pt; power: number; hint: number } {
  const r = s.random
  const x = (r() * 2 - 1) * (0.55 + skill * 0.4)
  const y = 0.1 + r() * (0.5 + skill * 0.35)
  const power = 0.55 + r() * 0.35
  // The run-up leans toward the side the ball will go, except when the taker sells a dummy.
  const hint = r() < 0.7 - skill * 0.3 ? Math.sign(x) : -Math.sign(x)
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
