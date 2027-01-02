/**
 * Comet Caravan: haul cargo between the outposts of a small star cluster and pay off your freighter's loan before the
 * days run out. Trading happens at outposts; every jump along a lane is a short flight where raider flak rings and
 * rocks have to be dodged and drifting crystals can be grabbed.
 *
 * Pure rules with no React or browser APIs. The state is plain data (no functions), so a voyage can be saved and
 * resumed: every random draw comes from a generator keyed by the seed and the moment it is for. The flight field is
 * FW wide and FH tall, y grows downward, times are in ms.
 */
import { createRandom, shuffle } from '../../lib/rng'

export const GOODS = ['ice', 'ore', 'spice', 'relics'] as const
export type Good = (typeof GOODS)[number]
export const GOOD_NAME: Record<Good, string> = { ice: 'Ice', ore: 'Ore', spice: 'Spice', relics: 'Relics' }
export const BASE_PRICE: Record<Good, number> = { ice: 18, ore: 32, spice: 56, relics: 104 }

export const DAYS = 24
export const LOAN = 2000
export const START_CREDITS = 300
export const POD_SIZE = 6
export const START_PODS = 2
export const MAX_PODS = 6
/** What it costs to restore the next pod, indexed by how many already work. */
export const POD_COST = [0, 0, 150, 240, 360, 520]
export const TANK_STEPS = [5, 8, 11]
export const TANK_COST = [130, 230]
export const HULL_STEPS = [4, 5, 6]
export const HULL_COST = [150, 260]
export const START_HULL = 3
export const SCANNER_COST = 200
export const FUEL_PRICE = 11
export const PATCH_PRICE = 28

export const MAP_W = 100
export const MAP_H = 80
export const FW = 100
export const FH = 125
export const SHIP_Y = 110
export const SHIP_R = 3.6
export const SHIP_SPEED = 0.08
const WARN = [0, 1250, 1100, 950]
const BURST = 260
const SAFE_AFTER_HIT = 900

export type Kind = 'ice' | 'forge' | 'garden' | 'ruin' | 'hub'
export const KIND_NAME: Record<Kind, string> = { ice: 'Ice moon', forge: 'Forge', garden: 'Garden dome', ruin: 'Old ruin', hub: 'Trade hub' }
const MAKES: Record<Kind, Good[]> = { ice: ['ice'], forge: ['ore'], garden: ['spice'], ruin: ['relics'], hub: [] }
const WANTS: Record<Kind, Good[]> = { ice: ['spice', 'relics'], forge: ['ice', 'relics'], garden: ['ore', 'ice'], ruin: ['spice', 'ore'], hub: ['relics', 'ore'] }

export type Outpost = { name: string; kind: Kind; x: number; y: number; makes: Good[]; wants: Good[]; fuel: number; phase: number }
export type Lane = { a: number; b: number; days: 1 | 2; fuel: number; danger: 1 | 2 | 3 }
export type Prices = Record<Good, number>
export type Cargo = Record<Good, number>

export type ObjKind = 'flak' | 'rock' | 'ice' | 'ore' | 'scrap'
export type Obj = { id: number; kind: ObjKind; x: number; y: number; r: number; vy: number; born: number; burst?: number; done?: boolean }
export type Flight = {
  lane: number
  to: number
  t: number
  length: number
  x: number
  safe: number
  objs: Obj[]
  next: number
  hits: number
  grabbed: { ice: number; ore: number; scrap: number }
  /** Short-lived notes drawn over the field: "+1 ice", "Hold full", a hit. */
  pops: { id: number; text: string; x: number; y: number; at: number }[]
}

export type Result = 'paid' | 'wrecked' | 'time' | null
export type Voyage = {
  seed: string
  status: 'ready' | 'port' | 'flight' | 'over'
  day: number
  credits: number
  debt: number
  cargo: Cargo
  pods: number
  tank: number
  fuel: number
  hull: number
  hullMax: number
  scanner: boolean
  at: number
  outposts: Outpost[]
  lanes: Lane[]
  /** Market pressure per outpost and good: selling pushes it up (the price falls), buying pulls it down. */
  pressure: number[][]
  /** The prices you last saw at each outpost, and the day you saw them. */
  seen: ({ day: number; prices: Prices } | null)[]
  flight: Flight | null
  result: Result
  stats: { trades: number; hits: number; grabbed: number; jumps: number; profit: number }
}

