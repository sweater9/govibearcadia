import { StrictMode } from 'react'
import { act, fireEvent, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { usePause } from './usePause'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })
const hook = (playing: boolean) => renderHook(({ playing }) => usePause(playing), { initialProps: { playing }, wrapper: StrictMode })

it('P and Escape pause and carry on, and the paused time is counted once', () => {
  const { result } = hook(true)
  fireEvent.keyDown(window, { key: 'p' })
  expect(result.current.paused).toBe(true)
  expect(result.current.on.current).toBe(true)
  vi.advanceTimersByTime(5000)
  fireEvent.keyDown(window, { key: 'Escape' })
  expect(result.current.paused).toBe(false)
  expect(result.current.ms()).toBe(5000)
  result.current.begin()
  expect(result.current.ms()).toBe(0)
})
it('hiding the page pauses, and coming back does not resume by itself', () => {
  const { result } = hook(true)
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })
  expect(result.current.paused).toBe(true)
  hidden.mockReturnValue(false)
  act(() => { document.dispatchEvent(new Event('visibilitychange')) })
  expect(result.current.paused).toBe(true)
})
it('does nothing outside a run, and a run that ends is not left paused', () => {
  const { result, rerender } = hook(false)
  fireEvent.keyDown(window, { key: 'p' })
  act(() => result.current.toggle())
  expect(result.current.paused).toBe(false)
  rerender({ playing: true })
  act(() => result.current.toggle())
  rerender({ playing: false })
  expect(result.current.paused).toBe(false)
})
