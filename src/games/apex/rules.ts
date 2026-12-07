import { createRandom } from '../../lib/rng'

/**
 * Apex Sprint: a three-lap race against three computer cars on an invented circuit.
 * Pure rules, no React or browser APIs. Time is counted in ticks (TICK_MS each), so the same seed and
 * the same inputs always give the same race.
 *
 * The car drives itself forward at the pace the road allows; the player steers across the road,
 * brakes and spends boost. Carrying too much speed into a corner bleeds speed and wears the tyres.
 */

export const TICK_MS = 50
const DT = TICK_MS / 1000
export const LAPS = 3
/** Ticks of start lights before the race begins. */
export const GRID_TICKS = 60

export const V_TOP = 14
const ACCEL = 7
const BRAKE = 18
const DECAY = 10
const CORNER = 3.5
/** Half the width of the road, in track units. */
export const ROAD = 2.2
const LAT_RATE = 1.6
export const BOOSTS = 3
export const BOOST_TICKS = 24
const BOOST_SPEED = 1.3

export type CircuitId = 'harbour' | 'ridge' | 'peak'
type Harmonic = { m: number; a: number; p: number }
type CircuitDef = { name: string; blurb: string; rx: number; ry: number; hx: Harmonic[]; hy: Harmonic[]; skill: [number, number] }

/** Invented circuits. `skill` is the range of the bots' pace as a share of the reference driver's. */
export const CIRCUITS: Record<CircuitId, CircuitDef> = {
  harbour: { name: 'Harbour Loop', blurb: 'Wide and flowing. A good first race.', rx: 35.5, ry: 19.4, hx: [{ m: 3, a: 6.5, p: 0.48 }, { m: 2, a: 1.7, p: 3.59 }], hy: [{ m: 3, a: 6.1, p: 0.01 }], skill: [0.87, 0.93] },
  ridge: { name: 'Ridge Run', blurb: 'Fast sweepers and a tight chicane.', rx: 35.5, ry: 20, hx: [{ m: 3, a: 5.9, p: 0.87 }, { m: 2, a: 3.7, p: 4.27 }], hy: [{ m: 3, a: 5.3, p: 1.4 }, { m: 4, a: 1.3, p: 2.1 }], skill: [0.88, 0.94] },
  peak: { name: 'Peak Circuit', blurb: 'Tight and twisty. Brake early.', rx: 37.8, ry: 21.7, hx: [{ m: 3, a: 6.9, p: 1.63 }, { m: 2, a: 2.3, p: 0.9 }], hy: [{ m: 3, a: 6.8, p: 0.82 }, { m: 4, a: 1.4, p: 4.77 }], skill: [0.91, 0.95] },
}
export const CIRCUIT_IDS = Object.keys(CIRCUITS) as CircuitId[]

export type Track = {
  id: CircuitId
  /** Lap length in track units. */
  length: number
  /** Samples at equal arc length. */
  x: number[]
  y: number[]
  /** Unit normal pointing to the right of the direction of travel. */
  nx: number[]
  ny: number[]
  /** Signed curvature, positive when turning right. */
  k: number[]
}

const SAMPLES = 360
const cache = new Map<CircuitId, Track>()

