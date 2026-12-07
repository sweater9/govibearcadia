import { NO_INPUT, buildTrack, cornerLimit, curvatureAt, grip, lineGain, newRace, step, V_TOP, type CircuitId, type Input, type State } from './rules'

/**
 * The reference driver. It is used by the tests to prove that every race can be won, and its lap time
 * sets the pace of the computer cars. It is not shown to the player.
 */

const BRAKE = 18
const LOOK = 36
const STEP = 1.5

/** The sideways offset that carries the most road per second through a bend of curvature k. */
export function bestLine(k: number, tyre: number): number {
  let best = 0
  let rate = -1
  for (let lat = -1; lat <= 1.001; lat += 0.25) {
    const r = Math.min(V_TOP, cornerLimit(k, lat, tyre)) * lineGain(k, lat)
    if (r > rate + 1e-9) {
      rate = r
      best = lat
    }
  }
  return best
}

export function drive(state: State): Input {
  const track = buildTrack(state.circuit)
  // Steer towards the best line a little way ahead, so the car is in place before the bend.
  const kAhead = curvatureAt(track, state.s + 5)
  const aim = Math.abs(kAhead) < 0.04 ? 0 : bestLine(kAhead, state.tyre)
  const steer = state.lat < aim - 0.06 ? 1 : state.lat > aim + 0.06 ? -1 : 0
  // Brake if the car cannot slow down in time for any bend ahead.
  let brake = false
  // Judge the speed the car would have after one more tick of acceleration, so it lifts before crossing a limit.
  const vNext = state.v + (state.boostTicks > 0 ? 21 : 7) * 0.05
  for (let d = 0; d <= LOOK && !brake; d += STEP) {
    const k = curvatureAt(track, state.s + d)
    // Brake for the worse of where the car is and where it is heading, so a late move across the road never causes a slide.
    const limit = Math.min(cornerLimit(k, bestLine(k, state.tyre), state.tyre), cornerLimit(k, state.lat, state.tyre))
    if (vNext * vNext > limit * limit + 2 * BRAKE * d * 0.85) brake = true
  }
  // Spend a boost on a straight, once up to speed.
  let straight = true
  for (let d = 0; d <= 24; d += STEP) if (Math.abs(curvatureAt(track, state.s + d)) > 0.03) straight = false
  const boost = !brake && straight && state.boosts > 0 && state.boostTicks === 0 && state.v > V_TOP * 0.9 * grip(state.tyre)
  return { steer: steer as Input['steer'], brake, boost }
}

/** Drive a whole race with the reference driver (or with no input at all) and return the final state. */
export function runRace(seed: string, circuit: CircuitId, driver: (s: State) => Input = drive, limit = 20000): State {
  let s = newRace(seed, circuit)
  for (let i = 0; i < limit && s.status !== 'finished'; i++) s = step(s, driver(s))
  return s
}

/** The reference driver's steady lap time in seconds: the mean of laps 2 and 3, leaving out the standing start. */
export function measureLap(circuit: CircuitId): number {
  const { lapTimes } = runRace('measure', circuit)
  return (lapTimes[1] + lapTimes[2]) / 2
}

export { NO_INPUT }
