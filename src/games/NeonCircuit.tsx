import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { LANES, LAYERS, LEVELS, LIVES, PORT_COL, newGame, onCourse, start, step, toggle, type Level, type State } from './circuit/rules'
import './circuit/circuit.css'

const PALETTE = ['#22d3ee', '#f472b6', '#facc15']
const NAMES = ['cyan circle', 'pink square', 'yellow triangle']
const COLS = PORT_COL + 1

/** Each colour also has a shape, so no one has to tell colours apart. */
function Glyph({ colour }: { colour: number }) {
  const c = PALETTE[colour]
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" style={{ color: c }}>
      {colour === 0 ? <circle cx="10" cy="10" r="8" fill={c} /> : colour === 1 ? <rect x="2.5" y="2.5" width="15" height="15" rx="2" fill={c} /> : <path d="M10 2 L18.5 17.5 H1.5 Z" fill={c} />}
    </svg>
  )
}

const pos = (col: number, lane: number) => ({ left: `${((col + 0.5) / COLS) * 100}%`, top: `${((lane + 0.5) / LANES) * 100}%` })

export function NeonCircuit({ onFinish, seed }: GameProps) {
  const base = useMemo(() => seed ?? String(Math.floor(createRandom()() * 1e9)), [seed])
  const [level, setLevel] = useState<Level>('steady')
  const [run, setRun] = useState(0)
  const [game, setGame] = useState<State>(() => newGame(`${base}:0`, 'steady'))
  const [paused, setPaused] = useState(false)
  const [cursor, setCursor] = useState<[number, number]>([0, 2])
  const board = useRef<HTMLDivElement>(null)
  const startedAt = useRef(0)
  const reported = useRef(false)
  const cfg = LEVELS[level]
  const running = game.status === 'playing' && !paused

  const restart = useCallback(
    (lv: Level, n: number) => {
      reported.current = false
      setPaused(false)
      setGame(newGame(`${base}:${n}`, lv))
    },
    [base],
  )

  // One beat at a time. The step is a pure function, so it is safe inside the updater.
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setGame((g) => step(g)), cfg.beatMs)
    return () => clearInterval(id)
  }, [running, cfg.beatMs])

  useEffect(() => {
    if (game.status === 'playing' && !startedAt.current) startedAt.current = Date.now()
    if (game.status !== 'won' && game.status !== 'lost') return
    if (reported.current) return
    reported.current = true
    onFinish({
      score: game.score,
      durationMs: startedAt.current ? Date.now() - startedAt.current : 0,
      won: game.status === 'won',
      stats: { level: Object.keys(LEVELS).indexOf(level), delivered: game.delivered, missed: game.missed, flips: game.flips, lives: game.lives },
    })
    startedAt.current = 0
  }, [game, level, onFinish])

  const flip = useCallback((layer: number, lane: number) => {
    setCursor([layer, lane])
    setGame((g) => toggle(g, layer, lane))
  }, [])

  const focusCell = (layer: number, lane: number) => board.current?.querySelector<HTMLElement>(`[data-l="${layer}"][data-lane="${lane}"]`)?.focus()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const target = e.target instanceof Element ? e.target : null
      if (target && /^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return
      const k = e.key
      if (k === 'p' || k === 'P' || k === 'Escape') {
        if (game.status === 'playing') {
          e.preventDefault()
          setPaused((v) => !v)
        }
        return
      }
      const d = k === 'ArrowUp' ? [0, -1] : k === 'ArrowDown' ? [0, 1] : k === 'ArrowLeft' ? [-1, 0] : k === 'ArrowRight' ? [1, 0] : null
      if (d) {
        e.preventDefault()
        const layer = Math.min(LAYERS - 1, Math.max(0, cursor[0] + d[0]))
        const lane = Math.min(LANES - 1, Math.max(0, cursor[1] + d[1]))
        setCursor([layer, lane])
        focusCell(layer, lane)
        return
      }
      // Space and Enter on a focused switch are its own click; anywhere else they flip the switch under the cursor.
      if ((k === ' ' || k === 'Enter') && !(target && target.closest('.nc-cell'))) {
        e.preventDefault()
        flip(cursor[0], cursor[1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cursor, flip, game.status])

  const live = (layer: number, lane: number) => !game.on[layer][lane] || game.shift[layer][lane] === 0 ? lane : lane + game.shift[layer][lane]
  const hit = game.last && game.status !== 'ready' ? { lane: game.last.lane, ok: game.last.ok } : null
  const message =
    game.status === 'won' ? `Every spark delivered. Score ${game.score}.` : game.status === 'lost' ? `Out of lives. Score ${game.score}.` : paused ? 'Paused. Press P to carry on.' : game.last ? (game.last.ok ? 'Delivered.' : 'Wrong port: you lost a life.') : 'Flip switches so each spark reaches the port with its shape.'

  return (
    <div className="nc">
      <div className="game-toolbar nc-bar">
        <div>
          <small>Score</small>
          <strong aria-label="Score">{game.score}</strong>
        </div>
        <div>
          <small>Lives</small>
          <strong className="nc-lives" aria-label={`${game.lives} lives`}>{'♥'.repeat(game.lives)}{'♡'.repeat(LIVES - game.lives)}</strong>
        </div>
        <div>
          <small>Streak</small>
          <strong aria-label="Streak">{game.streak}</strong>
        </div>
        <div className="nc-actions">
          <select aria-label="Level" value={level} disabled={game.status === 'playing'} onChange={(e) => { const lv = e.target.value as Level; setLevel(lv); restart(lv, run + 1); setRun(run + 1) }}>
            {(Object.keys(LEVELS) as Level[]).map((l) => <option key={l} value={l}>{LEVELS[l].label}</option>)}
          </select>
          {game.status === 'ready' ? <button className="primary-btn" onClick={() => setGame((g) => start(g))}>Start</button> : null}
          {game.status === 'playing' ? (
            <button className="secondary-btn" onClick={() => setPaused((v) => !v)} aria-label={paused ? 'Resume' : 'Pause'}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          ) : null}
          <button className="secondary-btn" onClick={() => { restart(level, run + 1); setRun(run + 1) }} aria-label="New game"><RotateCcw size={16} /> New</button>
        </div>
      </div>

      <div ref={board} className="nc-board" role="group" aria-label="Circuit board" style={{ '--beat': `${cfg.beatMs}ms` } as React.CSSProperties} data-status={game.status} data-score={game.score} data-lives={game.lives} data-beat={game.beat} data-level={level}>
        <svg className="nc-wires" viewBox={`0 0 ${COLS} ${LANES}`} preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: LANES }, (_, lane) => <path key={`in${lane}`} className="nc-wire" data-live="" d={`M0.5 ${lane + 0.5}H1.5`} />)}
          {game.shift.flatMap((row, layer) =>
            row.flatMap((d, lane) => {
              const x = layer + 1.5
              const out = [<path key={`s${layer}-${lane}`} className="nc-wire" data-live={live(layer, lane) === lane ? '' : undefined} d={`M${x} ${lane + 0.5}L${x + 1} ${lane + 0.5}`} />]
              if (d !== 0) out.push(<path key={`d${layer}-${lane}`} className="nc-wire" data-live={live(layer, lane) !== lane ? '' : undefined} d={`M${x} ${lane + 0.5}L${x + 1} ${lane + 0.5 + d}`} />)
              return out
            }),
          )}
        </svg>
        {game.ports.map((colour, lane) => (
          <div key={lane} className="nc-port" style={pos(PORT_COL, lane)} data-hit={hit && hit.lane === lane ? (hit.ok ? 'ok' : 'bad') : undefined} aria-label={`Port ${lane + 1}: ${NAMES[colour]}`} role="img">
            <span><Glyph colour={colour} /></span>
          </div>
        ))}
        {game.shift.map((row, layer) =>
          row.map((d, lane) => (
            <button
              key={`${layer}-${lane}`}
              className="nc-cell"
              data-l={layer}
              data-lane={lane}
              data-cursor={cursor[0] === layer && cursor[1] === lane ? '' : undefined}
              style={pos(layer + 1, lane)}
              aria-pressed={d === 0 ? undefined : game.on[layer][lane]}
              aria-disabled={d === 0 ? true : undefined}
              aria-label={d === 0 ? `Switch column ${layer + 1}, lane ${lane + 1}: fixed` : `Switch column ${layer + 1}, lane ${lane + 1}: ${game.on[layer][lane] ? `shifts ${d < 0 ? 'up' : 'down'}` : 'straight on'}`}
              onFocus={() => setCursor([layer, lane])}
              onClick={() => flip(layer, lane)}
            >
              <span className="nc-node" aria-hidden="true">{d === 0 ? '·' : d < 0 ? '↑' : '↓'}</span>
            </button>
          )),
        )}
        {game.sparks.map((sp) => (
          <div key={sp.id} className="nc-spark" style={pos(sp.col, sp.lane)} data-col={sp.col} data-lane={sp.lane} data-colour={sp.colour} data-off={onCourse(game, sp) ? undefined : ''} role="img" aria-label={`${NAMES[sp.colour]} spark, column ${sp.col}, lane ${sp.lane + 1}${onCourse(game, sp) ? '' : ', off course'}`}>
            <Glyph colour={sp.colour} />
          </div>
        ))}
      </div>
      <p className="game-help" role="status">{message}</p>
    </div>
  )
}
