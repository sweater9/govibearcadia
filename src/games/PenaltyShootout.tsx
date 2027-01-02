import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRandom } from '../lib/rng'
import { byStrength } from '../lib/computerPlayers'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { KICKS, cpuShot, isOver, keep, newGame, nextKicker, scoreFor, shoot, tally, winner, type Kick, type PState, type Pt } from './penalty/rules'
import './kit/kit.css'
import './penalty/penalty.css'

const W = 160
const H = 100
const GX = (x: number) => 80 + x * 50
const GY = (y: number) => 78 - y * 50
const SPOT = { x: 80, y: 96 }
const FLIGHT = 620
const RUNUP = 1100
const POWER_PERIOD = 1300

type Phase = 'intro' | 'aim' | 'power' | 'runup' | 'incoming' | 'flight' | 'result' | 'over'
type CpuShot = ReturnType<typeof cpuShot>

const DIVE_KEYS: Record<string, Pt> = { ArrowLeft: { x: -0.65, y: 0.25 }, ArrowRight: { x: 0.65, y: 0.25 }, ArrowUp: { x: 0, y: 0.75 }, ArrowDown: { x: 0, y: 0.15 }, q: { x: -0.65, y: 0.72 }, e: { x: 0.65, y: 0.72 } }
const NOTE: Record<Kick['note'], string> = { goal: 'Goal!', saved: 'Saved!', wide: 'Wide!', over: 'Over the bar!', post: 'Off the post!' }

