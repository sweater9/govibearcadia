import { createRandom } from '../../lib/rng'

/** Pure rules for Neon Circuit. No React, no browser APIs; every random choice comes from the seed. */
export const LANES = 5
/** Columns of switches. Board columns are: 0 entrance, 1..LAYERS switches, LAYERS+1 ports. */
export const LAYERS = 5
export const PORT_COL = LAYERS + 1
export const COLOURS = 3
export const LIVES = 3
export const BASE_POINTS = 100
export const STREAK_STEP = 10
export const STREAK_CAP = 5
export const LIFE_BONUS = 50

export type Level = 'calm' | 'steady' | 'frantic'
export const LEVELS: Record<Level, { label: string; beatMs: number; sparks: number; chance: number }> = {
  calm: { label: 'Calm', beatMs: 1100, sparks: 24, chance: 0.55 },
  steady: { label: 'Steady', beatMs: 800, sparks: 30, chance: 0.7 },
  frantic: { label: 'Frantic', beatMs: 550, sparks: 36, chance: 0.85 },
}

export type Spark = { id: number; col: number; lane: number; colour: number }
export type Spawn = { beat: number; lane: number; colour: number }
export type Status = 'ready' | 'playing' | 'won' | 'lost'
export type Outcome = { id: number; lane: number; colour: number; ok: boolean; beat: number }

export type State = {
  level: Level
  /** shift[layer][lane]: -1 or +1 when the switch can shift a spark, 0 when it cannot (it would leave the board). */
  shift: number[][]
  /** on[layer][lane]: whether the switch is flipped on. */
  on: boolean[][]
  /** Colour of the port in each lane. */
  ports: number[]
  schedule: Spawn[]
  nextSpawn: number
  beat: number
  sparks: Spark[]
  lives: number
  streak: number
  score: number
  delivered: number
  missed: number
  flips: number
  status: Status
  last: Outcome | null
}

/** The lane a spark at `col`/`lane` moves to next, given the current switches. */
export function nextLane(s: Pick<State, 'shift' | 'on'>, col: number, lane: number): number {
  if (col < 1 || col > LAYERS) return lane
  const l = col - 1
  return s.on[l][lane] ? lane + s.shift[l][lane] : lane
}

/** Where a spark would end up if no switch were touched from now on. */
export function portReached(s: Pick<State, 'shift' | 'on'>, spark: Pick<Spark, 'col' | 'lane'>): number {
  let lane = spark.lane
  for (let col = spark.col; col <= LAYERS; col++) lane = nextLane(s, col, lane)
  return lane
}

/** True when the spark is, right now, headed for a port of its own colour. */
export const onCourse = (s: State, spark: Spark): boolean => s.ports[portReached(s, spark)] === spark.colour

/** Can a spark at this column and lane still reach a port of this colour, flipping switches as it needs? */
export function canReach(shift: number[][], ports: number[], col: number, lane: number, colour: number): boolean {
  if (col > LAYERS) return ports[lane] === colour
  const l = col - 1
  if (col < 1) return canReach(shift, ports, 1, lane, colour)
  if (canReach(shift, ports, col + 1, lane, colour)) return true
  const d = shift[l][lane]
  return d !== 0 && canReach(shift, ports, col + 1, lane + d, colour)
}

export function newGame(seed: string, level: Level = 'steady'): State {
  const rand = createRandom(`circuit:${level}:${seed}`)
  const cfg = LEVELS[level]
  for (let attempt = 0; attempt < 200; attempt++) {
    const shift = Array.from({ length: LAYERS }, () =>
      Array.from({ length: LANES }, (_, lane) => {
        const dir = rand() < 0.5 ? -1 : 1
        const to = lane + dir
        return to < 0 || to >= LANES ? (lane - dir >= 0 && lane - dir < LANES && rand() < 0.5 ? -dir : 0) : dir
      }),
    )
    const ports = Array.from({ length: LANES }, (_, i) => i % COLOURS)
    for (let i = ports.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[ports[i], ports[j]] = [ports[j], ports[i]]
    }
    let ok = true
    for (let lane = 0; lane < LANES && ok; lane++) for (let c = 0; c < COLOURS && ok; c++) ok = canReach(shift, ports, 1, lane, c)
    if (!ok) continue
    const schedule: Spawn[] = []
    for (let beat = 1; schedule.length < cfg.sparks; beat++) {
      if (rand() < cfg.chance) schedule.push({ beat, lane: Math.floor(rand() * LANES), colour: Math.floor(rand() * COLOURS) })
    }
    return {
      level, shift, ports, schedule,
      on: shift.map((row) => row.map(() => false)),
      nextSpawn: 0, beat: 0, sparks: [], lives: LIVES, streak: 0, score: 0, delivered: 0, missed: 0, flips: 0, status: 'ready', last: null,
    }
  }
  throw new Error('no solvable circuit found') // unreachable in practice: the first few attempts succeed
}

export const start = (s: State): State => (s.status === 'ready' ? { ...s, status: 'playing' } : s)

/** Flip one switch. Only switches that can shift a spark can be flipped. */
export function toggle(s: State, layer: number, lane: number): State {
  if (s.status === 'won' || s.status === 'lost') return s
  if (layer < 0 || layer >= LAYERS || lane < 0 || lane >= LANES || s.shift[layer][lane] === 0) return s
  const on = s.on.map((row, l) => (l === layer ? row.map((v, i) => (i === lane ? !v : v)) : row))
  return { ...s, on, flips: s.flips + 1, status: s.status === 'ready' ? 'playing' : s.status }
}

/** One beat: score the sparks at the ports, move the rest on, then let the next spark in. */
export function step(s: State): State {
  if (s.status !== 'playing') return s
  let { lives, streak, score, delivered, missed, last } = s
  const beat = s.beat + 1
  const moved: Spark[] = []
  for (const sp of s.sparks) {
    if (sp.col === PORT_COL) {
      const ok = s.ports[sp.lane] === sp.colour
      last = { id: sp.id, lane: sp.lane, colour: sp.colour, ok, beat }
      if (ok) {
        streak++
        delivered++
        score += BASE_POINTS + STREAK_STEP * Math.min(streak - 1, STREAK_CAP)
      } else {
        streak = 0
        missed++
        lives--
      }
      continue
    }
    moved.push({ ...sp, col: sp.col + 1, lane: nextLane(s, sp.col, sp.lane) })
  }
  let nextSpawn = s.nextSpawn
  const due = s.schedule[nextSpawn]
  if (due && due.beat === beat) {
    moved.push({ id: nextSpawn, col: 0, lane: due.lane, colour: due.colour })
    nextSpawn++
  }
  let status: Status = 'playing'
  if (lives <= 0) status = 'lost'
  else if (nextSpawn >= s.schedule.length && moved.length === 0) {
    status = 'won'
    score += lives * LIFE_BONUS
  }
  return { ...s, beat, sparks: moved, nextSpawn, lives, streak, score, delivered, missed, status, last }
}

export const scoreFor = (s: State): number => s.score
