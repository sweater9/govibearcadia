import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRandom } from '../lib/rng'
import { byStrength } from '../lib/computerPlayers'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { PauseButton, PausedPanel } from './kit/Pause'
import { usePause } from './kit/usePause'
import { GOAL, H, MALLET, PUCK, TO_WIN, W, computerAim, computerPace, newGame, scoreFor, start, step, winner, type HState, type Vec } from './hockey/rules'
import './kit/kit.css'
import './hockey/hockey.css'

const KEYS1: Record<string, Vec> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } }
const KEYS2: Record<string, Vec> = { a: { x: -1, y: 0 }, d: { x: 1, y: 0 }, w: { x: 0, y: -1 }, s: { x: 0, y: 1 } }
const KEY_SPEED = 0.16

export function AirHockey({ onFinish, seed, computer }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [friend, setFriend] = useState(false)
  const [game, setGameState] = useState<HState>(() => newGame(base))
  const current = useRef(game)
  const field = useRef<HTMLDivElement>(null)
  const want1 = useRef<Vec | null>(null)
  const want2 = useRef<Vec | null>(null)
  const pointers = useRef(new Map<number, 1 | 2>())
  const keys = useRef(new Set<string>())
  const [trail, setTrail] = useState<Vec[]>([])
  const run = useReport(onFinish)
  const live = game.status === 'playing' || game.status === 'goal'
  const pause = usePause(live)
  const { on: pausedNow, begin: beginPauses, ms: pausedMs } = pause
  const skill = byStrength(computer, [0.15, 0.35, 0.55, 0.75, 0.95], 0.55)

  const apply = useCallback(
    (next: HState) => {
      const before = current.current
      if (next === before || pausedNow.current) return // nothing moves while paused
      current.current = next
      setGameState(next)
      if (before.status === 'ready' && next.status === 'playing') {
        run.start()
        beginPauses()
      }
      if (next.score[0] > before.score[0]) playSound('good')
      else if (next.score[1] > before.score[1]) playSound('bad')
      else if (next.hits > before.hits) playSound('clack')
      if (next.status === 'over' && before.status !== 'over') {
        const w = winner(next)
        run.report({ score: scoreFor(next), won: w === 1, stats: { goals: next.score[0], against: next.score[1], hits: next.hits, friend: friend ? 1 : 0 } }, pausedMs())
      }
    },
    [run, friend, pausedNow, beginPauses, pausedMs],
  )

  useLoop((dt) => {
    const s = current.current
    // Held keys nudge where each mallet is heading.
    const nudge = (map: Record<string, Vec>, from: Vec, ref: { current: Vec | null }) => {
      let dx = 0
      let dy = 0
      for (const k of keys.current) {
        if (!map[k]) continue
        dx += map[k].x
        dy += map[k].y
      }
      if (dx || dy) ref.current = { x: (ref.current ?? from).x + dx * KEY_SPEED * dt * 2, y: (ref.current ?? from).y + dy * KEY_SPEED * dt * 2 }
    }
    nudge(KEYS1, s.p1, want1)
    if (friend) nudge(KEYS2, s.p2, want2)
    else nudge(KEYS2, s.p1, want1)
    const aim2 = friend ? want2.current : computerAim(s, skill)
    const next = step(s, dt, want1.current, aim2, friend ? 1 : computerPace(skill))
    apply(next)
    if (next.status === 'playing') setTrail((t) => [...t.slice(-9), { x: next.puck.x, y: next.puck.y }])
    else if (trail.length) setTrail([])
  }, live && !pause.paused)

  // A key or finger let go while paused must not still be pushing afterwards.
  useEffect(() => {
    if (!pause.paused) return
    keys.current.clear()
    pointers.current.clear()
  }, [pause.paused])

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return
      if (KEYS1[k] || KEYS2[k]) {
        e.preventDefault()
        keys.current.add(k)
      } else if ((e.key === ' ' || e.key === 'Enter') && current.current.status === 'ready') {
        e.preventDefault()
        apply(start(current.current))
      }
    }
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key)
    addEventListener('keydown', down)
    addEventListener('keyup', up)
    return () => {
      removeEventListener('keydown', down)
      removeEventListener('keyup', up)
    }
  }, [apply])

  const toTable = (e: PointerEvent): Vec | null => {
    const r = field.current?.getBoundingClientRect()
    if (!r || !r.width) return null
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }
  const sideOf = (p: Vec): 1 | 2 => (friend && p.y < H / 2 ? 2 : 1)
  const onDown = (e: PointerEvent) => {
    // Presses on the start and end cards belong to their buttons, not to the game.
    if ((e.target as Element).closest('.kit-panel')) return
    const p = toTable(e)
    if (!p) return
    e.preventDefault()
    field.current?.setPointerCapture?.(e.pointerId)
    const side = sideOf(p)
    pointers.current.set(e.pointerId, side)
    ;(side === 1 ? want1 : want2).current = p
  }
  const onMove = (e: PointerEvent) => {
    const p = toTable(e)
    if (!p) return
    const side = pointers.current.get(e.pointerId) ?? (e.pointerType === 'mouse' && !friend ? 1 : null)
    if (side) (side === 1 ? want1 : want2).current = p
  }
  const onUp = (e: PointerEvent) => pointers.current.delete(e.pointerId)

  const reset = (asFriend: boolean, r: number) => {
    const fresh = newGame(`${base}-${r}`)
    current.current = fresh
    want1.current = null
    want2.current = null
    setTrail([])
    setFriend(asFriend)
    setRound(r)
    setGameState(fresh)
  }

  const { status, score } = game
  const w = winner(game)
  return (
    <div className="ah">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>{friend ? 'Bottom' : 'You'}</small>
          <strong data-testid="ah-you">{score[0]}</strong>
        </div>
        <div>
          <small>{friend ? 'Top' : 'Computer'}</small>
          <strong data-testid="ah-them">{score[1]}</strong>
        </div>
        <div className="kit-tools">
          <button type="button" aria-pressed={!friend} onClick={() => reset(false, round + 1)}>
            1 player
          </button>
          <button type="button" aria-pressed={friend} onClick={() => reset(true, round + 1)}>
            2 players
          </button>
          <PauseButton paused={pause.paused} disabled={!live} onToggle={pause.toggle} />
        </div>
      </div>
      <div className="ah-field kit-field" ref={field} data-status={pause.paused ? 'paused' : status} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <radialGradient id="ah-ice" cx=".5" cy=".5" r=".75">
              <stop offset="0" stopColor="#14335a" />
              <stop offset="1" stopColor="#081428" />
            </radialGradient>
            <filter id="ah-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1.6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width={W} height={H} rx="8" fill="url(#ah-ice)" />
          <g className="ah-lines" filter="url(#ah-glow)">
            <rect x="1.2" y="1.2" width={W - 2.4} height={H - 2.4} rx="7" />
            <line x1="0" y1={H / 2} x2={W} y2={H / 2} />
            <circle cx={W / 2} cy={H / 2} r="14" />
            <path d={`M${W / 2 - 20} 0 a20 20 0 0 0 40 0`} />
            <path d={`M${W / 2 - 20} ${H} a20 20 0 0 1 40 0`} />
          </g>
          <rect className="ah-goal ah-goal-top" x={W / 2 - GOAL / 2} y="-1" width={GOAL} height="3" rx="1.5" />
          <rect className="ah-goal ah-goal-bottom" x={W / 2 - GOAL / 2} y={H - 2} width={GOAL} height="3" rx="1.5" />
          {trail.map((p, i) => (
            <circle key={i} className="ah-trail" cx={p.x} cy={p.y} r={PUCK * (0.35 + (i / trail.length) * 0.6)} opacity={(i + 1) / trail.length / 2.2} />
          ))}
          <g className="ah-mallet ah-p2" transform={`translate(${game.p2.x} ${game.p2.y})`} filter="url(#ah-glow)">
            <circle r={MALLET} />
            <circle r={MALLET * 0.45} className="ah-knob" />
          </g>
          <g className="ah-mallet ah-p1" transform={`translate(${game.p1.x} ${game.p1.y})`} filter="url(#ah-glow)">
            <circle r={MALLET} />
            <circle r={MALLET * 0.45} className="ah-knob" />
          </g>
          <circle className="ah-puck" cx={game.puck.x} cy={game.puck.y} r={PUCK} filter="url(#ah-glow)" />
        </svg>
        {status === 'goal' ? (
          <div className="ah-goalmsg kit-anim" key={`${score[0]}-${score[1]}`} data-who={game.lastGoal}>
            Goal!
          </div>
        ) : null}
        {pause.paused ? <PausedPanel onResume={pause.resume} /> : null}
        {status === 'ready' ? (
          <Panel title="Air Hockey">
            <span>{friend ? 'Two players on one screen: each slides a mallet in their own half. Bottom uses the arrow keys, top uses W A S D.' : 'Slide your mallet in the bottom half and knock the puck into the top goal. Mouse, finger or arrow keys.'} First to {TO_WIN} wins.</span>
            <button type="button" className="primary-btn" onClick={() => apply(start(current.current))}>
              Face off
            </button>
          </Panel>
        ) : null}
        {status === 'over' ? (
          <Panel title={friend ? (w === 1 ? 'Bottom wins!' : 'Top wins!') : w === 1 ? 'You win!' : 'Computer wins'} result={friend || w === 1 ? 'win' : 'lose'}>
            <span className="kit-big">
              {score[0]} – {score[1]}
            </span>
            <button type="button" className="primary-btn" onClick={() => reset(friend, round + 1)}>
              Play again
            </button>
          </Panel>
        ) : null}
      </div>
    </div>
  )
}