export function PenaltyShootout({ onFinish, seed, computer }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [game, setGame] = useState<PState>(() => newGame(base))
  const [phase, setPhase] = useState<Phase>('intro')
  const [aim, setAim] = useState<Pt>({ x: 0.5, y: 0.5 })
  const [clock, setClockState] = useState(0)
  // The loop reads the clock from a ref, so several frames between two renders still add up.
  const clockRef = useRef(0)
  const setClock = useCallback((ms: number) => {
    clockRef.current = ms
    setClockState(ms)
  }, [])
  const [kick, setKick] = useState<Kick | null>(null)
  const [shot, setShot] = useState<CpuShot | null>(null)
  const [dive, setDive] = useState<Pt | null>(null)
  const [power, setPower] = useState(0)
  const field = useRef<HTMLDivElement>(null)
  const run = useReport(onFinish)
  const skill = byStrength(computer, [0.15, 0.3, 0.45, 0.6, 0.75], 0.45)

  /** Records a kick and lets the ball finish its flight; `from` is how far through the flight it already is. */
  const finishKick = useCallback(
    (next: PState, k: Kick, from = 0) => {
      playSound('hit')
      setGame(next)
      setKick(k)
      setClock(from)
      setPhase('flight')
    },
    [setClock],
  )

  // After a kick: show the result, then move on to the next kick or the end.
  useEffect(() => {
    if (phase !== 'result') return
    const t = setTimeout(() => {
      setKick(null)
      setDive(null)
      setShot(null)
      if (isOver(game)) {
        setPhase('over')
        const w = winner(game)
        const t2 = tally(game)
        run.report({ score: scoreFor(game), won: w === 'you', stats: { scored: t2.you, conceded: t2.cpu, saves: game.kicks.filter((k) => k.by === 'cpu' && !k.goal).length } })
        return
      }
      if (nextKicker(game) === 'you') setPhase('aim')
      else {
        setShot(cpuShot(game, skill))
        setClock(0)
        setPhase('runup')
      }
    }, 1300)
    return () => clearTimeout(t)
  }, [phase, game, run, skill, setClock])

  // Which phase the loop is in, also from a ref, for the same reason.
  const phaseRef = useRef(phase)
  phaseRef.current = phase
  useLoop((dt) => {
    const c = clockRef.current + dt
    const phase = phaseRef.current
    setClock(c)
    if (phase === 'power') setPower(1 - Math.abs(((c % POWER_PERIOD) / POWER_PERIOD) * 2 - 1))
    if (phase === 'runup' && c >= RUNUP) {
      setClock(0)
      phaseRef.current = 'incoming'
      setPhase('incoming')
    }
    if (phase === 'incoming' && c >= FLIGHT && shot) {
      const r = keep(game, shot, dive, dive === null)
      phaseRef.current = 'flight'
      finishKick(r.state, r.kick, FLIGHT * 0.85)
    }
    if (phase === 'flight' && c >= FLIGHT) {
      // A goal for you or a save by you is good news; a goal against or a miss is not.
      if (kick) playSound((kick.by === 'you') === kick.goal ? 'good' : 'bad')
      setClock(0)
      phaseRef.current = 'result'
      setPhase('result')
    }
  }, phase === 'power' || phase === 'runup' || phase === 'incoming' || phase === 'flight')

  const begin = () => {
    run.start()
    setPhase('aim')
  }
  const press = useCallback(() => {
    if (phase === 'aim') {
      setClock(0)
      setPower(0)
      phaseRef.current = 'power'
      setPhase('power')
    } else if (phase === 'power') {
      const r = shoot(game, aim, power, skill)
      phaseRef.current = 'flight'
      finishKick(r.state, r.kick)
    }
  }, [phase, game, aim, power, skill, finishKick, setClock])
  const throwKeeper = useCallback(
    (p: Pt) => {
      if (phase !== 'incoming' || dive) return
      // Diving after the ball has nearly arrived is too late.
      setDive(p)
      const at = clockRef.current
      const r = keep(game, shot!, p, at > FLIGHT * 0.85)
      phaseRef.current = 'flight'
      finishKick(r.state, r.kick, Math.min(FLIGHT * 0.85, at * 0.85))
    },
    [phase, dive, game, shot, finishKick],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLButtonElement) return
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (phase === 'aim' && k.startsWith('Arrow')) {
        e.preventDefault()
        const d = { ArrowLeft: [-0.08, 0], ArrowRight: [0.08, 0], ArrowUp: [0, 0.08], ArrowDown: [0, -0.08] }[k] ?? [0, 0]
        setAim((a) => ({ x: Math.max(-1.1, Math.min(1.1, a.x + d[0])), y: Math.max(0.05, Math.min(1.15, a.y + d[1])) }))
      } else if ((phase === 'aim' || phase === 'power') && (k === ' ' || k === 'Enter')) {
        e.preventDefault()
        press()
      } else if (phase === 'incoming' && DIVE_KEYS[k]) {
        e.preventDefault()
        const p = DIVE_KEYS[k]
        throwKeeper(e.shiftKey && (k === 'ArrowLeft' || k === 'ArrowRight') ? { x: p.x, y: 0.72 } : p)
      } else if (phase === 'intro' && (k === ' ' || k === 'Enter')) {
        e.preventDefault()
        begin()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  })

  const toGoal = (e: PointerEvent): Pt => {
    const r = field.current!.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top) / r.height) * H
    return { x: (x - 80) / 50, y: (78 - y) / 50 }
  }
  const onMove = (e: PointerEvent) => {
    if (phase === 'aim') {
      const p = toGoal(e)
      setAim({ x: Math.max(-1.1, Math.min(1.1, p.x)), y: Math.max(0.05, Math.min(1.15, p.y)) })
    }
  }
  const onDown = (e: PointerEvent) => {
    // Presses on the start and end cards belong to their buttons, not to the game.
    if ((e.target as Element).closest('.kit-panel')) return
    if (phase === 'aim') {
      onMove(e)
      press()
    } else if (phase === 'power') press()
    else if (phase === 'incoming') throwKeeper(toGoal(e))
  }

  const again = () => {
    setGame(newGame(`${base}-${round + 1}`))
    setRound(round + 1)
    setKick(null)
    setDive(null)
    setShot(null)
    run.start()
    setPhase('aim')
  }

  const t = tally(game)
  const youKeep = phase === 'runup' || phase === 'incoming' || ((phase === 'flight' || phase === 'result') && kick?.by === 'cpu')
  // Where the ball is drawn: on the spot, or on its way to its target.
  const target = kick ? kick.at : phase === 'incoming' && shot ? shot.at : null
  const progress = phase === 'flight' ? Math.min(1, clock / FLIGHT) : phase === 'incoming' ? Math.min(1, clock / FLIGHT) * 0.85 : phase === 'result' ? 1 : 0
  const ball = target ? { x: SPOT.x + (GX(target.x) - SPOT.x) * progress, y: SPOT.y + (GY(target.y) - SPOT.y) * progress - Math.sin(progress * Math.PI) * 6, r: 2.6 - progress * 1.1 } : { ...SPOT, r: 2.6 }
  const keeperAt = kick && (phase === 'flight' || phase === 'result') ? kick.dive : youKeep && dive ? dive : { x: 0, y: 0.3 }
  const keeperLean = Math.max(-1, Math.min(1, keeperAt.x))
  const dots = (who: 'you' | 'cpu') => {
    const list = game.kicks.filter((k) => k.by === who)
    const n = Math.max(KICKS, list.length)
    return Array.from({ length: n }, (_, i) => <i key={i} data-r={list[i] ? (list[i].goal ? 'goal' : 'miss') : undefined} />)
  }
  return (
    <div className="ps">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>You</small>
          <strong data-testid="ps-you">{t.you}</strong>
          <span className="ps-dots">{dots('you')}</span>
        </div>
        <div>
          <small>Computer</small>
          <strong data-testid="ps-cpu">{t.cpu}</strong>
          <span className="ps-dots">{dots('cpu')}</span>
        </div>
        <div className="ps-role">
          <small>Now</small>
          <strong>{phase === 'over' ? 'Full time' : youKeep ? 'You keep' : 'You shoot'}</strong>
        </div>
      </div>
      <div className="ps-field kit-field" ref={field} data-phase={phase} data-good={phase === 'result' && kick ? ((kick.by === 'you') === kick.goal ? 'yes' : 'no') : undefined} onPointerMove={onMove} onPointerDown={onDown}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id="ps-pitch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2f8f4a" />
              <stop offset="1" stopColor="#1d6a34" />
            </linearGradient>
            <pattern id="ps-net" width="3" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 0 L3 3 M3 0 L0 3" stroke="#ffffff55" strokeWidth=".25" />
            </pattern>
          </defs>
          <rect width={W} height="40" fill="#0f1a2e" />
          {Array.from({ length: 60 }, (_, i) => (
            <circle key={i} cx={(i * 37) % W} cy={6 + ((i * 13) % 22)} r="1.3" fill={['#ff6b8b', '#6fd3ff', '#ffc247', '#a78bfa'][i % 4]} opacity=".55" />
          ))}
          <rect y="22" width={W} height="10" fill="#18263f" />
          <rect y="30" width={W} height={H - 30} fill="url(#ps-pitch)" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x="0" y={30 + i * 12} width={W} height="6" fill="#ffffff08" />
          ))}
          <path d="M20 86 L140 86" stroke="#ffffffaa" strokeWidth=".6" />
          <rect x={GX(-1)} y={GY(1)} width="100" height="50" fill="url(#ps-net)" />
          <path className="ps-frame" d={`M${GX(-1)} ${GY(0) + 1} V${GY(1)} H${GX(1)} V${GY(0) + 1}`} />
          {phase === 'aim' || phase === 'power' ? (
            <g className="ps-aim" transform={`translate(${GX(aim.x)} ${GY(aim.y)})`}>
              <circle r="3.4" />
              <path d="M-5 0 H-2 M2 0 H5 M0 -5 V-2 M0 2 V5" />
            </g>
          ) : null}
          <g className="ps-keeper" data-cpu={!youKeep || undefined} transform={`translate(${GX(keeperAt.x)} ${GY(Math.max(0.12, keeperAt.y - 0.12))}) rotate(${keeperLean * 55})`}>
            <rect x="-4" y="-9" width="8" height="12" rx="3" />
            <circle cy="-12" r="3" />
            <path d="M-4 -7 L-10 -13 M4 -7 L10 -13" />
            <path d="M-2 3 L-3 10 M2 3 L3 10" />
          </g>
          {phase === 'runup' || phase === 'aim' || phase === 'power' ? (
            <g className="ps-taker" transform={`translate(${SPOT.x + (phase === 'runup' ? -14 + Math.min(1, clock / RUNUP) * 10 : -10)} ${SPOT.y - 6}) rotate(${phase === 'runup' && shot ? shot.hint * 12 * Math.min(1, clock / RUNUP) : 0})`} data-cpu={phase === 'runup' || undefined}>
              <rect x="-3" y="-8" width="6" height="9" rx="2.4" />
              <circle cy="-11" r="2.4" />
            </g>
          ) : null}
          <ellipse cx={ball.x} cy={SPOT.y + 1 + (ball.y - SPOT.y) * 0.1} rx={ball.r} ry={ball.r * 0.35} fill="#0005" />
          <g className="ps-ball" transform={`translate(${ball.x} ${ball.y})`}>
            <circle r={ball.r} />
            <path d={`M${-ball.r * 0.4} ${-ball.r * 0.2} l${ball.r * 0.4} ${-ball.r * 0.3} l${ball.r * 0.4} ${ball.r * 0.3} l${-ball.r * 0.15} ${ball.r * 0.45} h${-ball.r * 0.5}z`} />
          </g>
        </svg>
        {phase === 'power' ? (
          <div className="ps-power" aria-hidden="true">
            <i style={{ width: `${power * 100}%` }} />
            <b />
          </div>
        ) : null}
        <p className="ps-say" aria-live="polite" data-testid="ps-say">
          {phase === 'aim' ? 'Aim at the goal, then tap to set your power' : phase === 'power' ? 'Tap again to shoot. Too hard and it can fly over' : phase === 'runup' ? 'Watch the taker…' : phase === 'incoming' ? 'Dive! Tap where the ball is going' : kick && (phase === 'flight' || phase === 'result') ? (phase === 'result' ? NOTE[kick.note] : '') : ''}
        </p>
        {phase === 'intro' ? (
          <Panel title="Penalty Shootout">
            <span>Five kicks each, then sudden death. When you shoot, aim and time the power bar. When you keep, read the taker's run-up and dive the moment the ball is struck.</span>
            <button type="button" className="primary-btn" onClick={begin}>
              Kick off
            </button>
          </Panel>
        ) : null}
        {phase === 'over' ? (
          <Panel title={winner(game) === 'you' ? 'You win the shootout!' : 'The computer wins'} result={winner(game) === 'you' ? 'win' : 'lose'}>
            <span className="kit-big">
              {t.you} – {t.cpu}
            </span>
            <span>Score {scoreFor(game)}</span>
            <button type="button" className="primary-btn" onClick={again}>
              Play again
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Shooting: move to aim, tap or press Space to start the power bar, tap again to kick. Keeping: tap where the ball is going, or press left, right, up or down (Q and E for the top corners).</p>
    </div>
  )
}
