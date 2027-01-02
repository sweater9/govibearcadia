import { useCallback, useEffect, useRef, useState } from 'react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { useLoop } from './kit/useLoop'
import { Panel } from './kit/Panel'
import { PauseButton, PausedPanel } from './kit/Pause'
import { usePause } from './kit/usePause'
import { LIVES, backspace, multiplier, newGame, start, step, type, wpm, type TState } from './typing/rules'
import './kit/kit.css'
import './typing/typing.css'

const W = 400
const H = 520
const GROUND = 470

export function NeonType({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [game, setGameState] = useState<TState>(() => newGame(base))
  const current = useRef(game)
  const input = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLDivElement>(null)
  // The height left above a phone's on-screen keyboard while it is open, so the field can shrink to fit above it.
  const [roomAbove, setRoomAbove] = useState<number | null>(null)
  const [best, setBest] = useState(0)
  const run = useReport(onFinish)
  const pause = usePause(game.status === 'playing', { letterKey: false })
  const { on: pausedNow, begin: beginPauses, ms: pausedMs, resume } = pause

  const apply = useCallback(
    (next: TState) => {
      const before = current.current
      if (next === before || pausedNow.current) return // nothing moves while paused
      current.current = next
      setGameState(next)
      if (before.status === 'ready' && next.status === 'playing') {
        run.start()
        beginPauses()
      }
      if (next.zapped > before.zapped) playSound('good')
      else if (next.lives < before.lives) playSound('bad')
      else if (next.misses > before.misses) playSound('tap')
      if (next.status === 'over' && before.status !== 'over') {
        setBest((b) => Math.max(b, next.points))
        run.report({ score: next.points, won: false, stats: { words: next.zapped, wpm: wpm(next), bestCombo: next.bestCombo, misses: next.misses } }, pausedMs())
      }
    },
    [run, pausedNow, beginPauses, pausedMs],
  )

  useLoop((dt) => apply(step(current.current, dt)), game.status === 'playing' && !pause.paused)

  const begin = useCallback(() => {
    apply(start(current.current))
    input.current?.focus()
  }, [apply])
  const again = () => {
    const fresh = newGame(`${base}-${round + 1}`)
    current.current = fresh
    setRound(round + 1)
    begin()
  }

  const feed = useCallback(
    (text: string) => {
      let g = current.current
      for (const ch of text) if (/^[a-z]$/i.test(ch)) g = type(g, ch)
      apply(g)
    },
    [apply],
  )

  // Typing anywhere on the page counts, not only in the box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return
      if (current.current.status === 'ready' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault()
        return begin()
      }
      if (e.key === 'Backspace') {
        e.preventDefault()
        return apply(backspace(current.current))
      }
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault()
        feed(e.key)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [apply, begin, feed])

  const { status } = game
  useEffect(() => {
    const vv = typeof window === 'undefined' ? undefined : window.visualViewport
    if (!vv || status !== 'playing') {
      setRoomAbove(null)
      return
    }
    const fit = () => {
      // A soft keyboard shrinks the visual viewport well below the window; a browser bar alone does not.
      // Pinch zoom shrinks it too, so the zoom is taken out first.
      if (innerHeight - vv.height * vv.scale < 120) return setRoomAbove(null)
      setRoomAbove(vv.height)
      requestAnimationFrame(() => field.current?.scrollIntoView({ block: 'start' }))
    }
    fit()
    vv.addEventListener('resize', fit)
    return () => vv.removeEventListener('resize', fit)
  }, [status])
  const target = game.words.find((w) => w.id === game.target)
  return (
    <div className="nt" style={roomAbove ? { maxWidth: `${Math.max(150, ((roomAbove - 12) * 400) / 520)}px` } : undefined}>
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Score</small>
          <strong>{game.points}</strong>
        </div>
        <div>
          <small>Lives</small>
          <strong aria-label={`${game.lives} of ${LIVES} lives`}>{'♥'.repeat(game.lives)}{'♡'.repeat(LIVES - game.lives)}</strong>
        </div>
        <div>
          <small>Combo</small>
          <strong data-testid="nt-combo">×{multiplier(game.combo)}</strong>
        </div>
        <div>
          <small>Speed</small>
          <strong>{wpm(game)} wpm</strong>
        </div>
        {best > 0 ? (
          <div className="kit-session-best">
            <small>Best</small>
            <strong>{best}</strong>
          </div>
        ) : null}
        <PauseButton paused={pause.paused} disabled={status !== 'playing'} onToggle={pause.toggle} />
      </div>
      <div className="nt-field kit-field" ref={field} data-status={pause.paused ? 'paused' : status} onPointerDown={() => input.current?.focus()}>
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            <linearGradient id="nt-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#090321" />
              <stop offset=".7" stopColor="#1a0b3d" />
              <stop offset="1" stopColor="#3b0f4f" />
            </linearGradient>
            <filter id="nt-glow" x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width={W} height={H} fill="url(#nt-sky)" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} className="nt-grid" x1={40 + i * 40} y1={GROUND} x2={(i * 40 - 160) * 1.25 + W / 2} y2={H} />
          ))}
          <path className="nt-city" d={`M0 ${GROUND} V440 h30 v-30 h24 v18 h20 v-46 h28 v40 h18 v-22 h34 v34 h22 v-60 h30 v52 h26 v-28 h30 v18 h24 v-40 h26 v50 h20 v-26 h22 v36 h26 V${GROUND} Z`} />
          <line x1="0" y1={GROUND} x2={W} y2={GROUND} className="nt-ground" />
          {game.lost.map((l) => (
            <circle key={`${l.x}-${l.at}`} className="nt-boom kit-anim" cx={l.x * W} cy={GROUND} r="30" />
          ))}
          {game.zaps.map((z) => (
            <g key={z.id} className="nt-zap kit-anim">
              <line x1={W / 2} y1={H - 18} x2={z.x * W} y2={z.y * GROUND} />
              <circle cx={z.x * W} cy={z.y * GROUND} r="22" />
            </g>
          ))}
          {game.words.map((w) => {
            const locked = w.id === game.target
            const done = locked ? game.typed.length : 0
            return (
              <g key={w.id} className="nt-word" data-locked={locked || undefined} transform={`translate(${w.x * W} ${w.y * GROUND})`} filter="url(#nt-glow)">
                <text textAnchor="middle" y="6">
                  <tspan className="nt-done">{w.text.slice(0, done)}</tspan>
                  <tspan>{w.text.slice(done)}</tspan>
                </text>
              </g>
            )
          })}
          {target ? <line className="nt-aim" x1={W / 2} y1={H - 18} x2={target.x * W} y2={target.y * GROUND + 10} /> : null}
          <g className="nt-cannon" transform={`translate(${W / 2} ${H - 14})`}>
            <path d="M-26 14 Q-24 -6 0 -10 Q24 -6 26 14 Z" />
            <circle r="5" cy="-8" />
          </g>
        </svg>
        <label className="nt-input">
          <span className="kit-sr">Type the falling words</span>
          <input
            ref={input}
            type="text"
            inputMode="text"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            value=""
            placeholder={status === 'playing' ? (game.typed ? '' : 'type…') : ''}
            onChange={(e) => feed(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Backspace') {
                e.preventDefault()
                apply(backspace(current.current))
              } else if (e.key === 'Enter' && current.current.status === 'ready') begin()
            }}
          />
          <b aria-live="polite" data-testid="nt-typed">{game.typed}</b>
        </label>
        {pause.paused ? (
          <PausedPanel
            onResume={() => {
              resume()
              input.current?.focus()
            }}
          />
        ) : null}
        {status === 'ready' ? (
          <Panel title="Neon Type">
            <span>Words fall toward the neon city. Type a word to zap it before it lands. Five clean words in a row raise your multiplier. Three words landing ends the run.</span>
            <button type="button" className="primary-btn" onClick={begin}>
              Start
            </button>
          </Panel>
        ) : null}
        {status === 'over' ? (
          <Panel title="The city went dark" result="lose">
            <span>
              {game.zapped} words · {wpm(game)} wpm · best combo {game.bestCombo}
            </span>
            <span className="kit-big">{game.points}</span>
            <button type="button" className="primary-btn" onClick={again}>
              Play again
            </button>
          </Panel>
        ) : null}
      </div>
    </div>
  )
}
