import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import { playSound, startEngine } from '../lib/sound'
import type { GameProps } from '../types'
import { BOOSTS, CIRCUITS, CIRCUIT_IDS, GRID_TICKS, LAPS, TICK_MS, V_TOP, BOOST_TICKS, bestLap, buildTrack, lapOf, newRace, raceScore, standings, step, type CircuitId, type Input, type State } from './apex/rules'
import { drawFrame } from './apex/draw'
import { VIEW_H, VIEW_W } from './apex/view'
import './apex/apex.css'

type Hold = 'left' | 'right' | 'brake'
const KEYS: Record<string, Hold> = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowDown: 'brake', s: 'brake', ' ': 'brake' }
const BOOST_KEYS = new Set(['ArrowUp', 'w', 'b', 'Shift'])

const seconds = (x: number | null) => (x === null ? '–' : x.toFixed(2) + 's')
const ordinal = (n: number) => ['1st', '2nd', '3rd', '4th'][n - 1]
export function ApexSprint({ onFinish, seed }: GameProps) {
  const base = useMemo(() => seed ?? String(Math.floor(createRandom()() * 1e9)), [seed])
  const [circuit, setCircuit] = useState<CircuitId>('harbour')
  const [run, setRun] = useState(0)
  const [game, setGame] = useState<State>(() => newRace(`${base}:0`, 'harbour'))
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)
  const held = useRef<Record<Hold, boolean>>({ left: false, right: false, brake: false })
  /** Controls pressed and released between two ticks: they still count for one tick, so a quick tap steers. */
  const unseen = useRef<Record<Hold, boolean>>({ left: false, right: false, brake: false })
  const boostAsked = useRef(false)
  const reported = useRef(false)

  const press = useCallback((k: Hold) => {
    held.current[k] = true
    unseen.current[k] = true
  }, [])

  const track = useMemo(() => buildTrack(circuit), [circuit])
  const finished = game.status === 'finished'
  const canvas = useRef<HTMLCanvasElement>(null)
  /** The last two ticks, so the picture can glide between them at the screen's own frame rate. */
  const snap = useRef({ at: 0, prev: game, cur: game, steer: 0 as -1 | 0 | 1 })
  const ticking = started && !paused && !finished

  const restart = useCallback(
    (c: CircuitId, n: number) => {
      reported.current = false
      held.current = { left: false, right: false, brake: false }
      unseen.current = { left: false, right: false, brake: false }
      boostAsked.current = false
      setStarted(false)
      setPaused(false)
      setGame(newRace(`${base}:${n}`, c))
    },
    [base],
  )

  useEffect(() => {
    if (!ticking) return
    const id = setInterval(() => {
      const h = held.current
      const u = unseen.current
      const left = h.left || u.left
      const right = h.right || u.right
      const brake = h.brake || u.brake
      u.left = u.right = u.brake = false
      const input: Input = { steer: left === right ? 0 : left ? -1 : 1, brake, boost: boostAsked.current }
      boostAsked.current = false
      setGame((g) => step(g, input))
    }, TICK_MS)
    return () => clearInterval(id)
  }, [ticking])

  useEffect(() => {
    const sn = snap.current
    sn.prev = sn.cur.circuit === game.circuit && game.tick > sn.cur.tick ? sn.cur : game
    sn.cur = game
    sn.at = performance.now()
  }, [game])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d') ?? null
    if (!ctx) return
    let raf = 0
    const t0 = performance.now()
    const paint = () => {
      const sn = snap.current
      const t = ticking ? Math.min(1, (performance.now() - sn.at) / TICK_MS) : 1
      const mix = (a: number, b: number) => a + (b - a) * t
      const steer = held.current.left === held.current.right ? 0 : held.current.left ? -1 : 1
      // Draw at the screen's own sharpness, whatever size the board is shown at.
      const view = canvas.current
      if (view?.clientWidth) {
        const w = Math.round(view.clientWidth * Math.min(2, window.devicePixelRatio || 1))
        if (view.width !== w) {
          view.width = w
          view.height = Math.round((w * VIEW_H) / VIEW_W)
        }
        ctx.setTransform(w / VIEW_W, 0, 0, w / VIEW_W, 0, 0)
      }
      drawFrame(ctx, track, {
        s: mix(sn.prev.s, sn.cur.s),
        lat: mix(sn.prev.lat, sn.cur.lat),
        speed: sn.cur.v,
        steer,
        boosting: sn.cur.boostTicks > 0,
        sliding: sn.cur.slid,
        rivals: sn.cur.rivals.map((r, i) => ({ name: r.name, s: mix(sn.prev.rivals[i]?.s ?? r.s, r.s) })),
        time: (performance.now() - t0) / 1000,
        circuit,
      })
      raf = requestAnimationFrame(paint)
    }
    paint()
    return () => cancelAnimationFrame(raf)
  }, [track, circuit, ticking])

  useEffect(() => {
    if (!finished || reported.current) return
    reported.current = true
    onFinish({
      score: raceScore(game),
      durationMs: (game.finishTick ?? 0) * TICK_MS,
      won: game.position === 1,
      stats: { circuit: CIRCUIT_IDS.indexOf(game.circuit), position: game.position ?? 0, bestLapMs: Math.round((bestLap(game) ?? 0) * 1000), tyres: Math.round(game.tyre), boostsLeft: game.boosts, laps: LAPS },
    })
  }, [finished, game, onFinish])

  // Sound: the engine follows speed while racing; lights, go, boost and slides each get a cue.
  const engine = useRef<ReturnType<typeof startEngine> | null>(null)
  useEffect(() => {
    if (!ticking) return
    engine.current = startEngine()
    return () => {
      engine.current?.stop()
      engine.current = null
    }
  }, [ticking])
  useEffect(() => {
    engine.current?.set(game.status === 'racing' ? game.v / V_TOP : 0)
  }, [game.v, game.status])
  useEffect(() => {
    if (!started) return
    if (game.status === 'grid' && game.tick % 20 === 0) playSound('tap')
    else if (game.status === 'racing' && game.tick === GRID_TICKS) playSound('power')
  }, [started, game.tick, game.status])
  useEffect(() => {
    if (game.slid) playSound('hit')
  }, [game.slid, game.tick])
  useEffect(() => {
    if (game.boostTicks === BOOST_TICKS - 1) playSound('power')
  }, [game.boostTicks])

  useEffect(() => {
    const isField = (e: KeyboardEvent) => e.target instanceof Element && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isField(e)) return
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (k === 'p' || k === 'Escape') {
        if (started && !finished) {
          e.preventDefault()
          setPaused((v) => !v)
        }
        return
      }
      if (k in KEYS) press(KEYS[k])
      else if (BOOST_KEYS.has(k)) {
        if (!e.repeat) boostAsked.current = true
      } else return
      if (started) e.preventDefault()
    }
    const up = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (k in KEYS) held.current[KEYS[k]] = false
    }
    const blur = () => (held.current = { left: false, right: false, brake: false })
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [started, finished, press])

  const hold = (k: Hold) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault()
      press(k)
    },
    onPointerUp: () => (held.current[k] = false),
    onPointerLeave: () => (held.current[k] = false),
    onPointerCancel: () => (held.current[k] = false),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.repeat) unseen.current[k] = true
    },
  })

  const order = standings(game)
  const place = order.indexOf('you') + 1
  const lap = Math.min(LAPS, lapOf(game.s, track) + 1)
  const lightsLeft = Math.max(0, Math.ceil((GRID_TICKS - game.tick) / 20))
  const goFlash = game.status === 'racing' && game.tick - GRID_TICKS < 16
  const banner = !started ? null : finished ? (game.position === 1 ? 'You win!' : `Finished ${ordinal(game.position!)}`) : game.status === 'grid' ? String(lightsLeft) : goFlash ? 'Go!' : null
  const message = finished
    ? `${game.position === 1 ? 'You won the race' : `You finished ${ordinal(game.position!)}`}. Best lap ${seconds(bestLap(game))}. Score ${raceScore(game)}.`
    : paused
      ? 'Paused. Press P to carry on.'
      : !started
        ? `${LAPS} laps against three rivals. Hold Left or Right to steer across the road, Brake before corners, and Boost on the straights.`
        : game.slid
          ? 'Sliding! Too fast for that corner. Brake earlier.'
          : game.tyre < 35
            ? 'Tyres are worn out. Brake earlier to save them.'
            : 'Keep to the inside of corners, and brake before them.'

  return (
    <div className="ax">
      <div className="game-toolbar ax-bar">
        <div>
          <small>Lap</small>
          <strong aria-label="Lap">{lap}<span> / {LAPS}</span></strong>
        </div>
        <div>
          <small>Place</small>
          <strong aria-label="Place">{ordinal(finished ? game.position! : place)}</strong>
        </div>
        <div>
          <small>Tyres</small>
          <strong aria-label="Tyres" className="ax-tyre" data-low={game.tyre < 35}>{Math.round(game.tyre)}%</strong>
        </div>
        <div>
          <small>Boost</small>
          <strong aria-label="Boosts left" className="ax-boost">{'●'.repeat(game.boosts)}{'○'.repeat(BOOSTS - game.boosts)}</strong>
        </div>
        <div className="ax-actions">
          <select aria-label="Circuit" value={circuit} disabled={started} onChange={(e) => { const c = e.target.value as CircuitId; setCircuit(c); setRun(run + 1); restart(c, run + 1) }}>
            {CIRCUIT_IDS.map((c) => <option key={c} value={c}>{CIRCUITS[c].name}</option>)}
          </select>
          {!started ? <button className="primary-btn" onClick={() => setStarted(true)}>Start</button> : null}
          {started && !finished ? (
            <button className="secondary-btn" onClick={() => setPaused((v) => !v)} aria-label={paused ? 'Resume' : 'Pause'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          ) : null}
          <button className="secondary-btn" onClick={() => { setRun(run + 1); restart(circuit, run + 1) }} aria-label="New race"><RotateCcw size={16} /> New</button>
        </div>
      </div>

      <div className="ax-field" role="group" aria-label="Race track" data-status={game.status} data-started={started} data-tick={game.tick} data-lap={lap} data-place={finished ? game.position! : place} data-tyre={Math.round(game.tyre)} data-boosts={game.boosts} data-lat={game.lat.toFixed(2)} data-speed={game.v.toFixed(1)} data-circuit={circuit} data-shake={game.slid || undefined} data-position={game.position ?? ''}>
        <canvas ref={canvas} className="ax-view" width={VIEW_W} height={VIEW_H} aria-hidden="true" />
        {banner ? <div className="ax-pop" data-kind={finished ? 'end' : 'go'} aria-hidden="true">{banner}</div> : null}
      </div>

      <ol className="ax-order" aria-label="Race order">
        {order.map((n, i) => (
          <li key={n} data-you={n === 'you'}>{i + 1}. {n === 'you' ? 'You' : n}</li>
        ))}
      </ol>
      <p className="ax-line" role="status">{message}</p>
      <div className="ax-bar2" role="meter" aria-label="Speed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(100, (game.v / (V_TOP * 1.3)) * 100))}>
        <span style={{ width: `${Math.min(100, (game.v / (V_TOP * 1.3)) * 100)}%` }} data-boost={game.boostTicks > 0} />
      </div>

      <div className="ax-pad" role="group" aria-label="Controls">
        <button className="ax-btn" disabled={!started || paused || finished} {...hold('left')}><span>Left</span><kbd aria-hidden="true">A</kbd></button>
        <button className="ax-btn" disabled={!started || paused || finished} {...hold('right')}><span>Right</span><kbd aria-hidden="true">D</kbd></button>
        <button className="ax-btn ax-brake" disabled={!started || paused || finished} {...hold('brake')}><span>Brake</span><kbd aria-hidden="true">S</kbd></button>
        <button className="ax-btn ax-go" disabled={!started || paused || finished || game.boosts === 0} onClick={() => (boostAsked.current = true)}><span>Boost</span><kbd aria-hidden="true">W</kbd></button>
      </div>
    </div>
  )
}
