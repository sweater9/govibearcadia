import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { Panel } from './kit/Panel'
import { LEVELS, blocked, cycle, edgeBetween, nearest, neighbour, newGame, placed, scoreFor, solved, type BState } from './bridges/rules'
import './kit/kit.css'
import './bridges/bridges.css'

const DIRS: Record<string, 'up' | 'down' | 'left' | 'right'> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }
const CELL = 10

export function Bridges({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [level, setLevel] = useState(1)
  const [number, setNumber] = useState(1)
  const [game, setGame] = useState<BState>(() => newGame(`${base}:1`, 1))
  const [focus, setFocus] = useState(0)
  const [held, setHeld] = useState<number | null>(null)
  const [drag, setDrag] = useState<{ from: number; x: number; y: number } | null>(null)
  const [now, setNow] = useState(Date.now())
  const started = useRef(Date.now())
  const svg = useRef<SVGSVGElement>(null)
  const run = useReport(onFinish)
  const done = solved(game)
  const { puzzle } = game

  useEffect(() => {
    if (done) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [done])
  const seconds = Math.max(0, Math.floor((now - started.current) / 1000))

  const commit = useCallback(
    (next: BState) => {
      if (next === game) return
      playSound('clack')
      setGame(next)
      if (solved(next)) {
        const secs = (Date.now() - started.current) / 1000
        setNow(Date.now())
        run.report({ score: scoreFor(next, secs), won: true, stats: { islands: next.puzzle.islands.length, moves: next.moves, seconds: Math.round(secs) } })
      }
    },
    [game, run],
  )

  const join = (a: number, b: number) => commit(cycle(game, edgeBetween(puzzle, a, b)))

  const fresh = (lv: number, n: number) => {
    run.start()
    started.current = Date.now()
    setNow(Date.now())
    setLevel(lv)
    setNumber(n)
    setHeld(null)
    setFocus(0)
    setGame(newGame(n === 1 ? `${base}:1` : `${base}:${n}`, lv))
  }

  const toBoard = (e: PointerEvent) => {
    const r = svg.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * puzzle.w * CELL, y: ((e.clientY - r.top) / r.height) * puzzle.h * CELL }
  }
  const islandAt = (x: number, y: number) => puzzle.islands.findIndex((s) => Math.hypot(s.c * CELL + CELL / 2 - x, s.r * CELL + CELL / 2 - y) < CELL * 0.55)

  const down = (i: number, e: PointerEvent) => {
    if (done) return
    e.preventDefault()
    ;(e.target as Element).releasePointerCapture?.(e.pointerId)
    setFocus(i)
    setDrag({ from: i, ...toBoard(e) })
  }
  const move = (e: PointerEvent) => {
    if (drag) setDrag({ ...drag, ...toBoard(e) })
  }
  const up = (e: PointerEvent) => {
    if (!drag) return
    const p = toBoard(e)
    const to = islandAt(p.x, p.y)
    setDrag(null)
    if (to === drag.from || to < 0) {
      // A tap: the first picks an island up, the second (a neighbour) joins them.
      if (to === drag.from) {
        if (held !== null && held !== to && edgeBetween(puzzle, held, to) >= 0) {
          join(held, to)
          setHeld(null)
        } else setHeld(held === to ? null : to)
      }
      return
    }
    // A drag: join toward the island in the direction the finger went.
    const a = puzzle.islands[drag.from]
    const dx = p.x - (a.c * CELL + CELL / 2)
    const dy = p.y - (a.r * CELL + CELL / 2)
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'
    const b = neighbour(puzzle, drag.from, dir)
    if (b !== null) join(drag.from, b)
    setHeld(null)
  }

  const onKey = (e: KeyboardEvent) => {
    const dir = DIRS[e.key]
    if (dir) {
      e.preventDefault()
      if (held !== null) {
        const b = neighbour(puzzle, held, dir)
        if (b !== null) join(held, b)
        return
      }
      setFocus(nearest(puzzle, focus, dir))
      return
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setHeld(held === focus ? null : focus)
    } else if (e.key === 'Escape') setHeld(null)
  }

  const W = puzzle.w * CELL
  const H = puzzle.h * CELL
  const centre = (i: number) => ({ x: puzzle.islands[i].c * CELL + CELL / 2, y: puzzle.islands[i].r * CELL + CELL / 2 })
  return (
    <div className="br">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Puzzle</small>
          <strong>
            {LEVELS[level].name} {number}
          </strong>
        </div>
        <div>
          <small>Time</small>
          <strong>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
          </strong>
        </div>
        <div className="kit-tools">
          <button type="button" onClick={() => setGame({ ...game, bridges: game.bridges.map(() => 0) })} disabled={done || !game.bridges.some(Boolean)}>
            <RotateCcw size={15} />
            Clear
          </button>
        </div>
      </div>
      <div className="br-levels" role="group" aria-label="Difficulty">
        {LEVELS.map((l, i) => (
          <button key={l.name} type="button" className="kit-btn" aria-pressed={i === level} onClick={() => fresh(i, 1)}>
            {l.name}
          </button>
        ))}
      </div>
      <div className="br-board kit-field" style={{ aspectRatio: `${puzzle.w} / ${puzzle.h}` }}>
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Islands" tabIndex={0} onKeyDown={onKey} onPointerMove={move} onPointerUp={up} onPointerLeave={() => setDrag(null)}>
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} className="br-wave" d={`M${(i * 37) % W} ${(i * 53) % H + 3} q2 -1.5 4 0 t4 0`} />
          ))}
          {puzzle.edges.map((e, k) => {
            const a = centre(e.a)
            const b = centre(e.b)
            const n = game.bridges[k]
            const ox = e.horizontal ? 0 : 1.1
            const oy = e.horizontal ? 1.1 : 0
            return (
              <g key={k} className="br-edge" data-n={n} data-blocked={(!n && blocked(game, k)) || undefined} onClick={() => !done && commit(cycle(game, k))}>
                <line className="br-hit" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                {n === 1 ? <line className="br-bridge" x1={a.x} y1={a.y} x2={b.x} y2={b.y} /> : null}
                {n === 2 ? (
                  <>
                    <line className="br-bridge" x1={a.x - ox} y1={a.y - oy} x2={b.x - ox} y2={b.y - oy} />
                    <line className="br-bridge" x1={a.x + ox} y1={a.y + oy} x2={b.x + ox} y2={b.y + oy} />
                  </>
                ) : null}
              </g>
            )
          })}
          {drag ? <line className="br-drag" x1={centre(drag.from).x} y1={centre(drag.from).y} x2={drag.x} y2={drag.y} /> : null}
          {puzzle.islands.map((s, i) => {
            const have = placed(game, i)
            const state = have === s.n ? 'full' : have > s.n ? 'over' : 'open'
            const { x, y } = centre(i)
            return (
              <g key={i} className="br-island" data-state={state} data-focus={(i === focus) || undefined} data-held={(i === held) || undefined} onPointerDown={(e) => down(i, e)} role="img" aria-label={`Island ${s.n}, row ${s.r + 1}, column ${s.c + 1}, ${have} bridge${have === 1 ? '' : 's'}`}>
                {/* A wider, invisible grab area, so small islands are easy to hit with a finger. */}
                <circle className="br-grab" cx={x} cy={y} r={CELL * 0.55} />
                <circle cx={x} cy={y} r={CELL * 0.42} />
                <text x={x} y={y + 1.2} textAnchor="middle" dominantBaseline="middle">
                  {s.n}
                </text>
              </g>
            )
          })}
        </svg>
        {done ? (
          <Panel title="Every island joined!" result="win">
            <span>
              {LEVELS[level].name} {number} in {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            </span>
            <span className="kit-big">{scoreFor(game, seconds)}</span>
            <button type="button" className="primary-btn" onClick={() => fresh(level, number + 1)}>
              Next puzzle
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Drag from an island toward a neighbour to build a bridge; do it again for a second, and a third time to remove them. Each number says how many bridges touch that island. Bridges cannot cross, and every island must join up. Keys: arrows move, Enter picks an island, then arrows build.</p>
    </div>
  )
}
