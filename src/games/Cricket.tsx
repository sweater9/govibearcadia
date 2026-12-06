import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { APPROACH, BALLS, LEVELS, TICK_MS, WICKETS, matchScore, newMatch, play, type Delivery, type Level, type Line, type Outcome, type Shot, type State } from './cricket/rules'
import './cricket/cricket.css'

/** Ticks of quiet between balls, ticks the result stays up, and how late a ball may be played before it is gone. */
const READY_TICKS = 14
const RESULT_TICKS = 26
const LATE_TICKS = 7

type Phase = 'idle' | 'ready' | 'ball' | 'result'

const SIDE = ['left', 'straight', 'right'] as const
const sideName = (l: Line) => SIDE[l + 1]
const LENGTH_NAME = { full: 'Full', good: 'Good length', short: 'Short', yorker: 'Yorker' } as const
const PACE_NAME = { fast: 'fast', medium: 'medium pace', spin: 'spin' } as const

/** The key for each shot. Drive along the ground with A S D, loft it with Q W E, block with Space. */
const DRIVE_KEYS: Record<string, Line> = { a: -1, s: 0, d: 1, ArrowLeft: -1, ArrowDown: 0, ArrowRight: 1 }
const LOFT_KEYS: Record<string, Line> = { q: -1, w: 0, e: 1 }

const cue = (d: Delivery) => `${LENGTH_NAME[d.length]}, ${PACE_NAME[d.pace]}, on the ${sideName(d.line)}`