export function buildTrack(id: CircuitId): Track {
  const hit = cache.get(id)
  if (hit) return hit
  const c = CIRCUITS[id]
  const fine = 4000
  const px: number[] = []
  const py: number[] = []
  for (let i = 0; i < fine; i++) {
    const th = (2 * Math.PI * i) / fine
    px.push(50 + c.rx * Math.cos(th) + c.hx.reduce((s, h) => s + h.a * Math.cos(h.m * th + h.p), 0))
    py.push(30 + c.ry * Math.sin(th) + c.hy.reduce((s, h) => s + h.a * Math.sin(h.m * th + h.p), 0))
  }
  const cum = [0]
  for (let i = 1; i <= fine; i++) cum.push(cum[i - 1] + Math.hypot(px[i % fine] - px[i - 1], py[i % fine] - py[i - 1]))
  const length = cum[fine]
  const x: number[] = []
  const y: number[] = []
  let j = 0
  for (let i = 0; i < SAMPLES; i++) {
    const target = (length * i) / SAMPLES
    while (cum[j + 1] < target) j++
    const f = (target - cum[j]) / (cum[j + 1] - cum[j])
    x.push(px[j] + (px[(j + 1) % fine] - px[j]) * f)
    y.push(py[j] + (py[(j + 1) % fine] - py[j]) * f)
  }
  const ds = length / SAMPLES
  const heading = x.map((_, i) => Math.atan2(y[(i + 1) % SAMPLES] - y[i], x[(i + 1) % SAMPLES] - x[i]))
  const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))
  const raw = heading.map((h, i) => wrap(h - heading[(i + SAMPLES - 1) % SAMPLES]) / ds)
  const k = raw.map((_, i) => (raw[(i + SAMPLES - 1) % SAMPLES] + raw[i] + raw[(i + 1) % SAMPLES]) / 3)
  const nx = heading.map((h) => -Math.sin(h))
  const ny = heading.map((h) => Math.cos(h))
  const track = { id, length, x, y, nx, ny, k }
  cache.set(id, track)
  return track
}

const wrapS = (t: Track, s: number) => ((s % t.length) + t.length) % t.length
export const sampleAt = (t: Track, s: number) => Math.floor((wrapS(t, s) / t.length) * SAMPLES) % SAMPLES
export const curvatureAt = (t: Track, s: number) => t.k[sampleAt(t, s)]

/** Where a car is on the map: the centre line plus its sideways offset. */
export function pointAt(t: Track, s: number, lat: number): { x: number; y: number } {
  const i = sampleAt(t, s)
  return { x: t.x[i] + t.nx[i] * lat * ROAD, y: t.y[i] + t.ny[i] * lat * ROAD }
}

/** Grip from the tyres: 1 when fresh, 0.8 when worn out. */
export const grip = (tyre: number) => 0.8 + 0.2 * (tyre / 100)

/** The fastest a car can take a point on the road with the given sideways offset. */
export function cornerLimit(k: number, lat: number, tyre: number): number {
  const c = Math.abs(k)
  const inside = lat * Math.sign(k)
  // The inside of a corner is shorter but tighter: on a bend the limit is lower there and higher on the outside.
  const side = 1 - 0.15 * inside * Math.min(1, c * 12)
  return (V_TOP / (1 + CORNER * c)) * side * grip(tyre)
}

/** How much road is covered per unit driven: the inside line is the short way round. */
export function lineGain(k: number, lat: number): number {
  return 1 + 0.9 * Math.abs(k) * ROAD * lat * Math.sign(k)
}

export type Input = { steer: -1 | 0 | 1; brake: boolean; boost: boolean }
export const NO_INPUT: Input = { steer: 0, brake: false, boost: false }

export type Rival = { name: string; /** Seconds per lap's worth of distance. */ lapSeconds: number; offset: number; phase: number; s: number; finished: number | null }

export type State = {
  circuit: CircuitId
  seed: string
  tick: number
  /** Distance along the lap, negative while behind the line on the grid. */
  s: number
  v: number
  lat: number
  tyre: number
  boosts: number
  boostTicks: number
  lapStart: number
  lapTimes: number[]
  rivals: Rival[]
  status: 'grid' | 'racing' | 'finished'
  finishTick: number | null
  position: number | null
  /** True on a tick where the car arrived too fast for a corner and slid. */
  slid: boolean
}

const NAMES = ['Lumen', 'Vector', 'Orbit']

/** Lap times of the reference driver (see autopilot.ts), in seconds. A test keeps these honest. */
export const REFERENCE_LAP: Record<CircuitId, number> = { harbour: 18.75, ridge: 18.52, peak: 20.05 }

