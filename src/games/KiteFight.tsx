import { useCallback, useEffect, useRef, useState } from 'react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { PauseButton, PausedPanel } from './kit/Pause'
import { usePause } from './kit/usePause'
import { BOUT_MS, GROUND, LIVES, RIVALS, SKY_H, SKY_W, TENSION_MS, crossing, newGame, scoreFor, start, step, won, type KState, type Kite } from './kite/rules'
import './kit/kit.css'
import './kite/kite.css'

const RIVAL_COLOURS = ['#ff9f1c', '#a78bfa', '#3fd08a', '#ff4fd8', '#ffd23f']

function KiteShape({ k, colour, tail }: { k: Kite; colour: string; tail: string }) {
  // The nose of the kite points along its heading.
  const deg = (k.heading * 180) / Math.PI + 90
  return (
    <g transform={`translate(${k.x} ${k.y}) rotate(${deg})`} className="kf-kite" data-pulling={k.pulling || undefined}>
      <path d="M0 -6 L4.6 0 L0 6.5 L-4.6 0 Z" fill={colour} stroke="#0008" strokeWidth=".3" />
      <path d="M0 -6 L0 6.5 M-4.6 0 L4.6 0" stroke="#ffffffa0" strokeWidth=".25" />
      <path d="M-4.6 0 Q0 -3 4.6 0" fill="none" stroke="#fff6" strokeWidth=".3" />
      <path d={`M0 6.5 q1.5 2 0 4 q-1.5 2 0 4`} fill="none" stroke={tail} strokeWidth=".7" />
    </g>
  )
}

