/**
 * A careful computer captain, used by the tests to check that Comet Caravan can be won and is not a walkover.
 * It knows today's prices everywhere nearby (as if it had the scanner) and dodges by looking a second ahead.
 */
import { GOODS, FW, SHIP_Y, SHIP_SPEED as SPEED, buy, buyPrice, lanesFrom, laneBlock, launch, pay, room, sell, sellPrice, step, upgrade, upgradeCost, fuelPrice, type Good, type Voyage } from './rules'

/** Where a pilot who looks ahead would steer: it tries each spot, follows the ship there over the next second and a half, and avoids flak that would burst on it and rocks that would land on it. */
export function pilot(v: Voyage): number {
  const f = v.flight!
  let best = f.x
  let bestCost = Infinity
  for (let cx = 6; cx <= FW - 6; cx += 4) {
    let cost = Math.abs(cx - f.x) * 0.01 + Math.abs(cx - FW / 2) * 0.005
    const got = new Set<number>()
    for (let dt = 0; dt <= 1500; dt += 100) {
      const x = f.x + Math.sign(cx - f.x) * Math.min(Math.abs(cx - f.x), SPEED * dt)
      const t = f.t + dt
      for (const o of f.objs) {
        if (o.done) continue
        if (o.kind === 'flak') {
          if (o.burst! >= t && o.burst! < t + 100 && Math.hypot(x - o.x, SHIP_Y - o.y) < o.r + 3) cost += 40
        } else {
          const y = o.y + o.vy * dt
          const near = Math.hypot(x - o.x, SHIP_Y - y) < o.r + 4.5
          if (near && o.kind === 'rock') cost += 25
          else if (near && dt < 900 && !got.has(o.id)) {
            got.add(o.id)
            cost -= 3
          }
        }
      }
    }
    if (cost < bestCost) {
      bestCost = cost
      best = cx
    }
  }
  return best
}

/** Flies the current flight to its end, steering with `pilot` (or not at all). */
export function fly(v: Voyage, steer = true): Voyage {
  let s = v
  for (let i = 0; i < 2000 && s.status === 'flight'; i++) s = step(s, 16, { target: steer ? pilot(s) : null, keys: 0 })
  return s
}

/** One turn in port for the careful captain: sell, pay if it can, patch, upgrade, then pick a lane and load for it. */
export function portTurn(v: Voyage): Voyage | 'stay' {
  let s = v
  for (const g of GOODS) s = sell(s, g, 99)
  s = pay(s, s.credits >= s.debt ? Infinity : 0)
  if (s.status !== 'port') return s
  while (s.hull < 3 && upgradeCost(s, 'patch') !== null && s.credits >= upgradeCost(s, 'patch')! + 40) s = upgrade(s, 'patch')
  const pod = upgradeCost(s, 'pod')
  if (pod !== null && s.credits >= pod + 160 && s.day < 17) s = upgrade(s, 'pod')
  const tank = upgradeCost(s, 'tank')
  if (tank !== null && s.pods >= 4 && s.credits >= tank + 300 && s.day < 14) s = upgrade(s, 'tank')

  let plan: { lane: number; good: Good | null; value: number } | null = null
  for (const l of lanesFrom(s)) {
    if (laneBlock(s, l.i) === 'days') continue
    const fuelNeed = Math.max(0, l.fuel - s.fuel)
    const fuelCost = fuelNeed * fuelPrice(s)
    if (fuelNeed > s.tank - s.fuel || fuelCost > s.credits) continue
    let good: Good | null = null
    let gain = 0
    for (const g of GOODS) {
      const margin = sellPrice(s, l.to, g) * 0.85 - buyPrice(s, s.at, g)
      const n = Math.min(room(s), Math.floor((s.credits - fuelCost) / buyPrice(s, s.at, g)))
      if (margin * n > gain) {
        gain = margin * n
        good = g
      }
    }
    const value = (gain - fuelCost - l.danger * 20) / l.days
    if (!plan || value > plan.value) plan = { lane: l.i, good, value }
  }
  if (!plan) return 'stay'
  while (laneBlock(s, plan.lane) === 'fuel') {
    const next = upgrade(s, 'fuel')
    if (next === s) return 'stay'
    s = next
  }
  if (plan.good) s = buy(s, plan.good, 99)
  return launch(s, plan.lane)
}

/** Plays a whole voyage with the careful captain. */
export function playVoyage(v: Voyage, steer = true): Voyage {
  let s = v.status === 'ready' ? { ...v, status: 'port' as const } : v
  for (let turn = 0; turn < 60 && s.status !== 'over'; turn++) {
    if (s.status === 'port') {
      const next = portTurn(s)
      if (next === 'stay') return { ...pay(s), status: 'over', result: s.debt === 0 ? 'paid' : 'time' }
      s = next
    }
    if (s.status === 'flight') s = fly(s, steer)
  }
  return s.status === 'port' ? { ...pay(s), status: 'over', result: pay(s).debt === 0 ? 'paid' : 'time' } : s
}
