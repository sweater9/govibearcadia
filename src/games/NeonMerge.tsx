import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { burst, centreOf, ring, slideFrom } from '../lib/fx'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { highestTile, newGame, step, type Direction, type MergeState } from './merge/state'
import { slides, type Slide } from './merge/slides'

const tileClass = (value: number) => (value === 0 ? 'tile-empty' : `tile-${Math.min(value, 2048)}`)

const KEYS: Record<string, Direction> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
}

export function NeonMerge({ onFinish, seed }: GameProps) {
  const random = useMemo(() => createRandom(seed), [seed])
  const [game, setGame] = useState<MergeState>(() => newGame(random))
  // How the tiles moved last: they slide there, and only merged and new tiles pop.
  const [moved, setMoved] = useState<Slide[] | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const startedAt = useRef(Date.now())
  const reported = useRef(false)

  // Reports a run at most once, from event handlers only (never from a state updater).
  const report = useCallback(
    (state: MergeState) => {
      if (reported.current) return
      reported.current = true
      onFinish({
        score: state.score,
        durationMs: Date.now() - startedAt.current,
        won: highestTile(state.board) >= 2048,
        stats: { highestTile: highestTile(state.board) },
      })
    },
    [onFinish],
  )

  const act = useCallback(
    (dir: Direction) => {
      const next = step(game, dir, random)
      if (next === game) return
      setMoved(slides(game.board, dir))
      setGame(next)
      if (next.over) report(next)
    },
    [game, random, report],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const dir = KEYS[e.key]
      if (!dir) return
      e.preventDefault()
      act(dir)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [act])

  useLayoutEffect(() => {
    const tiles = boardRef.current?.children
    if (!moved || !tiles?.length) return
    const el = ([y, x]: [number, number]) => tiles[y * 4 + x]
    // Measure everything first: a tile that has started to slide no longer reports its own place.
    const places = moved.map((m) => [centreOf(el(m.from)), centreOf(el(m.to))])
    for (const [i, m] of moved.entries()) {
      const [from, to] = places[i]
      slideFrom(el(m.to), from, 110)
      if (!m.merged || (m.from[0] === m.to[0] && m.from[1] === m.to[1])) continue
      // The lowest tiles are dark, and dark sparks would not show.
      const colour = game.board[m.to[0]][m.to[1]] <= 4 ? '#9be7ff' : getComputedStyle(el(m.to)).backgroundColor
      burst(to.x, to.y, colour, 8, 0.8)
      ring(to.x, to.y, colour, 44)
    }
  }, [moved, game.board])

  const arrived = (y: number, x: number) => moved?.some((m) => m.to[0] === y && m.to[1] === x && !m.merged)

  const restart = () => {
    // An abandoned run with progress still counts once; a finished run was already reported.
    if (game.score > 0) report(game)
    reported.current = false
    startedAt.current = Date.now()
    setMoved(null)
    setGame(newGame(random))
  }

  return (
    <div className="merge">
      <div className="game-toolbar">
        <div>
          <small>Score</small>
          <strong>{game.score}</strong>
        </div>
        <button onClick={restart}>
          <RotateCcw size={16} />
          New game
        </button>
      </div>
      <div className="merge-board" ref={boardRef}>
        {game.board.flatMap((row, y) =>
          row.map((value, x) => (
            <div className={`merge-tile ${tileClass(value)}${value && moved && !arrived(y, x) ? ' tile-new' : ''}`} key={`${y}-${x}`}>
              {value || ''}
            </div>
          )),
        )}
      </div>
      <div className="dpad">
        <button onClick={() => act('up')} aria-label="Up">↑</button>
        <div>
          <button onClick={() => act('left')} aria-label="Left">←</button>
          <button onClick={() => act('down')} aria-label="Down">↓</button>
          <button onClick={() => act('right')} aria-label="Right">→</button>
        </div>
      </div>
      {game.over ? (
        <div className="game-over">
          <h3>Signal lost</h3>
          <p>Final score: {game.score}</p>
          <button className="primary-btn" onClick={restart}>
            Try again
          </button>
        </div>
      ) : null}
    </div>
  )
}
