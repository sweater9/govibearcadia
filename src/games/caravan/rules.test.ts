import { describe, expect, it } from 'vitest'
import {
  DAYS, FW, GOODS, LOAN, MAX_PODS, POD_SIZE, SHIP_Y, START_CREDITS, buy, buyPrice, capacity, endVoyage, flightPlan, held, knownPrices, laneBlock, lanesFrom, launch,
  makeCluster, newVoyage, pay, scoreFor, sell, sellPrice, start, step, stuck, upgrade, upgradeCost, type Voyage,
} from './rules'
import { fly, playVoyage } from './bot'

const port = (seed = 't') => start(newVoyage(seed))

describe('the cluster', () => {
  it('is the same for the same seed and different for another', () => {
    expect(makeCluster('a')).toEqual(makeCluster('a'))
    expect(makeCluster('a').outposts.map((o) => o.name)).not.toEqual(makeCluster('b').outposts.map((o) => o.name))
  })

  it('always joins every outpost, with a trade hub to start from and every good made somewhere', () => {
    for (let i = 0; i < 80; i++) {
      const { outposts, lanes, home } = makeCluster(`c${i}`)
      expect(outposts).toHaveLength(7)
      expect(outposts[home].kind).toBe('hub')
      const reached = new Set([home])
      for (let pass = 0; pass < 7; pass++) for (const l of lanes) if (reached.has(l.a) || reached.has(l.b)) reached.add(l.a).add(l.b)
      expect(reached.size).toBe(7)
      for (const g of GOODS) expect(outposts.some((o) => o.makes.includes(g))).toBe(true)
      for (const l of lanes) expect(l.danger).toBeGreaterThanOrEqual(1)
    }
  })
})

describe('the market', () => {
  it('sells goods cheaply where they are made and buys them dearly where they are wanted', () => {
    const v = port('m')
    const maker = v.outposts.findIndex((o) => o.makes.includes('relics'))
    const wanter = v.outposts.findIndex((o) => o.wants.includes('relics'))
    expect(sellPrice(v, wanter, 'relics')).toBeGreaterThan(buyPrice(v, maker, 'relics') * 2)
  })

  it('buys and sells one crate at a time, and your own trades move the price', () => {
    let v = port('m')
    const before = buyPrice(v, v.at, 'ice')
    v = buy(v, 'ice')
    expect(v.cargo.ice).toBe(1)
    expect(v.credits).toBe(START_CREDITS - before)
    expect(buyPrice(v, v.at, 'ice')).toBeGreaterThanOrEqual(before)
    const sellBefore = sellPrice(v, v.at, 'ice')
    v = sell(v, 'ice')
    expect(v.cargo.ice).toBe(0)
    v = buy(v, 'ore', 5)
    const high = sellPrice(v, v.at, 'ore')
    v = sell(v, 'ore', 5)
    expect(sellPrice(v, v.at, 'ore')).toBeLessThan(high)
    expect(sellBefore).toBeGreaterThan(0)
  })

  it('never lets the hold overflow or the credits go negative', () => {
    let v = { ...port('m'), credits: 100_000 }
    v = buy(v, 'ice', 99)
    expect(held(v)).toBe(capacity(v))
    expect(capacity(v)).toBe(2 * POD_SIZE)
    v = { ...port('m'), credits: 30 }
    v = buy(v, 'relics', 99)
    expect(v.cargo.relics).toBe(0)
    expect(v.credits).toBe(30)
  })
})

describe('the shipyard and the loan', () => {
  it('restores pods up to six and refuses what you cannot afford', () => {
    let v: Voyage = { ...port('y'), credits: 100_000 }
    for (let i = 0; i < 10; i++) v = upgrade(v, 'pod')
    expect(v.pods).toBe(MAX_PODS)
    expect(upgradeCost(v, 'pod')).toBeNull()
    const poor = { ...port('y'), credits: 5 }
    expect(upgrade(poor, 'pod')).toBe(poor)
  })

  it('patches the hull only up to its maximum, and fills the tank', () => {
    let v: Voyage = { ...port('y'), credits: 1000 }
    v = upgrade(upgrade(v, 'patch'), 'patch')
    expect(v.hull).toBe(v.hullMax)
    v = upgrade(v, 'fill')
    expect(v.fuel).toBe(v.tank)
  })

  it('wins the voyage the moment the loan is cleared', () => {
    let v: Voyage = { ...port('y'), credits: LOAN + 500 }
    v = pay(v, 100)
    expect(v.debt).toBe(LOAN - 100)
    expect(v.status).toBe('port')
    v = pay(v)
    expect(v.status).toBe('over')
    expect(v.result).toBe('paid')
    expect(scoreFor(v)).toBe(LOAN + 500 + DAYS * 40)
  })

  it('scores a lost voyage by what was paid back', () => {
    const v = endVoyage({ ...port('y'), credits: 250 })
    expect(v.result).toBe('time')
    expect(scoreFor(v)).toBe(250)
  })

  it('settles up at the end: the cargo is sold and the credits go to the loan, which can still win it', () => {
    const rich = { ...port('y'), credits: LOAN - 30, cargo: { ice: 0, ore: 0, spice: 2, relics: 0 } }
    const v = endVoyage(rich)
    expect(v).toMatchObject({ status: 'over', result: 'paid', debt: 0, cargo: { spice: 0 } })
    expect(v.credits).toBeGreaterThan(0)
  })

  it('is not stuck while the cargo could still buy the fuel to leave', () => {
    const v = { ...port('y'), fuel: 0, credits: 0 }
    expect(stuck(v)).toBe(true)
    expect(stuck({ ...v, cargo: { ice: 0, ore: 0, spice: 0, relics: 2 } })).toBe(false)
  })
})