const noCargo = (): Cargo => ({ ice: 0, ore: 0, spice: 0, relics: 0 })
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y)

const FIRST = ['Vesk', 'Orrin', 'Tamsa', 'Kello', 'Nyra', 'Brask', 'Ulo', 'Pelle', 'Zari', 'Hadda', 'Quill', 'Marro', 'Sable', 'Ivo', 'Dunra', 'Lumo']
const SECOND = ['Reach', 'Drift', 'Hollow', 'Spire', 'Yard', 'Gate', 'Rest', 'Well', 'Landing', 'Rock', 'Harbor', 'Cross']

/** Lays out the cluster for a seed: seven outposts, lanes between neighbours, nothing else. */
export function makeCluster(seed: string): { outposts: Outpost[]; lanes: Lane[]; home: number } {
  const r = createRandom(`caravan:${seed}:map`)
  const kinds = shuffle<Kind>(['hub', 'ice', 'forge', 'garden', 'ruin', 'ice', 'forge'], r)
  const firsts = shuffle(FIRST, r)
  const seconds = shuffle(SECOND, r)
  const spots: { x: number; y: number }[] = []
  for (let tries = 0; spots.length < kinds.length && tries < 4000; tries++) {
    const p = { x: 10 + r() * (MAP_W - 20), y: 10 + r() * (MAP_H - 20) }
    const gap = tries < 2500 ? 24 : 18
    if (spots.every((q) => dist(p, q) >= gap)) spots.push(p)
  }
  // A fallback ring, only if the random layout could not fit them all.
  while (spots.length < kinds.length) {
    const a = (spots.length / kinds.length) * Math.PI * 2
    spots.push({ x: MAP_W / 2 + Math.cos(a) * 36, y: MAP_H / 2 + Math.sin(a) * 28 })
  }
  const outposts: Outpost[] = kinds.map((kind, i) => ({
    name: `${firsts[i]} ${seconds[i]}`,
    kind,
    x: Math.round(spots[i].x * 10) / 10,
    y: Math.round(spots[i].y * 10) / 10,
    makes: MAKES[kind],
    wants: WANTS[kind],
    fuel: kind === 'hub' ? 0.8 : kind === 'ruin' ? 1.35 : 0.95 + r() * 0.2,
    phase: r() * Math.PI * 2,
  }))

  // Join them with the shortest lanes that connect everything, then a few more short ones for choice.
  const key = (a: number, b: number) => (a < b ? `${a}-${b}` : `${b}-${a}`)
  const pairs = new Set<string>()
  const joined = [0]
  while (joined.length < outposts.length) {
    let best: [number, number, number] = [0, 0, Infinity]
    for (const a of joined)
      for (let b = 0; b < outposts.length; b++) if (!joined.includes(b) && dist(outposts[a], outposts[b]) < best[2]) best = [a, b, dist(outposts[a], outposts[b])]
    pairs.add(key(best[0], best[1]))
    joined.push(best[1])
  }
  const degree = (i: number) => [...pairs].filter((p) => p.split('-').map(Number).includes(i)).length
  for (let a = 0; a < outposts.length; a++) {
    const near = outposts.map((_, b) => b).filter((b) => b !== a).sort((p, q) => dist(outposts[a], outposts[p]) - dist(outposts[a], outposts[q]))
    for (const b of near.slice(0, 3)) if (degree(a) < 3 && degree(b) < 4 && dist(outposts[a], outposts[b]) < 46) pairs.add(key(a, b))
  }
  const lanes: Lane[] = [...pairs].sort().map((p) => {
    const [a, b] = p.split('-').map(Number)
    const d = dist(outposts[a], outposts[b])
    const ruin = outposts[a].kind === 'ruin' || outposts[b].kind === 'ruin'
    const danger = clamp(1 + (ruin ? 1 : 0) + (r() < 0.35 ? 1 : 0) + (d > 40 ? 1 : 0), 1, 3) as 1 | 2 | 3
    return { a, b, days: d < 30 ? 1 : 2, fuel: d < 24 ? 1 : d < 38 ? 2 : 3, danger }
  })
  const home = kinds.indexOf('hub')
  return { outposts, lanes, home }
}

