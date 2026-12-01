import { useLayoutEffect, useRef, type RefObject } from 'react'
import { playSound } from './sound'

export type Pair = { from: number; to: number }

/**
 * Works out which piece went where between two boards, for games whose pieces have no identity of their own (a board is just
 * an array of squares). A piece "arrived" where the square now holds something it did not before, and it "left" a square that
 * used to hold it. Each arrival takes the nearest departure of the same piece, or failing that of the same side (a pawn that
 * promotes changes kind on the way). A capture leaves the enemy's square behind, which is never matched because it is the other
 * side. More than two arrivals is a new game or a loaded save, not a move, so nothing slides. Pure, so it can be tested.
 */
export function pairMoves<T>(prev: readonly T[], next: readonly T[], empty: (t: T) => boolean, side: (t: T) => unknown, width: number): Pair[] {
  if (prev.length !== next.length) return []
  const arrived: number[] = []
  const left: number[] = []
  for (let i = 0; i < next.length; i++) {
    if (prev[i] === next[i]) continue
    if (!empty(next[i])) arrived.push(i)
    if (!empty(prev[i])) left.push(i)
  }
  if (arrived.length === 0 || arrived.length > 2) return []
  const dist = (a: number, b: number) => Math.abs(Math.floor(a / width) - Math.floor(b / width)) + Math.abs((a % width) - (b % width))
  const used = new Set<number>()
  const pairs: Pair[] = []
  for (const to of arrived) {
    const options = left.filter((j) => !used.has(j) && side(prev[j]) === side(next[to]))
    const same = options.filter((j) => prev[j] === next[to])
    const pool = same.length ? same : options
    if (!pool.length) continue
    const from = pool.reduce((best, j) => (dist(j, to) < dist(best, to) ? j : best))
    used.add(from)
    pairs.push({ from, to })
  }
  return pairs
}

/**
 * Glides the piece that just moved from its old square to its new one. Squares are elements marked `data-sq="<index>"` holding a
 * piece matched by `pieceSel`; positions come from the screen, so a flipped board or a resized one just works. Purely visual:
 * skipped for reduced motion, and it never touches game state.
 */
export function useSlide<T>(ref: RefObject<HTMLElement | null>, board: readonly T[], empty: (t: T) => boolean, side: (t: T) => unknown, width: number, pieceSel: string, ms = 260) {
  const last = useRef<readonly T[] | null>(null)
  useLayoutEffect(() => {
    const prev = last.current
    last.current = board
    const root = ref.current
    if (!root || !prev) return
    // Sound belongs to the move, not to the animation, so it plays even when motion is reduced.
    const pairs = pairMoves(prev, board, empty, side, width)
    const occupied = (b: readonly T[]) => b.reduce((n, t) => n + (empty(t) ? 0 : 1), 0)
    if (pairs.length) playSound(pairs.some((m) => !empty(prev[m.to])) || occupied(board) < occupied(prev) ? 'capture' : 'clack')
    else if (occupied(board) < occupied(prev)) playSound('capture') // a mill removes a man without anything moving
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for (const { from, to } of pairs) {
      const a = root.querySelector<HTMLElement>(`[data-sq="${from}"]`)
      const cell = root.querySelector<HTMLElement>(`[data-sq="${to}"]`)
      const piece = cell?.querySelector<HTMLElement>(pieceSel)
      if (!a || !cell || !piece || typeof piece.animate !== 'function') continue
      const ar = a.getBoundingClientRect()
      const br = cell.getBoundingClientRect()
      const dx = ar.left - br.left
      const dy = ar.top - br.top
      if (Math.hypot(dx, dy) < 3) continue
      cell.style.zIndex = '4'
      const anim = piece.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)' })
      const done = () => { cell.style.zIndex = '' }
      anim.onfinish = done
      anim.oncancel = done
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board])
}
