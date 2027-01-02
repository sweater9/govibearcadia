import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import {
  DAYS, FH, FW, GOODS, GOOD_NAME, KIND_NAME, LOAN, MAP_H, MAP_W, SHIP_Y, buy, buyPrice, capacity, daysLeft, endVoyage, held, knownPrices, laneBlock, lanesFrom,
  launch, newVoyage, pay, scoreFor, sell, sellAll, sellPrice, start, step, stuck, upgrade, upgradeCost, won, type Good, type Kind, type Obj, type Upgrade, type Voyage,
} from './caravan/rules'
import './kit/kit.css'
import './caravan/caravan.css'

const SAVE_KEY = 'govibe:comet-caravan:voyage'
const COLOUR: Record<Good, string> = { ice: '#7ee8ff', ore: '#ffb347', spice: '#ff6fae', relics: '#c7a6ff' }
type Tab = 'market' | 'yard' | 'map'

function loadSaved(): Voyage | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    const v = raw ? (JSON.parse(raw) as Voyage) : null
    return v && v.status === 'port' && Array.isArray(v.outposts) ? v : null
  } catch {
    return null
  }
}
function save(v: Voyage | null) {
  try {
    if (v) localStorage.setItem(SAVE_KEY, JSON.stringify(v))
    else localStorage.removeItem(SAVE_KEY)
  } catch {
    /* not remembered */
  }
}

/** A small mark for each good: an ice shard, an ore nugget, a spice pod and a relic ring. */
export function GoodIcon({ good, size = 14 }: { good: Good; size?: number }) {
  const c = COLOUR[good]
  return (
    <svg className="cmc-good" viewBox="-6 -6 12 12" width={size} height={size} aria-hidden="true">
      {good === 'ice' ? <path d="M0-5.5L3.2 0 0 5.5-3.2 0Z" fill={c} stroke="#fff8" strokeWidth=".6" /> : null}
      {good === 'ore' ? <path d="M-4.5 1.5L-2.5-3.5 2.5-4.5 5-0.5 2.5 4-3 4Z" fill={c} stroke="#5a2e0088" strokeWidth=".6" /> : null}
      {good === 'spice' ? <><ellipse rx="3.2" ry="5" fill={c} transform="rotate(30)" /><path d="M-1.6-2.8Q0 0 1.6 2.8" stroke="#fff8" strokeWidth=".6" fill="none" /></> : null}
      {good === 'relics' ? <><circle r="4.4" fill="none" stroke={c} strokeWidth="1.8" /><circle r="1.4" fill={c} /></> : null}
    </svg>
  )
}

/** An outpost on the star map, drawn by what kind it is. */
function Planet({ kind, r }: { kind: Kind; r: number }) {
  if (kind === 'hub')
    return (
      <g className="cmc-hub">
        <circle r={r * 0.55} fill="#2d3f66" stroke="#9fc1ff" strokeWidth=".5" />
        <ellipse rx={r * 1.15} ry={r * 0.36} fill="none" stroke="#ffd23f" strokeWidth=".7" />
        <circle r={r * 0.22} fill="#ffd23f" />
      </g>
    )
  const fill = { ice: '#bfefff', forge: '#d9743a', garden: '#5fcf7a', ruin: '#8a7bb8' }[kind]
  const mark = { ice: '#ffffff', forge: '#ffcf70', garden: '#1d6b3a', ruin: '#e6d8ff' }[kind]
  return (
    <g>
      <circle r={r} fill={fill} />
      <circle r={r} fill="url(#cmc-shade)" />
      {kind === 'ice' ? <path d={`M${-r * 0.6} ${-r * 0.2}h${r * 0.7}M${-r * 0.1} ${r * 0.35}h${r * 0.6}`} stroke={mark} strokeWidth=".6" /> : null}
      {kind === 'forge' ? <circle cx={r * 0.25} cy={-r * 0.2} r={r * 0.22} fill={mark} /> : null}
      {kind === 'garden' ? <path d={`M${-r * 0.5} 0q${r * 0.5} ${-r * 0.6} ${r} 0`} stroke={mark} strokeWidth=".7" fill="none" /> : null}
      {kind === 'ruin' ? <path d={`M${-r * 0.4} ${r * 0.3}v${-r * 0.6}h${r * 0.3}v${r * 0.4}h${r * 0.3}v${-r * 0.5}`} stroke={mark} strokeWidth=".6" fill="none" /> : null}
    </g>
  )
}