export function newVoyage(seed: string): Voyage {
  const { outposts, lanes, home } = makeCluster(seed)
  const v: Voyage = {
    seed,
    status: 'ready',
    day: 0,
    credits: START_CREDITS,
    debt: LOAN,
    cargo: noCargo(),
    pods: START_PODS,
    tank: TANK_STEPS[0],
    fuel: 3,
    hull: START_HULL,
    hullMax: HULL_STEPS[0],
    scanner: false,
    at: home,
    outposts,
    lanes,
    pressure: outposts.map(() => GOODS.map(() => 0)),
    seen: outposts.map(() => null),
    flight: null,
    result: null,
    stats: { trades: 0, hits: 0, grabbed: 0, jumps: 0, profit: 0 },
  }
  return note(v)
}

export const start = (v: Voyage): Voyage => (v.status === 'ready' ? { ...v, status: 'port' } : v)

/** Remembers the prices at the outpost you are at. */
function note(v: Voyage): Voyage {
  const seen = [...v.seen]
  seen[v.at] = { day: v.day, prices: pricesAt(v, v.at) }
  return { ...v, seen }
}

/** The market's middle price for a good at an outpost today. You buy a little above it and sell a little below. */
export function midPrice(v: Pick<Voyage, 'seed' | 'day' | 'outposts' | 'pressure'>, at: number, good: Good): number {
  const o = v.outposts[at]
  const g = GOODS.indexOf(good)
  const mult = o.makes.includes(good) ? 0.55 : o.wants.includes(good) ? 1.68 : 1
  // A slow swell per outpost and good, plus a small daily wobble, both fixed by the seed.
  const wobble = createRandom(`caravan:${v.seed}:price:${at}:${g}:${v.day}`)() - 0.5
  const swell = Math.sin(o.phase + g * 1.7 + v.day * 0.55) * 0.16
  const p = BASE_PRICE[good] * mult * (1 + swell + wobble * 0.08) * (1 - v.pressure[at][g])
  return Math.max(2, p)
}

export const buyPrice = (v: Voyage, at: number, good: Good) => Math.max(3, Math.round(midPrice(v, at, good) * 1.05))
export const sellPrice = (v: Voyage, at: number, good: Good) => Math.max(1, Math.round(midPrice(v, at, good) * 0.95))
export function pricesAt(v: Voyage, at: number): Prices {
  return Object.fromEntries(GOODS.map((g) => [g, sellPrice(v, at, g)])) as Prices
}

export const capacity = (v: Voyage) => v.pods * POD_SIZE
export const held = (v: Voyage) => GOODS.reduce((n, g) => n + v.cargo[g], 0)
export const room = (v: Voyage) => capacity(v) - held(v)
export const fuelPrice = (v: Voyage) => Math.round(FUEL_PRICE * v.outposts[v.at].fuel)
export const patchPrice = (v: Voyage) => Math.round(PATCH_PRICE * (v.outposts[v.at].kind === 'hub' ? 0.8 : 1))

const PUSH = 0.037
function press(v: Voyage, good: Good, by: number): number[][] {
  const g = GOODS.indexOf(good)
  return v.pressure.map((row, i) => (i === v.at ? row.map((p, j) => (j === g ? clamp(p + by, -0.45, 0.6) : p)) : row))
}

export function buy(v: Voyage, good: Good, count = 1): Voyage {
  let s = v
  for (let i = 0; i < count; i++) {
    const price = buyPrice(s, s.at, good)
    if (s.status !== 'port' || room(s) < 1 || s.credits < price) break
    s = { ...s, credits: s.credits - price, cargo: { ...s.cargo, [good]: s.cargo[good] + 1 }, pressure: press(s, good, -PUSH), stats: { ...s.stats, trades: s.stats.trades + 1, profit: s.stats.profit - price } }
  }
  return s === v ? v : note(s)
}

export function sell(v: Voyage, good: Good, count = 1): Voyage {
  let s = v
  for (let i = 0; i < count; i++) {
    if (s.status !== 'port' || s.cargo[good] < 1) break
    const price = sellPrice(s, s.at, good)
    s = { ...s, credits: s.credits + price, cargo: { ...s.cargo, [good]: s.cargo[good] - 1 }, pressure: press(s, good, PUSH), stats: { ...s.stats, trades: s.stats.trades + 1, profit: s.stats.profit + price } }
  }
  return s === v ? v : note(s)
}

