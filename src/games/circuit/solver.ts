import { LAYERS, canReach, toggle, type State } from './rules'

/** Before each beat, flips every switch a spark is about to cross so that it can still reach a port of its colour. Plays a perfect game; used by tests to prove every seed can be won. */
export function autopilot(s: State): State {
  let next = s
  for (const sp of s.sparks) {
    if (sp.col < 1 || sp.col > LAYERS) continue
    const layer = sp.col - 1
    const d = next.shift[layer][sp.lane]
    const straightOk = canReach(next.shift, next.ports, sp.col + 1, sp.lane, sp.colour)
    const wantOn = !straightOk && d !== 0
    if (next.on[layer][sp.lane] !== wantOn) next = toggle(next, layer, sp.lane)
  }
  return next
}