/** Your hauler: a stubby cab, two cargo pods on booms and an engine that glows while it flies. */
function Ship({ x, blink }: { x: number; blink: boolean }) {
  return (
    <g className="cmc-ship" transform={`translate(${x} ${SHIP_Y})`} data-blink={blink || undefined}>
      <path className="cmc-flame kit-anim" d="M-1.6 4.2L0 10 1.6 4.2Z" />
      <rect x="-6" y="-1.2" width="12" height="1.4" rx=".6" fill="#6c7a99" />
      <rect x="-7.2" y="-2.6" width="3" height="5" rx="1" fill="#ffb347" stroke="#7a4a10" strokeWidth=".3" />
      <rect x="4.2" y="-2.6" width="3" height="5" rx="1" fill="#7ee8ff" stroke="#1d5b6e" strokeWidth=".3" />
      <path d="M0-5.5C2.6-5.5 3 -1 2.8 4.4H-2.8C-3-1 -2.6-5.5 0-5.5Z" fill="#e8edf7" stroke="#38445e" strokeWidth=".35" />
      <path d="M-1.4-3.2Q0-4.6 1.4-3.2V-1.6H-1.4Z" fill="#4fa8ff" />
    </g>
  )
}

function Thing({ o, t, danger }: { o: Obj; t: number; danger: number }) {
  if (o.kind === 'flak') {
    const left = o.burst! - t
    if (left <= 0)
      return (
        <g className="cmc-burst" transform={`translate(${o.x} ${o.y})`} data-testid="cmc-burst">
          <circle r={o.r} />
          <circle r={o.r * 0.55} className="cmc-burst-core" />
        </g>
      )
    const warn = [0, 1250, 1100, 950][danger]
    const k = 1 - left / warn
    return (
      <g className="cmc-flak" transform={`translate(${o.x} ${o.y})`} data-testid="cmc-flak">
        <circle r={o.r} className="cmc-flak-zone" style={{ opacity: 0.12 + k * 0.35 }} />
        <circle r={o.r} className="cmc-flak-ring" />
        <circle r={Math.max(0.5, o.r * k)} className="cmc-flak-fill" />
      </g>
    )
  }
  if (o.kind === 'rock')
    return (
      <g className="cmc-rock" transform={`translate(${o.x} ${o.y}) rotate(${(o.id * 47 + o.y * 3) % 360})`}>
        <path d={`M${-o.r} ${-o.r * 0.3}L${-o.r * 0.4} ${-o.r}L${o.r * 0.6} ${-o.r * 0.8}L${o.r} ${o.r * 0.1}L${o.r * 0.3} ${o.r}L${-o.r * 0.7} ${o.r * 0.7}Z`} />
        <circle cx={o.r * 0.2} cy={-o.r * 0.2} r={o.r * 0.28} className="cmc-crater" />
      </g>
    )
  if (o.kind === 'scrap')
    return (
      <g className="cmc-scrap" transform={`translate(${o.x} ${o.y}) rotate(${o.y * 4})`}>
        <circle r="2.6" />
        <path d="M-3.4 0H3.4M0-3.4V3.4" />
      </g>
    )
  return (
    <g className="cmc-crystal" transform={`translate(${o.x} ${o.y})`} data-kind={o.kind}>
      <circle r="4" fill={COLOUR[o.kind]} opacity=".25" />
      <g transform="scale(.6)">{o.kind === 'ice' ? <path d="M0-5.5L3.2 0 0 5.5-3.2 0Z" fill={COLOUR.ice} /> : <path d="M-4.5 1.5L-2.5-3.5 2.5-4.5 5-0.5 2.5 4-3 4Z" fill={COLOUR.ore} />}</g>
    </g>
  )
}

const STARS = Array.from({ length: 60 }, (_, i) => {
  const r = createRandom(`cmc-star-${i}`)
  return { x: r() * FW, y: r() * FH, layer: i % 3, s: 0.2 + r() * 0.4 }
})