/** How many of a good you can buy here right now, limited by room and credits. */
export function canBuy(v: Voyage, good: Good): number {
  let s = v
  let n = 0
  while (n < 60) {
    const next = buy(s, good)
    if (next === s) break
    s = next
    n++
  }
  return n
}

export type Upgrade = 'fuel' | 'fill' | 'patch' | 'pod' | 'tank' | 'hull' | 'scanner'
export function upgradeCost(v: Voyage, u: Upgrade): number | null {
  switch (u) {
    case 'fuel':
      return v.fuel < v.tank ? fuelPrice(v) : null
    case 'fill':
      return v.fuel < v.tank ? fuelPrice(v) * (v.tank - v.fuel) : null
    case 'patch':
      return v.hull < v.hullMax ? patchPrice(v) : null
    case 'pod':
      return v.pods < MAX_PODS ? POD_COST[v.pods] : null
    case 'tank': {
      const i = TANK_STEPS.indexOf(v.tank)
      return i < TANK_COST.length ? TANK_COST[i] : null
    }
    case 'hull': {
      const i = HULL_STEPS.indexOf(v.hullMax)
      return i < HULL_COST.length ? HULL_COST[i] : null
    }
    case 'scanner':
      return v.scanner ? null : SCANNER_COST
  }
}

export function upgrade(v: Voyage, u: Upgrade): Voyage {
  const cost = upgradeCost(v, u)
  if (v.status !== 'port' || cost === null || v.credits < cost) return v
  const paid = { ...v, credits: v.credits - cost }
  switch (u) {
    case 'fuel':
      return { ...paid, fuel: v.fuel + 1 }
    case 'fill':
      return { ...paid, fuel: v.tank }
    case 'patch':
      return { ...paid, hull: v.hull + 1 }
    case 'pod':
      return { ...paid, pods: v.pods + 1 }
    case 'tank':
      return { ...paid, tank: TANK_STEPS[TANK_STEPS.indexOf(v.tank) + 1] }
    case 'hull':
      return { ...paid, hullMax: HULL_STEPS[HULL_STEPS.indexOf(v.hullMax) + 1], hull: v.hull + 1 }
    case 'scanner':
      return { ...paid, scanner: true }
  }
}

/** Pays up to `amount` toward the loan. Clearing it ends the voyage as a win. */
export function pay(v: Voyage, amount = Infinity): Voyage {
  const paid = Math.floor(Math.min(amount, v.credits, v.debt))
  if (v.status !== 'port' || paid <= 0) return v
  const debt = v.debt - paid
  return { ...v, credits: v.credits - paid, debt, ...(debt === 0 ? { status: 'over' as const, result: 'paid' as const } : {}) }
}

export const lanesFrom = (v: Voyage, at = v.at) => v.lanes.map((l, i) => ({ ...l, i, to: l.a === at ? l.b : l.a })).filter((l) => l.a === at || l.b === at)

export type Blocked = 'days' | 'fuel' | null
export function laneBlock(v: Voyage, lane: number): Blocked {
  const l = v.lanes[lane]
  if (v.day + l.days > DAYS) return 'days'
  if (v.fuel < l.fuel) return 'fuel'
  return null
}

/** Everything in the hold, sold here at today's prices. */
export const sellAll = (v: Voyage): Voyage => GOODS.reduce((s, g) => sell(s, g, s.cargo[g]), v)

/** True when no lane can be flown, even after selling the cargo and buying fuel: all that's left is to end the voyage. */
export function stuck(v: Voyage): boolean {
  const credits = sellAll(v).credits
  return lanesFrom(v).every((l) => {
    const b = laneBlock(v, l.i)
    if (b === 'days') return true
    if (b === 'fuel') return Math.min(v.tank, v.fuel + Math.floor(credits / fuelPrice(v))) < l.fuel
    return false
  })
}

/** Settles up and ends the voyage: the cargo is sold, and every credit goes to the loan. */
export function endVoyage(v: Voyage): Voyage {
  if (v.status !== 'port') return v
  const s = pay(sellAll(v))
  return s.status === 'over' ? s : { ...s, status: 'over', result: 'time' }
}

