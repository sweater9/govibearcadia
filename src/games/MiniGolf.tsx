import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { BALL, CUP, MAX_STROKES, finished, holePoints, newGame, nextHole, par, pickUp, putt, scoreFor, step, totalStrokes, type GState } from './golf/rules'
import './kit/kit.css'
import './golf/golf.css'

const W = 100
const H = 150
const PULL = 42

const verdict = (strokes: number, p: number) => (strokes === 1 ? 'Hole in one!' : strokes - p <= -2 ? 'Eagle!' : strokes - p === -1 ? 'Birdie!' : strokes === p ? 'Par' : strokes - p === 1 ? 'Bogey' : `${strokes - p} over par`)

export function MiniGolf({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [game, setGameState] = useState<GState>(() => newGame(base))
  const current = useRef(game)
  const field = useRef<HTMLDivElement>(null)
  const [aim, setAim] = useState({ angle: -Math.PI / 2, power: 0.5 })
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null)
  const run = useReport(onFinish)
  const startedRef = useRef(false)

  const apply = useCallback(
    (next: GState) => {
      if (next === current.current) return
      if (next.sunk && !current.current.sunk && next.ball.x === next.holes[next.hole].cup[0] && next.ball.y === next.holes[next.hole].cup[1]) playSound('coin')
      current.current = next
      setGameState(next)
      if (finished(next)) run.report({ score: scoreFor(next), won: totalStrokes(next) <= par(next), stats: { strokes: totalStrokes(next), par: par(next), holesInOne: next.strokes.filter((n) => n === 1).length } })
    },
    [run],
  )

  useLoop((dt) => apply(pickUp(step(current.current, dt))), game.moving)

  const shoot = useCallback(
    (angle: number, power: number) => {
      if (!startedRef.current) {
        startedRef.current = true
        run.start()
      }
      playSound('clack')
      apply(putt(current.current, angle, power))
    },
    [apply, run],
  )
  const advance = useCallback(() => {
    const g = current.current
    if (g.sunk && !finished(g)) {
      apply(nextHole(g))
      setAim({ angle: -Math.PI / 2, power: 0.5 })
    }
  }, [apply])

  // A missed stroke limit picks the ball up.
  useEffect(() => {
    if (!game.moving && !game.sunk) apply(pickUp(game))
  }, [game, apply])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const g = current.current
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') setAim((a) => ({ ...a, angle: a.angle + (e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? 0.01 : 0.05) }))
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') setAim((a) => ({ ...a, power: Math.max(0.05, Math.min(1, a.power + (e.key === 'ArrowUp' ? 0.05 : -0.05))) }))
      else if (e.key === ' ' || e.key === 'Enter') {
        if (e.target instanceof HTMLButtonElement) return
        if (g.sunk) advance()
        else shoot(aim.angle, aim.power)
      } else return
      e.preventDefault()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [aim, shoot, advance])

  const toGreen = (e: PointerEvent) => {
    const r = field.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }
  const ready = !game.moving && !game.sunk
  const onDown = (e: PointerEvent) => {
    // Presses on the start and end cards belong to their buttons, not to the game.
    if ((e.target as Element).closest('.kit-panel')) return
    if (!ready) return
    e.preventDefault()
    field.current?.setPointerCapture?.(e.pointerId)
    setDrag(toGreen(e))
  }
  const onMove = (e: PointerEvent) => {
    if (!drag) return
    const p = toGreen(e)
    const dx = drag.x - p.x
    const dy = drag.y - p.y
    const len = Math.hypot(dx, dy)
    if (len > 1.5) setAim({ angle: Math.atan2(dy, dx), power: Math.min(1, len / PULL) })
  }
  const onUp = (e: PointerEvent) => {
    if (!drag) return
    const p = toGreen(e)
    setDrag(null)
    if (Math.hypot(drag.x - p.x, drag.y - p.y) > 3) shoot(aim.angle, aim.power)
  }

  const again = () => {
    const fresh = newGame(`${base}-${round + 1}`)
    current.current = fresh
    startedRef.current = false
    setRound(round + 1)
    setAim({ angle: -Math.PI / 2, power: 0.5 })
    setGameState(fresh)
  }

  const h = game.holes[game.hole]
  const strokes = game.strokes[game.hole]
  const poly = (pts: [number, number][]) => pts.map((p) => p.join(',')).join(' ')
  const done = finished(game)
  const lineLen = 8 + aim.power * 26
  return (
    <div className="mg">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Hole</small>
          <strong>
            {game.hole + 1} / {game.holes.length}
          </strong>
        </div>
        <div>
          <small>Par</small>
          <strong>{h.par}</strong>
        </div>
        <div>
          <small>Strokes</small>
          <strong data-testid="mg-strokes">{strokes}</strong>
        </div>
        <div>
          <small>Score</small>
          <strong>{scoreFor(game)}</strong>
        </div>
      </div>
      <div className="mg-field kit-field" ref={field} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)} data-ready={ready || undefined}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-label={`Hole ${game.hole + 1}, ${h.name}, par ${h.par}`} role="img">
          <defs>
            <pattern id="mg-turf" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
              <rect width="6" height="6" fill="#2fa35c" />
              <rect width="3" height="6" fill="#33ad62" />
            </pattern>
            <radialGradient id="mg-ball" cx=".35" cy=".3" r=".8">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#c9d3e0" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="#0c2a1c" />
          <polygon points={poly(h.outer)} className="mg-wall" />
          <polygon points={poly(h.outer)} fill="url(#mg-turf)" />
          {h.sand.map(([x1, y1, x2, y2], i) => (
            <rect key={i} className="mg-sand" x={x1} y={y1} width={x2 - x1} height={y2 - y1} rx="5" />
          ))}
          {h.blocks.map((b, i) => (
            <polygon key={i} points={poly(b)} className="mg-block" />
          ))}
          {h.bumpers.map(([x, y, r], i) => (
            <g key={i} className="mg-bumper">
              <circle cx={x} cy={y} r={r} />
              <circle cx={x} cy={y} r={r * 0.45} />
            </g>
          ))}
          <circle className="mg-tee" cx={h.tee[0]} cy={h.tee[1]} r="2.6" />
          <circle className="mg-cup" cx={h.cup[0]} cy={h.cup[1]} r={CUP} />
          {!game.sunk ? (
            <g className="mg-flag" transform={`translate(${h.cup[0]} ${h.cup[1]})`}>
              <line x1="0" y1="0" x2="0" y2="-14" />
              <path d="M0 -14 L8 -11 L0 -8 Z" />
            </g>
          ) : null}
          {ready ? (
            <g className="mg-aim">
              <line x1={game.ball.x} y1={game.ball.y} x2={game.ball.x + Math.cos(aim.angle) * lineLen} y2={game.ball.y + Math.sin(aim.angle) * lineLen} style={{ stroke: `hsl(${120 - aim.power * 120} 90% 60%)` }} />
              <circle cx={game.ball.x + Math.cos(aim.angle) * lineLen} cy={game.ball.y + Math.sin(aim.angle) * lineLen} r="1.2" />
            </g>
          ) : null}
          <ellipse cx={game.ball.x + 0.6} cy={game.ball.y + 1.2} rx={BALL} ry={BALL * 0.6} fill="#0006" />
          <circle className="mg-ball" cx={game.ball.x} cy={game.ball.y} r={BALL} fill="url(#mg-ball)" opacity={game.sunk ? 0 : 1} />
        </svg>
        <div className="mg-power" aria-hidden="true">
          <i style={{ height: `${aim.power * 100}%` }} />
        </div>
        <span className="mg-name">{h.name}</span>
        {game.sunk && !done ? (
          <Panel title={strokes >= MAX_STROKES && game.ball.x !== h.cup[0] ? 'Picked up' : verdict(strokes, h.par)} className="mg-result">
            <span>
              {strokes} stroke{strokes === 1 ? '' : 's'} · +{holePoints(strokes, h.par)}
            </span>
            <button type="button" className="primary-btn" onClick={advance}>
              Next hole
            </button>
          </Panel>
        ) : null}
        {done ? (
          <Panel title="Course complete" result={totalStrokes(game) <= par(game) ? 'win' : 'lose'}>
            <span>
              {totalStrokes(game)} strokes on a par {par(game)} course
            </span>
            <span className="kit-big">{scoreFor(game)}</span>
            <ol className="mg-result-holes">
              {game.holes.map((hh, i) => (
                <li key={i}>
                  {hh.name}: {game.strokes[i]} (par {hh.par})
                </li>
              ))}
            </ol>
            <button type="button" className="primary-btn" onClick={again}>
              Play a new course
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Drag back from anywhere on the green and let go to putt; the further you pull, the harder the shot. Keys: left and right aim, up and down set power, Space putts. Sand slows the ball; posts bounce it.</p>
    </div>
  )
}