describe('lanes and flights', () => {
  it('needs fuel and days for a lane, and spends the fuel on launch', () => {
    const v = port('f')
    const l = lanesFrom(v)[0]
    expect(laneBlock({ ...v, fuel: 0 }, l.i)).toBe('fuel')
    expect(laneBlock({ ...v, day: DAYS }, l.i)).toBe('days')
    const flying = launch({ ...v, fuel: 11, tank: 11 }, l.i)
    expect(flying.status).toBe('flight')
    expect(flying.fuel).toBe(11 - l.fuel)
  })

  it('lays out the same flight for the same seed, day and lane', () => {
    const v = port('f')
    expect(flightPlan(v, 0, 9000)).toEqual(flightPlan({ ...v }, 0, 9000))
    expect(flightPlan(v, 0, 9000)).not.toEqual(flightPlan({ ...v, day: 3 }, 0, 9000))
  })

  it('arrives at the other end, a day or two later, with the markets settled', () => {
    const v = port('f')
    const l = lanesFrom(v)[0]
    const end = fly(launch({ ...v, fuel: 11, tank: 11, hull: 9, hullMax: 9 }, l.i))
    expect(end.status).toBe('port')
    expect(end.at).toBe(l.to)
    expect(end.day).toBe(l.days)
    expect(knownPrices(end, l.to)?.day).toBeNull()
    expect(end.seen[v.at]).not.toBeNull()
  })

  it('moves the ship toward the pointer and with the keys', () => {
    const v = launch({ ...port('f'), fuel: 11, tank: 11 }, lanesFrom(port('f'))[0].i)
    expect(step(v, 100, { target: 10, keys: 0 }).flight!.x).toBeLessThan(FW / 2)
    expect(step(v, 100, { target: null, keys: 1 }).flight!.x).toBeGreaterThan(FW / 2)
  })

  it('costs a hull point when a flak ring bursts on the ship, and wrecks it at zero', () => {
    const v = port('f')
    const l = lanesFrom(v)[0]
    let s = launch({ ...v, fuel: 11, tank: 11, hull: 1 }, l.i)
    // Put a ring right on the ship, about to burst.
    s = { ...s, flight: { ...s.flight!, next: 999, objs: [{ id: 1, kind: 'flak', x: FW / 2, y: SHIP_Y, r: 10, vy: 0, born: 0, burst: 50 }] } }
    s = step(s, 60)
    expect(s.status).toBe('over')
    expect(s.result).toBe('wrecked')
    expect(held(s)).toBe(0)
  })

  it('grabs a crystal into the hold when there is room', () => {
    const v = port('f')
    let s = launch({ ...v, fuel: 11, tank: 11 }, lanesFrom(v)[0].i)
    s = { ...s, flight: { ...s.flight!, next: 999, objs: [{ id: 1, kind: 'ice', x: FW / 2, y: SHIP_Y - 1, r: 3, vy: 0.01, born: 0 }] } }
    s = step(s, 16)
    expect(s.cargo.ice).toBe(1)
  })

  it('says when no lane can be flown any more', () => {
    const v = port('f')
    expect(stuck(v)).toBe(false)
    expect(stuck({ ...v, day: DAYS })).toBe(true)
    expect(stuck({ ...v, fuel: 0, credits: 0 })).toBe(true)
  })
})

describe('balance', () => {
  it('lets a careful captain win often, but not one who never steers', () => {
    let careful = 0
    // Measured over 100 seeds the careful captain wins about half its voyages.
    for (let i = 0; i < 16; i++) if (playVoyage(newVoyage(`b${i}`)).result === 'paid') careful++
    let careless = 0
    for (let i = 0; i < 6; i++) if (playVoyage(newVoyage(`b${i}`), false).result === 'paid') careless++
    expect(careful).toBeGreaterThanOrEqual(4)
    expect(careful).toBeLessThan(16)
    expect(careless).toBe(0)
  }, 60_000)
})
