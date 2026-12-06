import { createRandom } from '../../lib/rng'

/**
 * Cricket: a one-innings chase against a computer bowler. Pure rules, no React or browser APIs.
 *
 * Time is counted in ticks (TICK_MS each), never in wall-clock milliseconds, so a run is exactly
 * reproducible: the same seed deals the same deliveries and the same inputs give the same result.
 */

export const TICK_MS = 40
export const BALLS = 12
export const WICKETS = 3

/** Which side of the stumps the ball arrives on: -1 left, 0 straight, 1 right. */
export type Line = -1 | 0 | 1
export type Length = 'full' | 'good' | 'short' | 'yorker'
export type Pace = 'fast' | 'medium' | 'spin'
export type Delivery = { line: Line; length: Length; pace: Pace }

/** Ticks from release until the ball reaches the bat. Pressing exactly then is a perfect shot. */
export const APPROACH: Record<Pace, number> = { fast: 20, medium: 28, spin: 36 }

export type Shot = { kind: 'block' } | { kind: 'attack'; dir: Line; loft: boolean }
export type Grade = 'perfect' | 'good' | 'okay' | 'miss'

export type Level = 'club' | 'county' | 'international'
export const LEVELS: Record<Level, { label: string; target: number; pace: [number, number, number] }> = {
  // target is the share of the best possible total; pace is the weight of fast / medium / spin.
  club: { label: 'Club', target: 0.42, pace: [1, 3, 2] },
  county: { label: 'County', target: 0.52, pace: [2, 2, 2] },
  international: { label: 'International', target: 0.62, pace: [4, 2, 1] },
}

export type Outcome = {
  runs: number
  out: null | 'bowled' | 'caught'
  grade: Grade
  /** A short plain-language description for the commentary line. */
  note: string
}

export type State = {
  seed: string
  level: Level
  deliveries: Delivery[]
  /** Runs needed to win. */
  target: number
  /** Index of the next ball to face. */
  ball: number
  runs: number
  wickets: number
  fours: number
  sixes: number
  log: Outcome[]
  status: 'playing' | 'won' | 'lost'
}

const LENGTHS: Length[] = ['full', 'good', 'short', 'yorker']
const LENGTH_WEIGHTS = [3, 3, 3, 1]
const PACES: Pace[] = ['fast', 'medium', 'spin']

function pick<T>(items: T[], weights: number[], r: number): T {
  const total = weights.reduce((a, b) => a + b, 0)
  let x = r * total
  for (let i = 0; i < items.length; i++) {
    x -= weights[i]
    if (x < 0) return items[i]
  }
  return items[items.length - 1]
}

/** The deliveries for a seed. Independent of how the batter plays. */
export function makeDeliveries(seed: string, level: Level): Delivery[] {
  const random = createRandom(`${seed}:balls`)
  return Array.from({ length: BALLS }, () => ({
    line: (Math.floor(random() * 3) - 1) as Line,
    length: pick(LENGTHS, LENGTH_WEIGHTS, random()),
    pace: pick(PACES, LEVELS[level].pace, random()),
  }))
}

/** Most runs a ball can give with perfect play. A yorker cannot be hit for six. */
export function maxRuns(d: Delivery): number {
  return d.length === 'yorker' ? 4 : 6
}

/** The shot that scores the most on a delivery, pressed at exactly the right tick. */
export function bestShot(d: Delivery): Shot {
  return { kind: 'attack', dir: d.line, loft: d.length !== 'yorker' }
}

export function newMatch(seed: string, level: Level): State {
  const deliveries = makeDeliveries(seed, level)
  const best = deliveries.reduce((sum, d) => sum + maxRuns(d), 0)
  // Always below the perfect-play total, so every seed can be won.
  const target = Math.max(8, Math.min(best - 1, Math.round(best * LEVELS[level].target)))
  return { seed, level, deliveries, target, ball: 0, runs: 0, wickets: 0, fours: 0, sixes: 0, log: [], status: 'playing' }
}

/** How close the press was to the ideal tick (negative: early, positive: late). */
export function grade(offset: number): Grade {
  const a = Math.abs(offset)
  return a <= 1 ? 'perfect' : a <= 3 ? 'good' : a <= 6 ? 'okay' : 'miss'
}

