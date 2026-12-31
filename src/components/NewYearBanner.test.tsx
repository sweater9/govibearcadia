import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { NewYearBanner } from './NewYearBanner'

afterEach(() => vi.useRealTimers())
const at = (d: Date) => { vi.useFakeTimers(); vi.setSystemTime(d) }

describe('NewYearBanner', () => {
  it('appears at midnight on 1 January 2027 and leaves at the next midnight, without a reload', () => {
    at(new Date(2026, 11, 31, 23, 59, 50))
    render(<NewYearBanner />)
    expect(screen.queryByRole('note')).toBeNull()
    act(() => { vi.advanceTimersByTime(30_000) })
    expect(screen.getByRole('note').textContent).toBe('Happy New Year 2027')
    act(() => { vi.setSystemTime(new Date(2027, 0, 1, 23, 59, 30)); vi.advanceTimersByTime(15_000) })
    expect(screen.queryByRole('note')).not.toBeNull()
    act(() => { vi.advanceTimersByTime(30_000) })
    expect(screen.queryByRole('note')).toBeNull()
  })
  it('does not come back the next year', () => {
    at(new Date(2028, 0, 1, 12))
    render(<NewYearBanner />)
    expect(screen.queryByRole('note')).toBeNull()
  })
})
