import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { MAX_WAIT_MS, roomSettled, startOffline } from './offlineStart'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

it('starts at once on an ordinary page', () => {
  const register = vi.fn()
  startOffline(register, '/play/neon-snake')
  expect(register).toHaveBeenCalledTimes(1)
})
it('waits for the room to answer on a room page, and starts only once', () => {
  const register = vi.fn()
  startOffline(register, '/room/ABC234')
  expect(register).not.toHaveBeenCalled()
  roomSettled()
  roomSettled()
  vi.advanceTimersByTime(MAX_WAIT_MS * 2)
  expect(register).toHaveBeenCalledTimes(1)
})
it('starts anyway when the room never answers', () => {
  const register = vi.fn()
  startOffline(register, '/room/ABC234')
  vi.advanceTimersByTime(MAX_WAIT_MS)
  expect(register).toHaveBeenCalledTimes(1)
})
