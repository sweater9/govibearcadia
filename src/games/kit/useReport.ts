import { useMemo, useRef } from 'react'
import type { GameResult } from '../../types'

/**
 * Reports a finished run exactly once. Call `start()` when a run begins and `report()` when it ends, from an event
 * handler, a timer or an animation callback, never from inside a state updater (StrictMode runs those twice).
 */
export function useReport(onFinish: (result: GameResult) => void) {
  const finish = useRef(onFinish)
  finish.current = onFinish
  const done = useRef(false)
  const startedAt = useRef(Date.now())
  return useMemo(
    () => ({
      start() {
        done.current = false
        startedAt.current = Date.now()
      },
      /** `pausedMs` is left out of the run's time. */
      report(result: Omit<GameResult, 'durationMs'>, pausedMs = 0) {
        if (done.current) return false
        done.current = true
        finish.current({ ...result, durationMs: Math.max(0, Date.now() - startedAt.current - pausedMs) })
        return true
      },
      get reported() {
        return done.current
      },
    }),
    [],
  )
}