export function Cricket({ onFinish, seed }: GameProps) {
  const base = useMemo(() => seed ?? String(Math.floor(createRandom()() * 1e9)), [seed])
  const [level, setLevel] = useState<Level>('county')
  const [run, setRun] = useState(0)
  const [game, setGame] = useState<State>(() => newMatch(`${base}:0`, 'county'))
  const [phase, setPhase] = useState<Phase>('idle')
  const [t, setT] = useState(0)
  const [paused, setPaused] = useState(false)
  const [last, setLast] = useState<Outcome | null>(null)
  const live = useRef({ phase, t, game })
  live.current = { phase, t, game }
  const taken = useRef(false)
  const reported = useRef(false)
  const startedAt = useRef(0)

  const delivery: Delivery | undefined = game.status === 'playing' ? game.deliveries[game.ball] : undefined
  const ticking = (phase === 'ready' || phase === 'ball' || (phase === 'result' && game.status === 'playing')) && !paused

  const restart = useCallback(
    (lv: Level, n: number) => {
      reported.current = false
      taken.current = false
      startedAt.current = 0
      setPaused(false)
      setPhase('idle')
      setT(0)
      setLast(null)
      setGame(newMatch(`${base}:${n}`, lv))
    },
    [base],
  )

  useEffect(() => {
    if (!ticking) return
    const id = setInterval(() => setT((x) => x + 1), TICK_MS)
    return () => clearInterval(id)
  }, [ticking])

  /** Play the current ball. `shot` is null when the batter did not play. */
  const take = useCallback((shot: Shot | null, offset: number) => {
    if (taken.current) return
    taken.current = true
    const { state, outcome } = play(live.current.game, shot, offset)
    setGame(state)
    setLast(outcome)
    setPhase('result')
    setT(0)
  }, [])

  // The ball clock. Each phase counts its own ticks; the transitions live here, never inside a state updater.
  useEffect(() => {
    if (phase === 'ready' && t >= READY_TICKS) {
      taken.current = false
      setPhase('ball')
      setT(0)
    } else if (phase === 'ball' && delivery && t > APPROACH[delivery.pace] + LATE_TICKS) {
      take(null, 0)
    } else if (phase === 'result' && game.status === 'playing' && t >= RESULT_TICKS) {
      setPhase('ready')
      setT(0)
    }
  }, [phase, t, delivery, game.status, take])

  useEffect(() => {
    if (game.status === 'playing') {
      if (phase !== 'idle' && !startedAt.current) startedAt.current = Date.now()
      return
    }
    if (reported.current) return
    reported.current = true
    onFinish({
      score: matchScore(game),
      durationMs: startedAt.current ? Date.now() - startedAt.current : 0,
      won: game.status === 'won',
      stats: { level: Object.keys(LEVELS).indexOf(level), runs: game.runs, target: game.target, wickets: game.wickets, balls: game.ball, fours: game.fours, sixes: game.sixes },
    })
    startedAt.current = 0
  }, [game, phase, level, onFinish])

  const swing = useCallback(
    (shot: Shot) => {
      const { phase: p, t: ticks, game: g } = live.current
      if (p !== 'ball' || g.status !== 'playing') return
      take(shot, ticks - APPROACH[g.deliveries[g.ball].pace])
    },
    [take],
  )

  const start = () => {
    taken.current = false
    setPhase('ready')
    setT(0)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
      const target = e.target instanceof Element ? e.target : null
      if (target && /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (k === 'p' || k === 'Escape') {
        if (live.current.game.status === 'playing' && live.current.phase !== 'idle') {
          e.preventDefault()
          setPaused((v) => !v)
        }
        return
      }
      if (live.current.phase !== 'ball' || paused) return
      if (k in DRIVE_KEYS) swing({ kind: 'attack', dir: DRIVE_KEYS[k], loft: false })
      else if (k in LOFT_KEYS) swing({ kind: 'attack', dir: LOFT_KEYS[k], loft: true })
      else if (k === ' ') swing({ kind: 'block' })
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [swing, paused])

  const approach = delivery ? APPROACH[delivery.pace] : 1
  const flying = phase === 'ball' && delivery
  const progress = flying ? Math.min(1.3, t / approach) : 0
  const ballsLeft = BALLS - game.ball
  const need = Math.max(0, game.target - game.runs)
  const over = game.status !== 'playing'
  const pop = phase === 'result' && last ? (last.out ? 'OUT!' : last.runs === 6 ? 'SIX!' : last.runs === 4 ? 'FOUR!' : last.runs === 0 ? 'Dot ball' : `${last.runs} run${last.runs === 1 ? '' : 's'}`) : null
  const message = over
    ? game.status === 'won'
      ? `You chased ${game.target} with ${ballsLeft} ball${ballsLeft === 1 ? '' : 's'} to spare. Score ${matchScore(game)}.`
      : `Fell ${need} short of ${game.target}. Score ${matchScore(game)}.`
    : paused
      ? 'Paused. Press P to carry on.'
      : phase === 'idle'
        ? `Chase ${game.target} runs in ${BALLS} balls with ${WICKETS} wickets. Time each shot as the ball reaches the bat.`
        : phase === 'result' && last
          ? last.note
          : delivery
            ? cue(delivery)
            : ''

  const shotBtn = (label: string, hint: string, shot: Shot, cls = '') => (
    <button key={label} className={`cri-shot ${cls}`} disabled={phase !== 'ball' || paused} onClick={() => swing(shot)}>
      <span>{label}</span>
      <kbd aria-hidden="true">{hint}</kbd>
    </button>
  )

  return (
    <div className="cri">
      <div className="game-toolbar cri-bar">
        <div>
          <small>Runs</small>
          <strong aria-label="Runs">{game.runs}<span> / {game.target}</span></strong>
        </div>
        <div>
          <small>Balls</small>
          <strong aria-label="Balls left">{ballsLeft}</strong>
        </div>
        <div>
          <small>Wickets</small>
          <strong className="cri-wk" aria-label={`${WICKETS - game.wickets} wickets left`}>{'●'.repeat(WICKETS - game.wickets)}{'○'.repeat(game.wickets)}</strong>
        </div>
        <div className="cri-actions">
          <select aria-label="Level" value={level} disabled={phase !== 'idle'} onChange={(e) => { const lv = e.target.value as Level; setLevel(lv); setRun(run + 1); restart(lv, run + 1) }}>
            {(Object.keys(LEVELS) as Level[]).map((l) => <option key={l} value={l}>{LEVELS[l].label}</option>)}
          </select>
          {phase === 'idle' && !over ? <button className="primary-btn" onClick={start}>Start</button> : null}
          {phase !== 'idle' && !over ? (
            <button className="secondary-btn" onClick={() => setPaused((v) => !v)} aria-label={paused ? 'Resume' : 'Pause'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          ) : null}
          <button className="secondary-btn" onClick={() => { setRun(run + 1); restart(level, run + 1) }} aria-label="New game"><RotateCcw size={16} /> New</button>
        </div>
      </div>

      <div className="cri-field" role="group" aria-label="Cricket field" data-phase={phase} data-status={game.status} data-runs={game.runs} data-wickets={game.wickets} data-balls={game.ball} data-target={game.target} data-level={level} data-t={t}>
        <svg className="cri-ground" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="50" cy="30" rx="49" ry="29" className="cri-grass" />
          <ellipse cx="50" cy="30" rx="36" ry="20" className="cri-ring" />
          <rect x="41" y="2" width="18" height="56" rx="1.5" className="cri-pitch" />
        </svg>
        <div className="cri-stumps cri-stumps-far" aria-hidden="true"><i /><i /><i /></div>
        <div className="cri-stumps cri-stumps-near" aria-hidden="true"><i /><i /><i /></div>
        <div className="cri-zone" aria-hidden="true" />
        {flying ? (
          <div
            className="cri-ball"
            data-line={delivery.line}
            style={{ left: `${50 + delivery.line * 6.5}%`, top: `${10 + progress * 70}%`, ['--grow' as string]: String(0.55 + Math.min(progress, 1) * 0.6) }}
            role="img"
            aria-label={`Ball coming in ${progress < 0.6 ? 'from the bowler' : 'close to the bat'}`}
          />
        ) : null}
        {pop ? <div className="cri-pop" data-kind={last?.out ? 'out' : last && last.runs >= 4 ? 'big' : 'run'} aria-hidden="true">{pop}</div> : null}
      </div>

      <p className="cri-line" role="status">{message}</p>

      <div className="cri-pad" role="group" aria-label="Shots">
        {([-1, 0, 1] as Line[]).map((d) => shotBtn(`Drive ${sideName(d)}`, d === -1 ? 'A' : d === 0 ? 'S' : 'D', { kind: 'attack', dir: d, loft: false }))}
        {shotBtn('Block', 'Space', { kind: 'block' }, 'cri-block')}
        {([-1, 0, 1] as Line[]).map((d) => shotBtn(`Loft ${sideName(d)}`, d === -1 ? 'Q' : d === 0 ? 'W' : 'E', { kind: 'attack', dir: d, loft: true }, 'cri-loft'))}
      </div>
    </div>
  )
}