export function KiteFight({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [game, setGameState] = useState<KState>(() => newGame(base))
  const current = useRef(game)
  const pulling = useRef(false)
  const steer = useRef({ left: false, right: false })
  const [holding, setHolding] = useState(false)
  const run = useReport(onFinish)
  const live = game.status === 'playing' || game.status === 'between'
  const pause = usePause(live)
  const { on: pausedNow, begin: beginPauses, ms: pausedMs } = pause

  const apply = useCallback(
    (next: KState) => {
      const before = current.current
      if (next === before || pausedNow.current) return // nothing moves while paused
      current.current = next
      setGameState(next)
      if (before.status === 'ready' && next.status === 'playing') {
        run.start()
        beginPauses()
      }
      if (before.status === 'playing' && next.status === 'between') playSound(next.result === 'cut' ? 'good' : next.result === 'lost' ? 'bad' : 'tap')
      if (next.status === 'over' && before.status !== 'over') run.report({ score: scoreFor(next), won: won(next), stats: { cuts: next.cuts, kitesLost: LIVES - next.lives } }, pausedMs())
    },
    [run, pausedNow, beginPauses, pausedMs],
  )

  useLoop((dt) => apply(step(current.current, dt, pulling.current, (steer.current.right ? 1 : 0) - (steer.current.left ? 1 : 0))), live && !pause.paused)

  const hold = (on: boolean) => {
    pulling.current = on
    setHolding(on)
  }
  // A key or finger let go while paused must not still be pulling afterwards.
  useEffect(() => {
    if (!pause.paused) return
    pulling.current = false
    setHolding(false)
    steer.current = { left: false, right: false }
  }, [pause.paused])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLButtonElement) return
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault()
        if (current.current.status === 'ready') apply(start(current.current))
        hold(true)
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault()
        steer.current.left = true
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault()
        steer.current.right = true
      }
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') hold(false)
      else if (e.key === 'ArrowLeft' || e.key === 'a') steer.current.left = false
      else if (e.key === 'ArrowRight' || e.key === 'd') steer.current.right = false
    }
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    return () => {
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
    }
  }, [apply])

  const again = () => {
    const fresh = newGame(`${base}-${round + 1}`)
    current.current = fresh
    setRound(round + 1)
    apply(start(fresh))
  }

  const { you, rival, status } = game
  const cross = status === 'playing' ? crossing(you, rival) : null
  const colour = RIVAL_COLOURS[Math.min(game.bout, RIVALS - 1)]
  return (
    <div className="kf">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Score</small>
          <strong>{scoreFor(game)}</strong>
        </div>
        <div>
          <small>Kites cut</small>
          <strong data-testid="kf-cuts">
            {game.cuts} / {RIVALS}
          </strong>
        </div>
        <div>
          <small>Bout</small>
          <strong data-testid="kf-clock">{Math.ceil(Math.max(0, BOUT_MS - game.boutT) / 1000)} s</strong>
        </div>
        <div>
          <small>Your kites</small>
          <strong aria-label={`${game.lives} of ${LIVES} kites`}>{'♥'.repeat(game.lives)}{'♡'.repeat(LIVES - game.lives)}</strong>
        </div>
        <PauseButton paused={pause.paused} disabled={!live} onToggle={pause.toggle} />
      </div>
      <div
        className="kf-field kit-field"
        data-status={pause.paused ? 'paused' : status}
        onPointerDown={(e) => {
          if ((e.target as Element).closest('.kit-panel')) return
          e.preventDefault()
          if (status === 'playing') hold(true)
        }}
        onPointerUp={() => hold(false)}
        onPointerLeave={() => hold(false)}
        onPointerCancel={() => hold(false)}
      >
        <svg viewBox={`0 0 ${SKY_W} ${SKY_H}`} aria-label="The sky over the rooftops" role="img">
          <defs>
            <linearGradient id="kf-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3aa0e8" />
              <stop offset=".7" stopColor="#9fd6ff" />
              <stop offset="1" stopColor="#ffe2b0" />
            </linearGradient>
          </defs>
          <rect width={SKY_W} height={SKY_H} fill="url(#kf-sky)" />
          <circle cx="98" cy="16" r="7" fill="#fff4c4" opacity=".9" />
          {[[18, 14], [58, 10], [84, 28]].map(([x, y], i) => (
            <g key={i} className="kf-cloud" transform={`translate(${x} ${y})`}>
              <ellipse rx="7" ry="2.2" />
              <ellipse cx="3" cy="-1.4" rx="4" ry="2" />
            </g>
          ))}
          <path className="kf-roofs" d={`M0 ${SKY_H} V80 h10 v-6 h8 v6 h6 v-10 l5 -4 l5 4 v10 h12 v-5 h10 v5 h8 v-8 h9 v8 h8 v-4 h11 v4 h7 v-9 l4 -3 l4 3 v9 h13 V${SKY_H} Z`} />
          <line x1="0" y1={GROUND} x2={SKY_W} y2={GROUND} className="kf-ground" />
          <line className="kf-string" x1={you.anchor.x} y1={you.anchor.y} x2={you.x} y2={you.y} data-worn={you.health < 0.5 || undefined} />
          <line className="kf-string kf-rival" x1={rival.anchor.x} y1={rival.anchor.y} x2={rival.x} y2={rival.y} data-worn={rival.health < 0.5 || undefined} />
          {cross ? (
            <g className="kf-spark kit-anim" transform={`translate(${cross.x} ${cross.y})`}>
              <circle r="2.2" />
              <path d="M-3 0 H3 M0 -3 V3 M-2 -2 L2 2 M-2 2 L2 -2" />
            </g>
          ) : null}
          <KiteShape k={rival} colour={colour} tail="#fff" />
          <KiteShape k={you} colour="#e5484d" tail="#ffd23f" />
          <g className="kf-flyer" transform={`translate(${you.anchor.x} ${GROUND - 2})`} data-pulling={holding || undefined}>
            <circle cy="-6" r="1.8" />
            <path d="M0 -4 V1 M0 -2 L2.5 -4.5 M0 1 L-1.5 5 M0 1 L1.5 5" />
          </g>
          <g className="kf-flyer kf-them" transform={`translate(${rival.anchor.x} ${GROUND - 2})`}>
            <circle cy="-6" r="1.8" />
            <path d="M0 -4 V1 M0 -2 L-2.5 -4.5 M0 1 L-1.5 5 M0 1 L1.5 5" />
          </g>
        </svg>
        <div className="kf-meters" aria-hidden="true">
          <span data-taut={you.stalled || you.held > TENSION_MS * 0.7 || undefined}>
            {you.stalled ? 'Line taut: let go' : 'Your string'} <i style={{ width: `${you.health * 100}%` }} />
          </span>
          <span>
            Rival string <i style={{ width: `${rival.health * 100}%` }} />
          </span>
        </div>
        {status === 'between' ? (
          <div className="kf-call kit-anim" data-result={game.result}>
            {game.result === 'cut' ? 'Kai po che! Cut!' : game.result === 'calm' ? 'The wind dropped. Fly it again' : 'Your kite is gone!'}
          </div>
        ) : null}
        {pause.paused ? <PausedPanel onResume={pause.resume} /> : null}
        {status === 'ready' ? (
          <Panel title="Kite Fight">
            <span>Your red kite spins while the line is slack and darts where its nose points while you pull. Cross your string over a rival's and pull to saw through it. Pull too long and the line goes taut, so let it out now and then. Cut five rivals; you have three kites.</span>
            <span>Hold anywhere, or hold Space, to pull. Arrow keys turn the kite a little.</span>
            <button type="button" className="primary-btn" onClick={() => apply(start(current.current))}>
              Fly
            </button>
          </Panel>
        ) : null}
        {status === 'over' ? (
          <Panel title={won(game) ? 'You rule the sky!' : 'Out of kites'} result={won(game) ? 'win' : 'lose'}>
            <span>
              {game.cuts} of {RIVALS} rivals cut
            </span>
            <span className="kit-big">{scoreFor(game)}</span>
            <button type="button" className="primary-btn" onClick={again}>
              Fly again
            </button>
          </Panel>
        ) : null}
      </div>
    </div>
  )
}
