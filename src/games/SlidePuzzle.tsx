import { useCallback, useEffect, useId, useState } from 'react'
import { Hash, Image, RotateCcw } from 'lucide-react'
import { createRandom } from '../lib/rng'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { Panel } from './kit/Panel'
import { Picture } from './slide/Picture'
import { SIZES, distance, isSolved, newPuzzle, scoreFor, slide, tap, type SState } from './slide/rules'
import './kit/kit.css'
import './slide/slide.css'

const KEY_DIR: Record<string, 'up' | 'down' | 'left' | 'right'> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }

export function SlidePuzzle({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [size, setSize] = useState(4)
  const [round, setRound] = useState(0)
  const [picture, setPicture] = useState(false)
  const [game, setGame] = useState<SState>(() => newPuzzle(base, 4))
  const run = useReport(onFinish)
  const uid = useId().replace(/:/g, '')
  const done = isSolved(game)

  const commit = useCallback(
    (next: SState) => {
      if (next === game) return
      if (game.moves === 0) run.start()
      setGame(next)
      if (isSolved(next)) run.report({ score: scoreFor(next), won: true, stats: { moves: next.moves, size: next.size, picture: picture ? 1 : 0 } })
    },
    [game, run, picture],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const dir = KEY_DIR[e.key]
      if (!dir) return
      e.preventDefault()
      commit(slide(game, dir))
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [game, commit])

  const fresh = (n: number, r: number) => {
    run.start()
    setSize(n)
    setRound(r)
    setGame(newPuzzle(r === 0 ? base : `${base}-${r}`, n))
  }

  const n = game.size
  return (
    <div className="sl">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Moves</small>
          <strong data-testid="sl-moves">{game.moves}</strong>
        </div>
        <div>
          <small>Out of place</small>
          <strong>{distance(game)}</strong>
        </div>
        <div className="kit-tools">
          <button type="button" aria-pressed={picture} onClick={() => setPicture(!picture)} aria-label={picture ? 'Show numbers' : 'Show the picture'}>
            {picture ? <Hash size={15} /> : <Image size={15} />}
            {picture ? 'Numbers' : 'Picture'}
          </button>
          <button type="button" onClick={() => fresh(size, round + 1)}>
            <RotateCcw size={15} />
            New
          </button>
        </div>
      </div>
      <div className="sl-sizes" role="group" aria-label="Board size">
        {SIZES.map((s) => (
          <button key={s} type="button" className="kit-btn" aria-pressed={s === size} onClick={() => fresh(s, round)}>
            {s}×{s}
          </button>
        ))}
      </div>
      <div className="sl-board" data-picture={picture || undefined} style={{ ['--n' as string]: n }} aria-label="Sliding tiles" role="group">
        {game.tiles.map((t, i) =>
          t === 0 ? null : (
            <button
              key={t}
              type="button"
              className="sl-tile kit-anim"
              data-home={t === i + 1 || undefined}
              style={{ ['--x' as string]: i % n, ['--y' as string]: Math.floor(i / n) }}
              aria-label={`Tile ${t}`}
              onClick={() => commit(tap(game, i))}
            >
              {picture ? (
                <svg viewBox={`${((t - 1) % n) * (100 / n)} ${Math.floor((t - 1) / n) * (100 / n)} ${100 / n} ${100 / n}`} aria-hidden="true">
                  <Picture id={`${uid}-${t}`} />
                </svg>
              ) : null}
              <span>{t}</span>
            </button>
          ),
        )}
        {done ? (
          <Panel title="Solved!" result="win">
            <span>
              {game.moves} moves on the {n}×{n} board
            </span>
            {picture ? (
              <svg className="sl-whole" viewBox="0 0 100 100" aria-hidden="true">
                <Picture id={`${uid}-whole`} />
              </svg>
            ) : null}
            <span className="kit-big">{scoreFor(game)}</span>
            <button type="button" className="primary-btn" onClick={() => fresh(size, round + 1)}>
              Next puzzle
            </button>
          </Panel>
        ) : null}
      </div>
      <p className="game-help">Tap a tile in line with the gap to slide it, or use the arrow keys. Put the tiles in order, 1 at the top left and the gap at the bottom right.</p>
    </div>
  )
}
