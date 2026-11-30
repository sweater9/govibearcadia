import { useLayoutEffect, useRef, type RefObject } from 'react'

export type Pos = { x: number; y: number }

/** How far a piece has to travel from where it was, or null when it did not move (or is new). Pure, so it can be tested. */
export function slideDelta(prev: Pos | undefined, next: Pos, min = 3): { dx: number; dy: number } | null {
  if (!prev) return null
  const dx = prev.x - next.x
  const dy = prev.y - next.y
  return Math.hypot(dx, dy) < min ? null : { dx, dy }
}

/**
 * Slides pieces from their old square to their new one. Mark each piece with `data-flip="<stable id>"`; whenever `key` changes
 * (the game state), any marked piece that ended up somewhere else glides there. Positions are measured from the board's own corner,
 * so the board moving on the page (text above it changing height, say) is never mistaken for a piece moving. Purely visual:
 * skipped for reduced motion, and it never touches game state.
 */
export function useFlip(ref: RefObject<HTMLElement | null>, key: unknown, ms = 240) {
  const last = useRef(new Map<string, Pos>())
  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
    const origin = root.getBoundingClientRect()
    const now = new Map<string, Pos>()
    root.querySelectorAll<HTMLElement>('[data-flip]').forEach((el) => {
      const id = el.dataset.flip as string
      const r = el.getBoundingClientRect()
      const pos = { x: r.left - origin.left, y: r.top - origin.top }
      now.set(id, pos)
      if (reduce || typeof el.animate !== 'function') return
      const d = slideDelta(last.current.get(id), pos)
      if (d) el.animate([{ transform: `translate(${d.dx}px, ${d.dy}px)` }, { transform: 'translate(0, 0)' }], { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)' })
    })
    last.current = now
  }, [ref, key, ms])
}