const TIMING = { perfect: 3, good: 2, okay: 1, miss: 0 } as const

/** How well the shot's direction matches the line of the ball: 2 on it, 1 a lane away, 0 the wrong side. */
export function aim(dir: Line, line: Line): number {
  return 2 - Math.abs(dir - line)
}

/**
 * The outcome of one ball. `shot` is null when the batter did not play at all, `offset` is how many
 * ticks from the ideal moment the press came, and `roll` is a number in [0, 1) used only where
 * a shot is a gamble (a mis-hit in the air may or may not be caught).
 */
export function resolve(d: Delivery, shot: Shot | null, offset: number, roll: number): Outcome {
  if (!shot) return { runs: 0, out: 'bowled', grade: 'miss', note: 'Bowled! You did not play a shot.' }
  const g = grade(offset)
  if (shot.kind === 'block') {
    if (g === 'miss') return { runs: 0, out: 'bowled', grade: g, note: 'Bowled! The block came too early or too late.' }
    return { runs: 0, out: null, grade: g, note: g === 'perfect' ? 'Solid block.' : 'Blocked, a dot ball.' }
  }
  // Swinging at the wrong moment misses the ball altogether, however well it was aimed.
  if (g === 'miss') return { runs: 0, out: 'bowled', grade: g, note: 'Bowled! You swung and missed.' }
  const q = TIMING[g] + aim(shot.dir, d.line)
  if (shot.loft) {
    if (q >= 5) return d.length === 'yorker' ? four('Squeezed out for four.', g) : { runs: 6, out: null, grade: g, note: 'Six! Lofted into the stands.' }
    if (q === 4) return four('Lofted for four.', g)
    if (q === 3) return roll < 0.5 ? caught(g) : { runs: 2, out: null, grade: g, note: 'Mistimed, but it drops safe for two.' }
    return caught(g)
  }
  // A drive along the ground. A short ball is hard to keep down, so it earns less.
  const cap = d.length === 'short' ? 2 : 4
  if (q >= 5) return cap === 4 ? four('Driven for four.', g) : { runs: 2, out: null, grade: g, note: 'Pulled for two: a short ball is hard to keep down.' }
  if (q === 4) return { runs: Math.min(2, cap), out: null, grade: g, note: 'Well placed for two.' }
  if (q === 3) return { runs: 1, out: null, grade: g, note: 'Worked away for a single.' }
  if (q === 2) return { runs: 1, out: null, grade: g, note: 'Nudged for a single.' }
  if (q === 1) return roll < 0.3 ? caught(g) : { runs: 0, out: null, grade: g, note: 'Missed it, no run.' }
  return { runs: 0, out: 'bowled', grade: g, note: 'Bowled! Wrong side and a poor shot.' }
}

const four = (note: string, grade: Grade): Outcome => ({ runs: 4, out: null, grade, note })
const caught = (grade: Grade): Outcome => ({ runs: 0, out: 'caught', grade, note: 'Caught! The ball went straight to a fielder.' })

/** Face the next ball. Returns the new state and the outcome. A finished match is returned unchanged. */
export function play(state: State, shot: Shot | null, offset: number): { state: State; outcome: Outcome | null } {
  if (state.status !== 'playing') return { state, outcome: null }
  const d = state.deliveries[state.ball]
  const roll = createRandom(`${state.seed}:roll${state.ball}`)()
  const outcome = resolve(d, shot, offset, roll)
  const runs = state.runs + outcome.runs
  const wickets = state.wickets + (outcome.out ? 1 : 0)
  const ball = state.ball + 1
  const status = runs >= state.target ? 'won' : wickets >= WICKETS || ball >= BALLS ? 'lost' : 'playing'
  return {
    outcome,
    state: {
      ...state,
      ball,
      runs,
      wickets,
      fours: state.fours + (outcome.runs === 4 ? 1 : 0),
      sixes: state.sixes + (outcome.runs === 6 ? 1 : 0),
      log: [...state.log, outcome],
      status,
    },
  }
}

/** Score reported for a finished match. Winning with balls to spare is worth the most. */
export function matchScore(state: State): number {
  const won = state.status === 'won'
  return state.runs * 10 + (won ? 100 + (BALLS - state.ball) * 10 : 0)
}