function FlightView({ v }: { v: Voyage }) {
  const f = v.flight!
  const lane = v.lanes[f.lane]
  const dest = v.outposts[f.to]
  return (
    <>
      <svg viewBox={`0 0 ${FW} ${FH}`} role="img" aria-label={`Flying to ${dest.name}`} className="cmc-space">
        <defs>
          <radialGradient id="cmc-neb" cx=".3" cy=".25" r=".8">
            <stop offset="0" stopColor="#3b2a78" stopOpacity=".55" />
            <stop offset="1" stopColor="#060a16" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={FW} height={FH} fill="#060a16" />
        <rect width={FW} height={FH} fill="url(#cmc-neb)" />
        {STARS.map((s, i) => {
          const y = (s.y + (f.t * (0.006 + s.layer * 0.01))) % FH
          return <circle key={i} cx={s.x} cy={y} r={s.s + s.layer * 0.15} className="cmc-star" opacity={0.35 + s.layer * 0.25} />
        })}
        {f.objs.map((o) => (
          <Thing key={o.id} o={o} t={f.t} danger={lane.danger} />
        ))}
        <Ship x={f.x} blink={f.safe > 0} />
        {f.pops.map((p) => (
          <text key={`${p.id}-${p.at}`} x={p.x} y={p.y - (f.t - p.at) * 0.01} className="cmc-pop" data-kind={p.text === 'Hit!' ? 'hit' : p.text === 'Hold full' ? 'full' : 'grab'} textAnchor="middle">
            {p.text}
          </text>
        ))}
      </svg>
      <div className="cmc-route" aria-hidden="true">
        <span>{v.outposts[v.at].name}</span>
        <i>
          <b style={{ width: `${Math.min(100, (f.t / f.length) * 100)}%` }} />
        </i>
        <span>{dest.name}</span>
      </div>
      <p className="kit-sr" aria-live="polite">
        {f.hits ? `${f.hits} hits this flight` : ''}
      </p>
    </>
  )
}

function Danger({ n }: { n: number }) {
  return (
    <span className="cmc-danger" data-n={n} aria-label={`danger ${n} of 3`}>
      {'▲'.repeat(n)}
      <i>{'▲'.repeat(3 - n)}</i>
    </span>
  )
}

