import { useEffect, useRef } from 'react'

/** Calls `tick(dtMs)` every animation frame while `active`, with the step capped so a slow frame cannot jump ahead. */
export function useLoop(tick: (dt: number) => void, active: boolean, cap = 40) {
  const fn = useRef(tick)
  fn.current = tick
  useEffect(() => {
    if (!active) return
    let raf = 0
    let last = performance.now()
    const frame = () => {
      // Read the clock here rather than trusting the frame's timestamp, which some browsers and test clocks set differently.
      const now = performance.now()
      const dt = Math.min(cap, Math.max(0, now - last))
      last = now
      fn.current(dt)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [active, cap])
}
