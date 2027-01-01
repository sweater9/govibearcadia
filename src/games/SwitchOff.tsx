import { useCallback, useRef, useState, type KeyboardEvent } from 'react'
import { Lightbulb, RotateCcw, Undo2 } from 'lucide-react'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { Panel } from './kit/Panel'
import { LEVELS, hint, lit, newPuzzle, press, reset, scoreFor, solved, undo, type LState } from './lights/rules'
import './kit/kit.css'
import './lights/lights.css'

export function SwitchOff({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [level, setLevel] = useState(1)
  const [round, setRound] = useState(0)
  const [game, setGame] = useState<LState>(() => newPuzzle(base, 1))
  const [focus, setFocus] = useState(0)
  const [tip, setTip] = useState<number | null>(null)
  const [hints, setHints] = useState(0)
  const run = useReport(onFinish)
  const grid = useRef<HTMLDivElement>(null)
  const done = solved(game)

  const commit = useCallback(
    (next: LState) => {
      setGame(next)
      setTip(null)
      if (solved(next)) run.report({ score: Math.max(50, scoreFor(next) - hints * 100), won: true, stats: { moves: next.moves, best: next.best, hints, size: next.size } })
    },
    [run, hints],
  )

  const tap = (i: number) => {
    if (done) return
    if (game.moves === 0) run.start()
    commit(press(game, i))
  }
  const fresh = (lv: number, r: number) => {
    run.start()
    setLevel(lv)
    setRound(r)
    setHints(0)
    setTip(null)
    setGame(newPuzzle(r === 0 ? base : `${base}-${r}`, lv))
  }
  const onKey = (e: KeyboardEvent) => {
    const n = game.size
    const r = Math.floor(focus / n)
    const c = focus % n
    const to = e.key === 'ArrowUp' ? (r > 0 ? focus - n : focus) : e.key === 'ArrowDown' ? (r < n - 1 ? focus + n : focus) : e.key === 'ArrowLeft' ? (c > 0 ? focus - 1 : focus) : e.key === 'ArrowRight' ? (c < n - 1 ? focus + 1 : focus) : null
    if (e.key === 'z' || e.key === 'u') return commit(undo(game))
    if (to === null) return
    e.preventDefault()
    setFocus(to)
    grid.current?.querySelector<HTMLButtonElement>(`[data-i="${to}"]`)?.focus()
  }
  const showHint = () => {
    const h = hint(game)
    if (h === null) return
    setHints(hints + 1)
    setTip(h)
  }

  return (
    <div className="so" style={{ ['--n' as string]: game.size }}>
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Lit</small>
          <strong data-testid="so-lit">{lit(game)}</strong>
        </div>
        <div>
          <small>Moves</small>
          <strong data-testid="so-moves">{game.moves}</strong>
        </div>
        <div>
          <small>Best possible</small>
          <strong>{game.best}</strong>
        </div>
        <div className="kit-tools">
          <button type="button" onClick={() => commit(undo(game))} disabled={!game.pressed.length || done} aria-label="Undo">
            <Undo2 size={15} />
          </button>
          <button type="button" onClick={showHint} disabled={done}>
            <Lightbulb size={15} />
            Hint
          </button>
          <button type="button" onClick={() => setGame(reset(game))} disabled={!game.pressed.length || done} aria-label="Start this board again">
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
      <div className="so-levels" role="group" aria-label="Board size">
        {LEVELS.map((l, i) => (
          <button key={l.name} type="button" className="kit-btn" aria-pressed={i === level} onClick={() => fresh(i, round)}>
            {l.name} {l.size}×{l.size}
          </button>
        ))}
      </div>
      <div className="so-board" ref={grid} role="group" aria-label="Lights" onKeyDown={onKey} data-done={done || undefined}>
        {game.lights.map((on, i) => (
          <button
            key={i}
            type="button"
            data-i={i}
            className="so-light kit-anim"
            data-on={on || undefined}
            data-tip={tip === i || undefined}
            tabIndex={i === focus ? 0 : -1}
            aria-label={`Row ${Math.floor(i / game.size) + 1}, column ${(i % game.size) + 1}, ${on ? 'on' : 'off'}`}
            onFocus={() => setFocus(i)}
            onClick={() => tap(i)}
          />
        ))}
        {done ? (
          <Panel title="All lights off!" result="win">
            <span>
              {game.moves} moves · best possible {game.best}
              {hints ? ` · ${hints} hint${hints > 1 ? 's' : ''}` : ''}
            </span>
            <span className="kit-big">{Math.max(50, scoreFor(game) - hints * 100)}</span>
            <div className="kit-row">
              <button type="button" className="primary-btn" onClick={() => fresh(level, round + 1)}>
                Next board
              </button>
            </div>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Pressing a light flips it and the lights above, below and beside it. Turn every light off in as few moves as you can. Arrow keys and Enter work too; Z undoes.</p>
    </div>
  )
}
