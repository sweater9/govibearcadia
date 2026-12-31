import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PenaltyShootout } from './PenaltyShootout'

// The shootout ends after your first kick, so a run can be finished quickly.
vi.mock('./penalty/rules', async (importOriginal) => {
  const real = await importOriginal<typeof import('./penalty/rules')>()
  return { ...real, isOver: (s: import('./penalty/rules').PState) => s.kicks.length > 0, winner: () => 'you' }
})

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] }))
afterEach(() => vi.useRealTimers())

describe('PenaltyShootout', () => {
  it('takes a kick with the keyboard and reports the shootout once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <PenaltyShootout onFinish={onFinish} seed="p" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Kick off' }))
    fireEvent.keyDown(window, { key: ' ' })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    fireEvent.keyDown(window, { key: ' ' })
    for (let i = 0; i < 40 && !screen.queryByText('You win the shootout!'); i++) {
      act(() => {
        vi.advanceTimersByTime(200)
      })
    }
    expect(screen.getByText('You win the shootout!')).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true })
  })
})