export function launch(v: Voyage, lane: number): Voyage {
  const l = v.lanes[lane]
  if (v.status !== 'port' || !l || (l.a !== v.at && l.b !== v.at) || laneBlock(v, lane)) return v
  const length = 8500 + (l.days - 1) * 2500
  const flight: Flight = { lane, to: l.a === v.at ? l.b : l.a, t: 0, length, x: FW / 2, safe: 0, objs: [], next: 0, hits: 0, grabbed: { ice: 0, ore: 0, scrap: 0 }, pops: [] }
  return { ...v, status: 'flight', fuel: v.fuel - l.fuel, flight }
}

export type Spawn = { at: number; kind: ObjKind; aim: boolean; x: number; y: number; r: number; vy: number }

let planned: { key: string; plan: Spawn[] } | null = null

/** Everything that appears during a flight, in time order. Fixed by the seed, the day and the lane. */
export function flightPlan(v: Pick<Voyage, 'seed' | 'day' | 'lanes'>, lane: number, length: number): Spawn[] {
  const l = v.lanes[lane]
  const key = `${v.seed}:${v.day}:${lane}:${l.danger}:${length}`
  if (planned?.key === key) return planned.plan
  const plan = makePlan(v, lane, length)
  planned = { key, plan }
  return plan
}

function makePlan(v: Pick<Voyage, 'seed' | 'day' | 'lanes'>, lane: number, length: number): Spawn[] {
  const l = v.lanes[lane]
  const r = createRandom(`caravan:${v.seed}:flight:${v.day}:${lane}`)
  const out: Spawn[] = []
  const gap = [0, 1700, 1300, 1000][l.danger]
  for (let t = 900 + r() * 400; t < length - 1600; t += gap * (0.7 + r() * 0.6)) {
    const aim = r() < 0.55
    out.push({ at: t, kind: 'flak', aim, x: aim ? (r() - 0.5) * 10 : 10 + r() * (FW - 20), y: SHIP_Y + (r() - 0.5) * 14, r: 8 + r() * 3 + l.danger * 0.5, vy: 0 })
  }
  if (l.danger > 1) for (let t = 1400 + r() * 800; t < length - 2200; t += (l.danger === 3 ? 1600 : 2300) * (0.7 + r() * 0.6)) out.push({ at: t, kind: 'rock', aim: false, x: 8 + r() * (FW - 16), y: -8, r: 3.2 + r() * 2.6, vy: 0.04 + r() * 0.02 })
  for (let t = 700 + r() * 500; t < length - 2400; t += 1250 * (0.7 + r() * 0.6)) {
    const roll = r()
    out.push({ at: t, kind: roll < 0.42 ? 'ice' : roll < 0.78 ? 'ore' : 'scrap', aim: false, x: 8 + r() * (FW - 16), y: -6, r: 3, vy: 0.032 + r() * 0.01 })
  }
  return out.sort((a, b) => a.at - b.at)
}

/** Which way to move the ship this frame: a target x from the pointer, or -1/0/1 from the keys. */
export type Steer = { target: number | null; keys: number }