export function newRace(seed: string, circuit: CircuitId): State {
  const random = createRandom(`${seed}:${circuit}:race`)
  const [lo, hi] = CIRCUITS[circuit].skill
  const slot = Math.floor(random() * 4)
  const ref = REFERENCE_LAP[circuit]
  const order = NAMES.map((n) => ({ n, w: random() })).sort((a, b) => a.w - b.w)
  const slots = [0, 1, 2, 3].filter((i) => i !== slot)
  const rivals: Rival[] = order.map((o, i) => ({
    name: o.n,
    lapSeconds: ref / (lo + (hi - lo) * random()),
    offset: slots[i] * 4,
    phase: random() * Math.PI * 2,
    s: -slots[i] * 4,
    finished: null,
  }))
  return {
    circuit, seed, tick: 0, s: -slot * 4, v: 0, lat: 0, tyre: 100, boosts: BOOSTS, boostTicks: 0,
    lapStart: GRID_TICKS, lapTimes: [], rivals, status: 'grid', finishTick: null, position: null, slid: false,
  }
}

export const lapOf = (s: number, t: Track) => Math.max(0, Math.floor(s / t.length))

/** One tick of the race. A finished race is returned unchanged. */
export function step(state: State, input: Input): State {
  if (state.status === 'finished') return state
  const track = buildTrack(state.circuit)
  const tick = state.tick + 1
  const go = tick > GRID_TICKS
  const raceTick = Math.max(0, tick - GRID_TICKS)
  const total = LAPS * track.length

  const rivals = state.rivals.map((r) => {
    if (!go || r.finished !== null) return r
    const pace = track.length / (r.lapSeconds / DT)
    const s = -r.offset + pace * raceTick + 1.1 * Math.sin(r.phase + raceTick * 0.045)
    return s >= total ? { ...r, s: total, finished: tick } : { ...r, s }
  })

  let { s, v, lat, tyre, boosts, boostTicks } = state
  let slid = false
  if (go) {
    lat = Math.max(-1, Math.min(1, lat + input.steer * LAT_RATE * DT))
    if (input.boost && boosts > 0 && boostTicks === 0) {
      boosts -= 1
      boostTicks = BOOST_TICKS
    }
    const boosting = boostTicks > 0
    const top = V_TOP * (0.9 + 0.1 * (tyre / 100)) * (boosting ? BOOST_SPEED : 1)
    const k = curvatureAt(track, s)
    const limit = cornerLimit(k, lat, tyre)
    if (input.brake) v = Math.max(3, v - BRAKE * DT)
    else if (v < top) v = Math.min(top, v + ACCEL * (boosting ? 3 : 1) * DT)
    else if (v > top) v = Math.max(top, v - DECAY * DT)
    if (boosting) boostTicks -= 1
    if (v > limit) {
      // A slide costs more than braking in time would have: the car ends up slower than the corner allows.
      const excess = v - limit
      v = Math.max(3, limit - excess * 1.5)
      tyre = Math.max(0, tyre - excess * 1.0)
      slid = excess > 0.4
    }
    s += v * DT * lineGain(k, lat)
  }

  let lapTimes = state.lapTimes
  let lapStart = state.lapStart
  if (lapOf(s, track) > lapOf(state.s, track) && s < total) {
    lapTimes = [...lapTimes, (tick - lapStart) * DT]
    lapStart = tick
  }
  const next: State = { ...state, tick, s, v, lat, tyre, boosts, boostTicks, rivals, lapTimes, lapStart, slid, status: go ? 'racing' : 'grid' }
  if (s >= total) {
    const ahead = rivals.filter((r) => r.finished !== null).length
    return { ...next, s: total, status: 'finished', finishTick: tick, position: ahead + 1, lapTimes: [...lapTimes, (tick - lapStart) * DT] }
  }
  return next
}

/** Current race order, best first: the player is the string 'you'. */
export function standings(state: State): string[] {
  const entries = [{ name: 'you', s: state.s, done: state.finishTick }, ...state.rivals.map((r) => ({ name: r.name, s: r.s, done: r.finished }))]
  return entries
    .sort((a, b) => (a.done !== null && b.done !== null ? a.done - b.done : a.done !== null ? -1 : b.done !== null ? 1 : b.s - a.s))
    .map((e) => e.name)
}

const POINTS = [500, 300, 180, 100]
/** Score for a finished race: finishing place, plus what is left of the tyres and boosts. */
export function raceScore(state: State): number {
  if (state.position === null) return 0
  return POINTS[state.position - 1] + Math.round(state.tyre * 2) + state.boosts * 20
}

export const bestLap = (state: State) => (state.lapTimes.length ? Math.min(...state.lapTimes) : null)
