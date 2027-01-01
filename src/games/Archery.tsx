import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { ARROWS, STEADY_MS, current, finished, loose, newGame, scoreFor, sway, tens, total, type AState } from './archery/rules'
import './kit/kit.css'
import './archery/archery.css'

/** The view shows ±14 target units around the centre. */
const VIEW = 14
/** How big the target looks at the current arrow's distance. */
const scaleOf = (s: AState) => 1 - (s.ends[Math.min(current(s), ARROWS - 1)].distance - 18) / 130
const RINGS = ['#f5f5f5', '#f5f5f5', '#1c1c1c', '#1c1c1c', '#2f80ed', '#2f80ed', '#e5484d', '#e5484d', '#ffd23f', '#ffd23f']

export function Archery({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [game, setGame] = useState<AState>(() => newGame(base))
  const [aim, setAim] = useState({ x: 0, y: 0 })
  const [drawing, setDrawing] = useState<number | null>(null)
  const [held, setHeld] = useState(0)
  const [flying, setFlying] = useState(false)
  const [started, setStarted] = useState(false)
  const field = useRef<HTMLDivElement>(null)
  const keys = useRef(new Set<string>())
  const run = useReport(onFinish)

  const done = finished(game)
  const end = game.ends[Math.min(current(game), ARROWS - 1)]

  useLoop((dt) => {
    if (drawing !== null) setHeld(Date.now() - drawing)
    let dx = 0
    let dy = 0
    for (const k of keys.current) {
      if (k === 'ArrowLeft' || k === 'a') dx--
      if (k === 'ArrowRight' || k === 'd') dx++
      if (k === 'ArrowUp' || k === 'w') dy--
      if (k === 'ArrowDown' || k === 's') dy++
    }
    if (dx || dy) setAim((a) => ({ x: Math.max(-VIEW, Math.min(VIEW, a.x + dx * dt * 0.006)), y: Math.max(-VIEW, Math.min(VIEW, a.y + dy * dt * 0.006)) }))
  }, !done && started)

  const draw = useCallback(() => {
    if (done || flying || drawing !== null) return
    if (!started) {
      setStarted(true)
      run.start()
    }
    setDrawing(Date.now())
    setHeld(0)
  }, [done, flying, drawing, started, run])

  const release = useCallback(() => {
    if (drawing === null) return
    const ms = Date.now() - drawing
    setDrawing(null)
    const next = loose(game, aim.x / scaleOf(game), aim.y / scaleOf(game), ms)
    const shot = next.shots[next.shots.length - 1]
    playSound(shot && shot.points === 10 ? 'coin' : shot && shot.points ? 'hit' : 'bad')
    setGame(next)
    setFlying(true)
    setTimeout(() => setFlying(false), 450)
    if (finished(next)) run.report({ score: scoreFor(next), won: total(next) >= next.par, stats: { points: total(next), tens: tens(next), par: next.par } })
  }, [drawing, game, aim, run])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLButtonElement) return
      if (e.key === ' ') {
        e.preventDefault()
        if (!e.repeat) draw()
        return
      }
      if (/^(Arrow(Up|Down|Left|Right)|[wasd])$/.test(e.key)) {
        e.preventDefault()
        if (!started) {
          setStarted(true)
          run.start()
        }
        keys.current.add(e.key)
      }
    }
    const up = (e: KeyboardEvent) => {
      keys.current.delete(e.key)
      if (e.key === ' ') release()
    }
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    return () => {
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
    }
  }, [draw, release, started, run])

  const toTarget = (e: PointerEvent) => {
    const r = field.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width - 0.5) * 2 * VIEW, y: ((e.clientY - r.top) / r.height - 0.5) * 2 * VIEW }
  }
  const onDown = (e: PointerEvent) => {
    // Presses on the start and end cards belong to their buttons, not to the game.
    if ((e.target as Element).closest('.kit-panel')) return
    if (done) return
    e.preventDefault()
    field.current?.setPointerCapture?.(e.pointerId)
    setAim(toTarget(e))
    draw()
  }
  const onMove = (e: PointerEvent) => {
    if (drawing !== null || e.pointerType === 'mouse') setAim(toTarget(e))
  }

  const again = () => {
    setGame(newGame(`${base}-${round + 1}`))
    setRound(round + 1)
    setAim({ x: 0, y: 0 })
    setStarted(false)
  }

  const sw = drawing !== null ? sway(held, current(game)) : { x: 0, y: 0 }
  const scale = scaleOf(game)
  const sightX = aim.x + sw.x * scale
  const sightY = aim.y + sw.y * scale
  const last = game.shots[game.shots.length - 1]
  const windArrow = Math.max(-1, Math.min(1, end.wind / 4))
  return (
    <div className="ar">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Score</small>
          <strong>{total(game)}</strong>
        </div>
        <div>
          <small>Arrow</small>
          <strong>
            {Math.min(current(game) + 1, ARROWS)} / {ARROWS}
          </strong>
        </div>
        <div>
          <small>To beat</small>
          <strong data-testid="ar-par">{game.par}</strong>
        </div>
        <div>
          <small>Distance</small>
          <strong data-testid="ar-distance">{end.distance} m</strong>
        </div>
        <div>
          <small>Wind</small>
          <strong data-testid="ar-wind">
            {end.wind === 0 ? 'Calm' : `${Math.abs(end.wind).toFixed(1)} ${end.wind > 0 ? '→' : '←'}`}
          </strong>
        </div>
      </div>
      <div className="ar-field kit-field" ref={field} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={release} onPointerCancel={release} data-drawing={drawing !== null || undefined}>
        <svg viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`} aria-label={`Target at ${end.distance} metres`} role="img">
          <defs>
            <linearGradient id="ar-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7ec8ff" />
              <stop offset=".6" stopColor="#cfeaff" />
              <stop offset=".6" stopColor="#5fae55" />
              <stop offset="1" stopColor="#2f7a3a" />
            </linearGradient>
          </defs>
          <rect x={-VIEW} y={-VIEW} width={VIEW * 2} height={VIEW * 2} fill="url(#ar-sky)" />
          {[[-10, -9], [6, -11], [-3, -12]].map(([x, y], i) => (
            <g key={i} className="ar-cloud" transform={`translate(${x} ${y})`}>
              <ellipse rx="3" ry="1.1" />
              <ellipse cx="1.6" cy="-.6" rx="1.8" ry="1" />
            </g>
          ))}
          <g className="ar-flag" transform={`translate(${VIEW - 3} 2.2)`}>
            <line x1="0" y1="0" x2="0" y2="-6" />
            <path d={`M0 -6 Q${windArrow * 2} ${-5.4} ${windArrow * 4 + (windArrow >= 0 ? 0.5 : -0.5)} -5 L0 -4.2 Z`} />
          </g>
          <g transform={`scale(${scale})`}>
            <rect x="-1.2" y="8" width="2.4" height="8" fill="#6b4a22" />
            <rect x="-11.6" y="-11.6" width="23.2" height="23.2" rx="2" fill="#d9b77a" stroke="#a7834a" strokeWidth=".3" />
            {RINGS.map((c, i) => (
              <circle key={i} r={10 - i} fill={c} stroke={i === 2 || i === 3 ? '#555' : '#0004'} strokeWidth=".06" />
            ))}
            <circle r=".25" fill="#0006" />
            {game.shots.map((s, i) => (
              <g key={i} className="ar-hit" data-last={i === game.shots.length - 1 || undefined} transform={`translate(${s.x} ${s.y})`}>
                <circle r=".32" />
                <line x1="0" y1="0" x2=".9" y2="-.9" />
              </g>
            ))}
          </g>
          {!done ? (
            <g className="ar-sight" data-steady={held < STEADY_MS || undefined} transform={`translate(${sightX} ${sightY})`}>
              <circle r="1.4" />
              <line x1="-2.4" y1="0" x2="-.7" y2="0" />
              <line x1=".7" y1="0" x2="2.4" y2="0" />
              <line x1="0" y1="-2.4" x2="0" y2="-.7" />
              <line x1="0" y1=".7" x2="0" y2="2.4" />
            </g>
          ) : null}
        </svg>
        {drawing !== null ? (
          <div className="ar-draw" aria-hidden="true">
            <i style={{ width: `${Math.min(100, (held / STEADY_MS) * 100)}%` }} data-tired={held > STEADY_MS || undefined} />
          </div>
        ) : null}
        {last && flying ? (
          <div className="ar-call kit-anim" key={game.shots.length} data-testid="ar-call">
            {last.points ? `${last.points}` : 'Miss'}
          </div>
        ) : null}
        {!started && !done ? (
          <Panel title="Archery">
            <span>Ten arrows, and a score to beat. Hold to draw, aim, and let go to shoot. Arrows drop over distance and drift with the wind, so aim a little high and into the wind. The sight stays steady for two seconds, then starts to wobble.</span>
            <button type="button" className="primary-btn" onClick={() => {
              setStarted(true)
              run.start()
            }}>
              Start
            </button>
          </Panel>
        ) : null}
        {done ? (
          <Panel title={total(game) >= game.par ? 'You beat the score!' : 'Round over'} result={total(game) >= game.par ? 'win' : 'lose'}>
            <span>
              {total(game)} points against {game.par} to beat · {tens(game)} ten{tens(game) === 1 ? '' : 's'}
            </span>
            <span className="kit-big">{scoreFor(game)}</span>
            <button type="button" className="primary-btn" onClick={again}>
              Shoot again
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Press and hold on the target to draw, move to aim, release to shoot. Keys: arrows or W A S D aim, hold Space to draw and let go to shoot.</p>
    </div>
  )
}