function StarMap({ v, pick, onPick }: { v: Voyage; pick: number | null; onPick: (lane: number) => void }) {
  const from = lanesFrom(v)
  return (
    <svg className="cmc-map" viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label="Star map of the cluster">
      <defs>
        <radialGradient id="cmc-shade" cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </radialGradient>
      </defs>
      {v.lanes.map((l, i) => {
        const a = v.outposts[l.a]
        const b = v.outposts[l.b]
        const mine = from.some((x) => x.i === i)
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="cmc-lane" data-danger={l.danger} data-mine={mine || undefined} data-pick={pick === i || undefined} />
      })}
      {v.outposts.map((o, i) => {
        const lane = from.find((l) => l.to === i)
        return (
          <g
            key={i}
            transform={`translate(${o.x} ${o.y})`}
            className="cmc-post"
            data-here={i === v.at || undefined}
            data-pick={lane && pick === lane.i ? true : undefined}
            onClick={lane ? () => onPick(lane.i) : undefined}
          >
            {i === v.at ? <circle r="6.8" className="cmc-here" /> : null}
            <Planet kind={o.kind} r={o.kind === 'hub' ? 4.4 : 3.6} />
            <text y={o.y > MAP_H - 12 ? -6.5 : 9} textAnchor="middle" className="cmc-post-name">
              {o.name}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

const YARD: { u: Upgrade; label: string; what: (v: Voyage) => string }[] = [
  { u: 'fuel', label: 'Fuel cell', what: (v) => `Tank ${v.fuel} of ${v.tank}` },
  { u: 'fill', label: 'Fill the tank', what: (v) => `${v.tank - v.fuel} cells` },
  { u: 'patch', label: 'Patch the hull', what: (v) => `Hull ${v.hull} of ${v.hullMax}` },
  { u: 'pod', label: 'Restore a cargo pod', what: (v) => `${v.pods} of 6 working, +6 space` },
  { u: 'tank', label: 'Bigger fuel tank', what: () => '+3 cells' },
  { u: 'hull', label: 'Stronger hull', what: () => '+1 hull point' },
  { u: 'scanner', label: 'Long-range scanner', what: () => "Shows today's prices next door" },
]

export function CometCaravan({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [saved, setSaved] = useState<Voyage | null>(() => (seed === undefined ? loadSaved() : null))
  const [round, setRound] = useState(0)
  const [voyage, setVoyage] = useState<Voyage>(() => newVoyage(base))
  const current = useRef(voyage)
  const [tab, setTab] = useState<Tab>('market')
  const [pick, setPick] = useState<number | null>(null)
  const steer = useRef({ target: null as number | null, left: false, right: false })
  const field = useRef<HTMLDivElement>(null)
  const run = useReport(onFinish)

  const apply = useCallback(
    (next: Voyage) => {
      const before = current.current
      if (next === before) return
      current.current = next
      setVoyage(next)
      if (before.status === 'flight' && next.status === 'port') {
        setTab('market')
        setPick(null)
        steer.current = { target: null, left: false, right: false }
      }
      // A voyage is kept at each outpost, so a reload carries on from the last port (a flight starts again).
      if (seed === undefined && next.status === 'port') save(next)
      if (seed === undefined && next.status === 'over') save(null)
      if (next.status === 'over' && before.status !== 'over')
        run.report({ score: scoreFor(next), won: won(next), stats: { days: next.day, trades: next.stats.trades, hits: next.stats.hits, repaid: LOAN - next.debt, jumps: next.stats.jumps } })
    },
    [run, seed],
  )

  useLoop((dt) => {
    const k = steer.current
    apply(step(current.current, dt, { target: k.target, keys: (k.right ? 1 : 0) - (k.left ? 1 : 0) }))
  }, voyage.status === 'flight')

  useEffect(() => {
    const keys = (on: boolean) => (e: KeyboardEvent) => {
      // Letting go always counts, even back in port: a key held while landing must not steer the next flight.
      if (on && (e.ctrlKey || e.metaKey || e.altKey || current.current.status !== 'flight')) return
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault()
        steer.current.left = on
        steer.current.target = null
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault()
        steer.current.right = on
        steer.current.target = null
      }
    }
    const down = keys(true)
    const up = keys(false)
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    const letGo = () => {
      steer.current.left = false
      steer.current.right = false
    }
    addEventListener('blur', letGo)
    return () => {
      removeEventListener('blur', letGo)
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
    }
  }, [])

  const aim = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (current.current.status !== 'flight' || !field.current) return
    const r = field.current.getBoundingClientRect()
    steer.current.target = ((e.clientX - r.left) / r.width) * FW
  }

  const begin = (v: Voyage) => {
    current.current = v
    setVoyage(v)
    setSaved(null)
    setTab('market')
    setPick(null)
    run.start()
    if (seed === undefined) save(v)
  }
  const fresh = () => begin(start(newVoyage(round ? `${base}-${round}` : base)))
  const again = () => {
    setRound(round + 1)
    begin(start(newVoyage(`${base}-${round + 1}`)))
  }

  const v = voyage
  const here = v.outposts[v.at]
  const lanes = lanesFrom(v)
  const chosen = pick ?? lanes.find((l) => !laneBlock(v, l.i))?.i ?? lanes[0]?.i ?? null
  const chosenLane = chosen === null ? null : lanes.find((l) => l.i === chosen) ?? null
  const inPort = v.status === 'port' || v.status === 'over' || v.status === 'ready'
  const totalHeld = held(v)

  return (
    <div className="cmc">
      <div className="game-toolbar kit-toolbar cmc-bar">
        <div>
          <small>Day</small>
          <strong data-testid="cmc-day">
            {v.day} / {DAYS}
          </strong>
        </div>
        <div>
          <small>Credits</small>
          <strong data-testid="cmc-credits">{v.credits}</strong>
        </div>
        <div>
          <small>Loan</small>
          <strong data-testid="cmc-debt">{v.debt}</strong>
        </div>
        <div>
          <small>Hull</small>
          <strong aria-label={`Hull ${v.hull} of ${v.hullMax}`} data-testid="cmc-hull">
            {'■'.repeat(v.hull)}
            <span className="cmc-dim">{'□'.repeat(Math.max(0, v.hullMax - v.hull))}</span>
          </strong>
        </div>
        <div>
          <small>Fuel</small>
          <strong data-testid="cmc-fuel">
            {v.fuel}/{v.tank}
          </strong>
        </div>
      </div>
      <div
        ref={field}
        className="cmc-field kit-field"
        data-status={v.status}
        onPointerDown={(e) => {
          if ((e.target as Element).closest('.kit-panel')) return
          if (current.current.status !== 'flight') return
          e.preventDefault()
          aim(e)
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse' || e.buttons) aim(e)
        }}
      >
        {v.status === 'flight' ? <FlightView v={v} /> : null}
        {inPort ? (
          <div className="cmc-port">
            <header className="cmc-head">
              <div>
                <strong>{here.name}</strong>
                <small>
                  {KIND_NAME[here.kind]}
                  {here.makes.length ? <> · makes {here.makes.map((g) => GOOD_NAME[g]).join(', ')}</> : null} · pays well for {here.wants.map((g) => GOOD_NAME[g]).join(', ')}
                </small>
              </div>
              <span className="cmc-hold" data-testid="cmc-hold">
                Hold {totalHeld}/{capacity(v)}
              </span>
            </header>
            <div className="cmc-tabs" role="tablist" aria-label="At the outpost">
              {(
                [
                  ['market', 'Market'],
                  ['yard', 'Shipyard'],
                  ['map', 'Star map'],
                ] as const
              ).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} className="cmc-tab" onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </div>
            {tab === 'market' ? (
              <div className="cmc-pane" role="tabpanel" tabIndex={0} aria-label="Market">
                <div className="cmc-row cmc-row-head" aria-hidden="true">
                  <span>Goods</span>
                  <span>Buy / sell</span>
                  <span>Held</span>
                  <span />
                </div>
                {GOODS.map((g) => {
                  const bp = buyPrice(v, v.at, g)
                  const sp = sellPrice(v, v.at, g)
                  return (
                    <div key={g} className="cmc-row" data-good={g}>
                      <span className="cmc-name">
                        <GoodIcon good={g} />
                        {GOOD_NAME[g]}
                        {here.makes.includes(g) ? <em className="cmc-tag" data-t="cheap">cheap</em> : here.wants.includes(g) ? <em className="cmc-tag" data-t="wanted">wanted</em> : null}
                      </span>
                      <span className="cmc-price">
                        {bp} / {sp}
                      </span>
                      <span className="cmc-held">{v.cargo[g]}</span>
                      <span className="cmc-btns">
                        <button type="button" className="kit-btn" aria-label={`Sell one ${GOOD_NAME[g]} for ${sp}`} disabled={!v.cargo[g] || v.status !== 'port'} onClick={() => apply(sell(current.current, g))}>
                          −
                        </button>
                        <button type="button" className="kit-btn" aria-label={`Buy one ${GOOD_NAME[g]} for ${bp}`} disabled={v.status !== 'port' || totalHeld >= capacity(v) || v.credits < bp} onClick={() => apply(buy(current.current, g))}>
                          +
                        </button>
                        <button type="button" className="kit-btn" aria-label={`Buy as much ${GOOD_NAME[g]} as you can`} disabled={v.status !== 'port' || totalHeld >= capacity(v) || v.credits < bp} onClick={() => apply(buy(current.current, g, 99))}>
                          Max
                        </button>
                      </span>
                    </div>
                  )
                })}
                <div className="cmc-actions">
                  <button type="button" className="kit-btn" disabled={!totalHeld || v.status !== 'port'} onClick={() => apply(sellAll(current.current))}>
                    Sell all cargo
                  </button>
                  {v.status === 'port' && v.credits >= v.debt ? (
                    <button type="button" className="primary-btn" onClick={() => apply(pay(current.current))}>
                      Pay off the loan
                    </button>
                  ) : v.status === 'port' && stuck(v) ? (
                    <button type="button" className="primary-btn" onClick={() => apply(endVoyage(current.current))}>
                      End the voyage
                    </button>
                  ) : (
                    <button type="button" className="primary-btn" disabled={v.status !== 'port'} onClick={() => setTab('map')}>
                      Star map
                    </button>
                  )}
                </div>
              </div>
            ) : null}
            {tab === 'yard' ? (
              <div className="cmc-pane" role="tabpanel" tabIndex={0} aria-label="Shipyard">
                <div className="cmc-yard cmc-loan">
                  <span>
                    <b>Pay the loan</b>
                    <small>{v.debt} credits owed</small>
                  </span>
                  <span className="cmc-btns">
                    <button type="button" className="kit-btn" disabled={v.credits < 1 || v.status !== 'port'} onClick={() => apply(pay(current.current, 100))}>
                      Pay 100
                    </button>
                    <button type="button" className="kit-btn" disabled={v.credits < 1 || v.status !== 'port'} onClick={() => apply(pay(current.current))}>
                      Pay all
                    </button>
                  </span>
                </div>
                {YARD.map(({ u, label, what }) => {
                  const cost = upgradeCost(v, u)
                  return (
                    <div key={u} className="cmc-yard">
                      <span>
                        <b>{label}</b>
                        <small>{what(v)}</small>
                      </span>
                      <button type="button" className="kit-btn" data-upgrade={u} disabled={cost === null || v.credits < cost || v.status !== 'port'} onClick={() => apply(upgrade(current.current, u))}>
                        {cost === null ? 'Done' : `${cost} cr`}
                      </button>
                    </div>
                  )
                })}
              </div>
            ) : null}
            {tab === 'map' ? (
              <div className="cmc-pane cmc-nav" role="tabpanel" tabIndex={0} aria-label="Star map">
                <StarMap v={v} pick={chosen} onPick={setPick} />
                <div className="cmc-lanes">
                  {lanes.map((l) => {
                    const block = laneBlock(v, l.i)
                    return (
                      <button key={l.i} type="button" className="cmc-lane-btn" aria-pressed={chosen === l.i} data-blocked={block || undefined} onClick={() => setPick(l.i)}>
                        <b>{v.outposts[l.to].name}</b>
                        <small>
                          {l.days} {l.days === 1 ? 'day' : 'days'} · {l.fuel} fuel · <Danger n={l.danger} />
                        </small>
                      </button>
                    )
                  })}
                </div>
                {chosenLane ? (
                  <div className="cmc-dest">
                    <Prices v={v} at={chosenLane.to} />
                    <button type="button" className="primary-btn" disabled={!!laneBlock(v, chosenLane.i) || v.status !== 'port'} onClick={() => apply(launch(current.current, chosenLane.i))}>
                      {laneBlock(v, chosenLane.i) === 'fuel' ? 'Not enough fuel' : laneBlock(v, chosenLane.i) === 'days' ? 'Not enough days' : `Fly to ${v.outposts[chosenLane.to].name}`}
                    </button>
                  </div>
                ) : null}
                {v.status === 'port' && stuck(v) ? (
                  <button type="button" className="kit-btn cmc-end" onClick={() => apply(endVoyage(current.current))}>
                    End the voyage
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {v.status === 'ready' ? (
          <Panel title="Comet Caravan">
            <span>Your battered freighter owes {LOAN} credits. Trade between outposts, rebuild the ship and pay the loan off within {DAYS} days.</span>
            <span>In flight, drag or use the arrow keys to dodge red flak rings and rocks, and grab crystals on the way.</span>
            <div className="kit-row">
              {saved ? (
                <button type="button" className="primary-btn" onClick={() => begin(saved)}>
                  Continue voyage (day {saved.day})
                </button>
              ) : null}
              <button type="button" className={saved ? 'secondary-btn' : 'primary-btn'} onClick={fresh}>
                {saved ? 'New voyage' : 'Set out'}
              </button>
            </div>
          </Panel>
        ) : null}
        {v.status === 'over' ? (
          <Panel title={v.result === 'paid' ? 'Loan paid off!' : v.result === 'wrecked' ? 'Your freighter broke apart' : daysLeft(v) > 1 ? 'Out of fuel' : 'Out of days'} className="cmc-over">
            <span data-result={v.result}>
              {v.result === 'paid' ? `Paid on day ${v.day}, with ${daysLeft(v)} days and ${v.credits} credits to spare.` : `You paid back ${LOAN - v.debt} of ${LOAN} credits.`}
            </span>
            <span className="kit-big">{scoreFor(v)}</span>
            <button type="button" className="primary-btn" onClick={again}>
              Fly again
            </button>
          </Panel>
        ) : null}
      </div>
    </div>
  )
}

function Prices({ v, at }: { v: Voyage; at: number }) {
  const known = knownPrices(v, at)
  const o = v.outposts[at]
  return (
    <div className="cmc-known">
      <small>
        {KIND_NAME[o.kind]}
        {known ? (known.day === null ? ' · prices today' : ` · prices seen on day ${known.day}`) : ' · not visited yet'}
      </small>
      <span>
        {GOODS.map((g) => (
          <span key={g} className="cmc-kp" data-want={o.wants.includes(g) || undefined} data-make={o.makes.includes(g) || undefined}>
            <GoodIcon good={g} size={11} />
            {known ? known.prices[g] : o.wants.includes(g) ? 'high' : o.makes.includes(g) ? 'low' : '?'}
          </span>
        ))}
      </span>
    </div>
  )
}