/** Advances a flight by dt ms. Arrives, or ends the voyage when the hull gives out. */
export function step(v: Voyage, dt: number, steer: Steer = { target: null, keys: 0 }): Voyage {
  if (v.status !== 'flight' || !v.flight) return v
  const f = v.flight
  const plan = flightPlan(v, f.lane, f.length)
  const t = f.t + dt
  let x = f.x
  const reach = SHIP_SPEED * dt
  if (steer.keys) x += steer.keys * reach
  else if (steer.target !== null) x += clamp(steer.target - x, -reach, reach)
  x = clamp(x, 5, FW - 5)

  let objs = f.objs
  let next = f.next
  const born: Obj[] = []
  while (next < plan.length && plan[next].at <= t) {
    const s = plan[next]
    born.push({ id: next, kind: s.kind, x: s.aim ? clamp(x + s.x, 8, FW - 8) : s.x, y: s.y, r: s.r, vy: s.vy, born: s.at, ...(s.kind === 'flak' ? { burst: s.at + WARN[v.lanes[f.lane].danger] } : {}) })
    next++
  }
  if (born.length) objs = [...objs, ...born]

  let hull = v.hull
  let hits = f.hits
  let safe = Math.max(0, f.safe - dt)
  let cargo = v.cargo
  let credits = v.credits
  const grabbed = { ...f.grabbed }
  let pops = f.pops.filter((p) => t - p.at < 900)
  const ship = { x, y: SHIP_Y }
  objs = objs
    .map((o) => {
      if (o.done) return o
      if (o.kind === 'flak') {
        if (t >= o.burst! && f.t < o.burst!) {
          if (dist(o, ship) < o.r + SHIP_R * 0.5 && safe === 0) {
            hull--
            hits++
            safe = SAFE_AFTER_HIT
            pops = [...pops, { id: o.id, text: 'Hit!', x, y: SHIP_Y - 8, at: t }]
          }
        }
        return t > o.burst! + BURST ? { ...o, done: true } : o
      }
      const y = o.y + o.vy * dt
      const moved = { ...o, y }
      if (y - o.r > FH) return { ...moved, done: true }
      if (dist(moved, ship) < o.r + SHIP_R) {
        if (o.kind === 'rock') {
          if (safe > 0) return moved
          hull--
          hits++
          safe = SAFE_AFTER_HIT
          pops = [...pops, { id: o.id, text: 'Hit!', x, y: SHIP_Y - 8, at: t }]
          return { ...moved, done: true }
        }
        if (o.kind === 'scrap') {
          const gain = 12 + (o.id % 4) * 5
          credits += gain
          grabbed.scrap++
          pops = [...pops, { id: o.id, text: `+${gain}`, x: o.x, y: o.y, at: t }]
        } else if (GOODS.reduce((n, g) => n + cargo[g], 0) < capacity(v)) {
          cargo = { ...cargo, [o.kind]: cargo[o.kind] + 1 }
          grabbed[o.kind]++
          pops = [...pops, { id: o.id, text: `+1 ${GOOD_NAME[o.kind].toLowerCase()}`, x: o.x, y: o.y, at: t }]
        } else pops = [...pops, { id: o.id, text: 'Hold full', x: o.x, y: o.y, at: t }]
        return { ...moved, done: true }
      }
      return moved
    })
    .filter((o) => !o.done || (o.kind === 'flak' && t <= o.burst! + BURST))

  const flight: Flight = { ...f, t, x, safe, objs, next, hits, grabbed, pops }
  const stats = { ...v.stats, hits: v.stats.hits + (hits - f.hits), grabbed: v.stats.grabbed + (grabbed.ice + grabbed.ore + grabbed.scrap) - (f.grabbed.ice + f.grabbed.ore + f.grabbed.scrap) }
  if (hull <= 0) return { ...v, hull: 0, cargo: noCargo(), credits, flight, stats, status: 'over', result: 'wrecked' }
  if (t >= f.length) return arrive({ ...v, hull, cargo, credits, flight, stats })
  return { ...v, hull, cargo, credits, flight, stats }
}

function arrive(v: Voyage): Voyage {
  const f = v.flight!
  const lane = v.lanes[f.lane]
  // Markets settle back toward normal while you travel.
  const ease = Math.pow(0.55, lane.days)
  const pressure = v.pressure.map((row) => row.map((p) => Math.round(p * ease * 1000) / 1000))
  return note({ ...v, status: 'port', at: f.to, day: v.day + lane.days, flight: null, pressure, stats: { ...v.stats, jumps: v.stats.jumps + 1 } })
}

export const daysLeft = (v: Voyage) => DAYS - v.day
export const won = (v: Voyage) => v.result === 'paid'
/** Won: the loan plus what's left plus a bonus for spare days. Otherwise: what you managed to pay back. */
export const scoreFor = (v: Voyage) => (won(v) ? LOAN + v.credits + daysLeft(v) * 40 : LOAN - v.debt)

/** The live prices at a neighbouring outpost, if the scanner is fitted, else what you saw there last. */
export function knownPrices(v: Voyage, at: number): { prices: Prices; day: number | null } | null {
  if (at === v.at) return { prices: pricesAt(v, at), day: null }
  if (v.scanner && lanesFrom(v).some((l) => l.to === at)) return { prices: pricesAt(v, at), day: null }
  const s = v.seen[at]
  return s ? { prices: s.prices, day: s.day } : null
}
