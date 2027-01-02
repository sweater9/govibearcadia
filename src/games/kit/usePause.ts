import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

/**
 * Pause for a timed game. P or Escape and the Pause button switch it, and it comes on by itself when the page is hidden
 * (a call, a message, another tab). Only a run that is being played can be paused.
 */
export function usePause(playing: boolean) {
  const [paused, setPaused] = useState(false)
  const on = useRef(false)
  const since = useRef(0)
  const total = useRef(0)
  const live = useRef(playing)
  live.current = playing

  const set = useCallback((next: boolean) => {
    if (next === on.current || (next && !live.current)) return
    if (next) since.current = Date.now()
    else total.current += Date.now() - since.current
    on.current = next
    setPaused(next)
  }, [])

  useEffect(() => {
    if (!playing) set(false)
  }, [playing, set])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key !== 'p' && e.key !== 'P' && e.key !== 'Escape') return
      if (!live.current) return
      e.preventDefault()
      set(!on.current)
    }
    const onHide = () => {
      if (document.hidden) set(true)
    }
    addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [set])

  return useMemo(
    () => ({
      paused,
      /** Whether the game is paused this instant, for code that runs between renders. */
      on,
      toggle: () => set(!on.current),
      resume: () => set(false),
      /** Forgets earlier pauses: call it when a run begins. */
      begin: () => {
        total.current = 0
      },
      /** How long this run has been paused, to leave out of its time. */
      ms: () => total.current,
    }),
    [paused, set],
  )
}
