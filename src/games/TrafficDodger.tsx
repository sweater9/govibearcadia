import { useCallback, useEffect, useRef, useState } from 'react'
import { createRandom } from '../lib/rng'
import { levelPace } from '../lib/levels'
import type { GameProps } from '../types'
import { PauseButton, PausedCard } from './kit/Pause'
import { usePause } from './kit/usePause'
import { PlayerCar, Roadside, TrafficCar } from './traffic/Cars'
import { CAR_H, LANES, PLAYER_TOP, move, newGame, score, speedAt, start, step, type State } from './traffic/rules'
import './traffic/traffic.css'

const TINTS = ['#ff7a59', '#ffd166', '#9b8cff', '#5eead4', '#f472b6']

export function TrafficDodger({ onFinish, seed, level = 1 }: GameProps) {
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

  const pause = usePause(game.status === 'playing')
  const { on: pausedNow, begin: beginPauses, ms: pausedMs } = pause

  /** Every transition comes through here, from event handlers or the animation callback, never from a state updater. */
  const apply = useCallback((next: State) => {
    const before = current.current
    if (next === before || pausedNow.current) return // nothing moves while paused
    current.current = next
    setGameState(next)
    if (before.status === 'ready' && next.status === 'playing') {
      startedAt.current = Date.now()
      beginPauses()
    }
    if (next.status === 'crashed' && !reported.current) {
      reported.current = true
      const points = score(next)
      setBest((b) => Math.max(b, points))
      finish.current({ score: points, durationMs: Math.max(0, Date.now() - startedAt.current - pausedMs()), won: false, stats: { distance: Math.floor(next.distance), passed: next.passed } })
    }
  }, [pausedNow, beginPauses, pausedMs])

  const restart = () => {
    reported.current = false
    const fresh = newGame(run === 0 ? `${base}-1` : `${base}-${run + 1}`)
    current.current = fresh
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
      const k = e.key.toLowerCase()
      if (k === 'arrowleft' || k === 'a') apply(move(current.current, -1))
      else if (k === 'arrowright' || k === 'd') apply(move(current.current, 1))
      else if ((k === ' ' || k === 'enter') && current.current.status === 'ready') apply(start(current.current))
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [apply])

  const { status, lane, cars } = game
  const speed = speedAt(game.distance)
  // The road slides past at the same speed as the traffic: two percent of the field for every metre.
  const slid = game.distance * 2
  const steer = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return
    const box = e.currentTarget.getBoundingClientRect()
    apply(move(current.current, e.clientX < box.left + box.width / 2 ? -1 : 1))
  }
  return (
    <div className="tr">
      <div className="tr-stats">
        <span>Score <b aria-live="off">{score(game)}</b></span>
        <span>Speed <b>{Math.round(speed * 1.6)} km/h</b></span>
        {best > 0 && <span className="kit-session-best">Best <b>{best}</b></span>}
        <PauseButton paused={pause.paused} disabled={status !== 'playing'} onToggle={pause.toggle} />
      </div>
      <div className="tr-scene" onPointerDown={steer}>
      {[false, true].map((right) => (
        <div key={String(right)} className="tr-verge" data-side={right ? 'right' : 'left'} aria-hidden="true">
          <div style={{ transform: `translateY(${(slid % 100) / 2}%)` }}><Roadside flip={right} /><Roadside flip={right} /></div>
        </div>
      ))}
      <div
        className="tr-field"
        data-status={pause.paused ? 'paused' : status}
        data-lane={lane}
        style={{ '--lanes': LANES } as React.CSSProperties}
      >
        <div className="tr-road" aria-hidden="true" style={{ transform: `translateY(${((slid % 20) / 120) * 100}%)` }} />
        <div className="tr-rush" aria-hidden="true" style={{ opacity: status === 'playing' ? Math.max(0, Math.min(0.5, (speed - 48) / 70)) : 0 }}><i style={{ transform: `translateY(${((slid * 2.5) % 100) / 2}%)` }} /></div>
        {cars.map((c) => <span key={c.id} className="tr-car" style={{ left: `${(c.lane * 100) / LANES}%`, top: `${c.y}%`, height: `${CAR_H}%`, }}><TrafficCar kind={c.id % 4} tint={TINTS[c.id % TINTS.length]} /></span>)}
        <span className="tr-car tr-me" role="img" aria-label={`Your car, lane ${lane + 1} of ${LANES}`} style={{ left: `${(lane * 100) / LANES}%`, top: `${PLAYER_TOP}%`, height: `${CAR_H}%` }}><PlayerCar /></span>
        {(status !== 'playing' || pause.paused) && (
          <div className="tr-over" role="status">
            {pause.paused ? <PausedCard onResume={pause.resume} /> : status === 'ready' ? (
              <>
                <strong>Traffic Dodger</strong>
                <span>Switch lanes to avoid the cars. Left and right keys, or tap the sides.</span>
                <button type="button" className="primary-btn" onClick={() => apply(start(current.current))}>Start</button>
              </>
            ) : (
              <>
                <strong>Crash!</strong>
                <span>Score {score(game)} · {Math.floor(game.distance)} m · {game.passed} cars passed</span>
                <button type="button" className="primary-btn" onClick={restart}>Play again</button>
              </>
            )}
          </div>
        )}
      </div>
      </div>
      <div className="tr-pad">
        <button type="button" aria-label="Move left" onPointerDown={(e) => { e.stopPropagation(); apply(move(current.current, -1)) }} onKeyDown={(e) => e.stopPropagation()}>◀</button>
        <button type="button" aria-label="Move right" onPointerDown={(e) => { e.stopPropagation(); apply(move(current.current, 1)) }} onKeyDown={(e) => e.stopPropagation()}>▶</button>
      </div>
    </div>
  )
}
