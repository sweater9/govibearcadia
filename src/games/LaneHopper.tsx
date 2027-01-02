import { useCallback, useEffect, useRef, useState } from 'react'
import { createRandom } from '../lib/rng'
import { levelPace } from '../lib/levels'
import type { GameProps } from '../types'
import { PauseButton, PausedCard } from './kit/Pause'
import { usePause } from './kit/usePause'
import { Eagle, Frog, Tree, Vehicle } from './hopper/Art'
import { COLS, IDLE_LIMIT, carsAt, hop, newGame, rowAt, score, start, step, type Dir, type State } from './hopper/rules'
import './hopper/hopper.css'

const ROWS = 9
const KEYS: Record<string, Dir> = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' }
const TINTS = ['#ff7a59', '#ffd166', '#9b8cff', '#5eead4', '#f472b6']

export function LaneHopper({ onFinish, seed, level = 1 }: GameProps) {
  const pace = levelPace(level)
  const [base] = useState(() => seed ?? String(createRandom()()))
  const [run, setRun] = useState(0)
  const [game, setGameState] = useState<State>(() => newGame(base))
  const current = useRef(game)
  const startedAt = useRef(0)
  const reported = useRef(false)
  const finish = useRef(onFinish)
  finish.current = onFinish
  const [best, setBest] = useState(0)
  const facing = useRef(0)

  const pause = usePause(game.status === 'playing')
  const { on: pausedNow, begin: beginPauses, ms: pausedMs } = pause

  /** Every transition comes through here, from event handlers or the animation callback, never from a state updater. */
  const apply = useCallback((next: State) => {
    const before = current.current
    if (next === before || pausedNow.current) return // nothing moves while paused
    // Which way the frog looks: the way it last hopped.
    if (next.row !== before.row) facing.current = next.row > before.row ? 0 : 180
    else if (next.col !== before.col) facing.current = next.col > before.col ? 90 : -90
    current.current = next
    setGameState(next)
    if (before.status === 'ready' && next.status === 'playing') {
      startedAt.current = Date.now()
      beginPauses()
    }
    if (next.status === 'dead' && !reported.current) {
      reported.current = true
      const points = score(next)
      setBest((b) => Math.max(b, points))
      finish.current({ score: points, durationMs: Math.max(0, Date.now() - startedAt.current - pausedMs()), won: false, stats: { rows: next.best, eagle: next.cause === 'eagle' ? 1 : 0 } })
    }
  }, [pausedNow, beginPauses, pausedMs])

  const restart = () => {
    reported.current = false
    const fresh = newGame(run === 0 ? `${base}-1` : `${base}-${run + 1}`)
    current.current = fresh
    facing.current = 0
    setGameState(fresh)
    setRun(run + 1)
  }

  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const frame = (now: number) => {
      const dt = Math.min(50, now - last)
      last = now
      if (current.current.status === 'playing') apply(step(current.current, dt * pace))
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [apply, pace])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const dir = KEYS[e.key.toLowerCase()]
      if (dir) apply(hop(current.current, dir))
      else if ((e.key === ' ' || e.key === 'Enter') && current.current.status === 'ready') apply(start(current.current))
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [apply])

  const { status, row, col, t } = game
  const cam = Math.max(0, game.best - 2)
  const visible = Array.from({ length: ROWS }, (_, i) => cam + i)
  const pct = (n: number) => `${(n * 100) / COLS}%`
  const eagle = Math.max(0, Math.min(1, game.idle / IDLE_LIMIT))
  const pad = (dir: Dir, label: string, glyph: string) => (
    <button type="button" aria-label={label} className={`hp-${dir}`} onPointerDown={(e) => { e.stopPropagation(); apply(hop(current.current, dir)) }} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') e.stopPropagation() }}>{glyph}</button>
  )

  return (
    <div className="hp">
      <div className="hp-stats">
        <span>Rows <b>{score(game)}</b></span>
        {best > 0 && <span className="kit-session-best">Best <b>{best}</b></span>}
        <span className="hp-eagle" aria-hidden="true"><i style={{ width: `${eagle * 100}%` }} data-warn={eagle > 0.6} /></span>
        <PauseButton paused={pause.paused} disabled={status !== 'playing'} onToggle={pause.toggle} />
      </div>
      <div className="hp-field" data-status={pause.paused ? 'paused' : status} data-row={row} data-col={col} style={{ '--cols': COLS, '--rows': ROWS } as React.CSSProperties}>
        {visible.map((r) => {
          const def = rowAt(game.seed, r)
          return (
            <div key={r} className={`hp-row hp-${def.kind}`} data-alt={r % 2 || undefined} data-joins={def.kind === 'road' && rowAt(game.seed, r + 1).kind === 'road' ? true : undefined} style={{ bottom: `${((r - cam) * 100) / ROWS}%` }}>
              {def.trees.map((c) => <span key={c} className="hp-tree" style={{ left: pct(c) }}><Tree kind={(r * 7 + c * 3) % 5 === 0 ? 2 : (r + c) % 3 === 0 ? 1 : 0} /></span>)}
              {carsAt(def, t).map((c, i) => {
                // Cars slide in and out of the edges; the row hides whatever is past them.
                if (c.x + c.length <= 0 || c.x >= COLS) return null
                return <span key={i} className="hp-car" style={{ left: pct(c.x), width: pct(c.length) }}><Vehicle long={def.length > 1} tint={TINTS[r % TINTS.length]} dir={def.dir} /></span>
              })}
            </div>
          )
        })}
        <span className="hp-me" role="img" aria-label={`Frog, row ${row}, column ${col + 1}`} style={{ left: pct(col), bottom: `${((row - cam) * 100) / ROWS}%` }} data-end={game.cause ?? undefined}>
          {/* A new key on every hop replays the squash. */}
          <i style={{ transform: `rotate(${facing.current}deg)` }}><b key={`${row}:${col}`}><Frog /></b></i>
        </span>
        {eagle > 0.45 ? <span className="hp-shadow" aria-hidden="true" data-swoop={game.cause === 'eagle' || undefined} style={{ left: pct(col + 0.5), bottom: `${((row - cam + 0.5) * 100) / ROWS}%`, opacity: 0.15 + (eagle - 0.45) * 0.9, '--near': 2.4 - eagle * 1.3 } as React.CSSProperties}><Eagle /></span> : null}
        {(status !== 'playing' || pause.paused) && (
          <div className="hp-over" role="status">
            {pause.paused ? <PausedCard onResume={pause.resume} /> : status === 'ready' ? (
              <>
                <strong>Lane Hopper</strong>
                <span>Hop forward across the roads. Arrow keys or the pad. Do not linger: the eagle is watching.</span>
                <button type="button" className="primary-btn" onClick={() => apply(start(current.current))}>Start</button>
              </>
            ) : (
              <>
                <strong>{game.cause === 'eagle' ? 'Caught by the eagle!' : 'Squashed!'}</strong>
                <span>{score(game)} rows crossed</span>
                <button type="button" className="primary-btn" onClick={restart}>Play again</button>
              </>
            )}
          </div>
        )}
      </div>
      <div className="hp-pad">
        {pad('left', 'Hop left', '◀')}{pad('up', 'Hop forward', '▲')}{pad('down', 'Hop back', '▼')}{pad('right', 'Hop right', '▶')}
      </div>
    </div>
  )
}
