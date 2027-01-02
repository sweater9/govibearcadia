import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import { byStrength } from '../lib/computerPlayers'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { Panel } from './kit/Panel'
import { SIZE, aiMove, count, label, legalMoves, newGame, play, scoreFor, winner, type RState } from './reversi/rules'
import './kit/kit.css'
import './reversi/reversi.css'

/** Turned discs go over one after another, outward from the disc just placed, so each capture reads as a line. */
const flipDelay = (i: number, from: number | null) => (from === null ? 0 : (Math.max(Math.abs(Math.floor(i / SIZE) - Math.floor(from / SIZE)), Math.abs((i % SIZE) - (from % SIZE))) - 1) * 70)

/** Pause before the computer answers, so the player can watch the discs turn. */
const THINK_MS = 900

export function Reversi({ onFinish, seed, computer }: GameProps) {
  const random = useMemo(() => createRandom(seed), [seed])
  const [game, setGame] = useState<RState>(() => newGame())
  const [focus, setFocus] = useState(19)
  const run = useReport(onFinish)
  const board = useRef<HTMLDivElement>(null)
  const over = game.over
  const thinking = !over && game.turn === 2
  const hints = useMemo(() => (game.turn === 1 && !over ? new Set(legalMoves(game.cells, 1)) : new Set<number>()), [game, over])
  const [depth, slip] = byStrength(computer, [[1, 0.35], [1, 0.1], [2, 0.05], [3, 0], [4, 0]] as const, [2, 0.05] as const)

  const commit = useCallback(
    (next: RState) => {
      if (next.last !== null && next.moves !== game.moves) playSound([0, 7, 56, 63].includes(next.last) ? 'capture' : 'clack')
      setGame(next)
      if (next.over) {
        const w = winner(next)
        run.report({ score: scoreFor(next), won: w === 1, stats: { discs: count(next.cells, 1), rival: count(next.cells, 2), moves: next.moves, outcome: w === 1 ? 1 : w === 2 ? -1 : 0 } })
      }
    },
    [run, game.moves],
  )

  const place = useCallback(
    (i: number) => {
      if (game.over || game.turn !== 1 || !hints.has(i)) return
      if (game.moves === 0) run.start()
      commit(play(game, i))
    },
    [game, hints, commit, run],
  )

  useEffect(() => {
    if (!thinking) return
    const t = setTimeout(() => commit(play(game, aiMove(game, random, depth, slip))), THINK_MS)
    return () => clearTimeout(t)
  }, [thinking, game, random, commit, depth, slip])

  const move = (to: number) => {
    setFocus(to)
    board.current?.querySelector<HTMLButtonElement>(`[data-i="${to}"]`)?.focus()
  }
  const onKey = (e: KeyboardEvent) => {
    const r = Math.floor(focus / SIZE)
    const c = focus % SIZE
    const to = e.key === 'ArrowUp' ? (r > 0 ? focus - SIZE : focus) : e.key === 'ArrowDown' ? (r < SIZE - 1 ? focus + SIZE : focus) : e.key === 'ArrowLeft' ? (c > 0 ? focus - 1 : focus) : e.key === 'ArrowRight' ? (c < SIZE - 1 ? focus + 1 : focus) : null
    if (to === null) return
    e.preventDefault()
    move(to)
  }

  const restart = () => {
    run.start()
    setGame(newGame())
  }
  const mine = count(game.cells, 1)
  const theirs = count(game.cells, 2)
  const w = winner(game)
  const status = over ? (w === 1 ? 'You win!' : w === 2 ? 'Computer wins' : 'Draw') : thinking ? 'Computer is thinking…' : game.passed ? 'Computer had no move. Your turn' : 'Your move'
  const flipped = new Set(game.flipped)

  return (
    <div className="rv">
      <div className="game-toolbar kit-toolbar rv-bar">
        <div>
          <small>You</small>
          <strong data-testid="rv-mine">{mine}</strong>
        </div>
        <div>
          <small>Computer</small>
          <strong data-testid="rv-theirs">{theirs}</strong>
        </div>
        <div className="rv-turn">
          <small>Turn</small>
          <strong aria-live="polite">{status}</strong>
        </div>
        <button type="button" onClick={restart}>
          <RotateCcw size={15} />
          New
        </button>
      </div>
      <div className="rv-board" ref={board} role="group" aria-label="Reversi board" onKeyDown={onKey} data-turn={game.turn}>
        {game.cells.map((d, i) => (
          <button
            key={i}
            type="button"
            data-i={i}
            className="rv-cell"
            data-disc={d || undefined}
            data-hint={hints.has(i) || undefined}
            data-last={game.last === i || undefined}
            tabIndex={i === focus ? 0 : -1}
            aria-label={`${label(i)}, ${d === 1 ? 'your disc' : d === 2 ? 'computer disc' : hints.has(i) ? 'you can play here' : 'empty'}`}
            onFocus={() => setFocus(i)}
            onClick={() => place(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                place(i)
              }
            }}
          >
            {d ? (
              <span
                key={`${d}-${flipped.has(i) ? game.moves : 0}`}
                className={`rv-disc kit-anim${flipped.has(i) ? ' rv-flip' : ''}${game.last === i ? ' rv-drop' : ''}`}
                data-from={flipped.has(i) ? (d === 1 ? 2 : 1) : undefined}
                style={flipped.has(i) ? { animationDelay: `${flipDelay(i, game.last)}ms` } : undefined}
              />
            ) : hints.has(i) ? (
              <span className="rv-dot" />
            ) : null}
          </button>
        ))}
        {over ? (
          <Panel title={status} result={w === 1 ? 'win' : 'lose'}>
            <span>
              {mine} to {theirs} · score {scoreFor(game)}
            </span>
            <button type="button" className="primary-btn" onClick={restart}>
              Play again
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Place a dark disc so that it traps light discs in a line between two of yours, and they turn dark. Corners can never be turned back. Tap a glowing square, or use the arrow keys and Enter.</p>
    </div>
  )
}
