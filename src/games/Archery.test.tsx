import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Archery } from './Archery'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('Archery', () => {
  it('shoots ten arrows with the keyboard and reports the round once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <Archery onFinish={onFinish} seed="a" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    for (let i = 0; i < 10; i++) {
      fireEvent.keyDown(window, { key: ' ' })
      fireEvent.keyUp(window, { key: ' ' })
      act(() => {
        vi.advanceTimersByTime(500)
      })
    }
    expect(screen.getByText(/You beat the score!|Round over/)).toBeInTheDocument()
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0].stats.par).toBeGreaterThanOrEqual(70)
  })
  it('shows the distance, the wind and the score to beat', () => {
    render(<Archery onFinish={vi.fn()} seed="a" />)
    expect(screen.getByTestId('ar-distance')).toHaveTextContent(/\d+ m/)
    expect(screen.getByTestId('ar-wind')).toHaveTextContent(/Calm|\d/)
    expect(Number(screen.getByTestId('ar-par').textContent)).toBeGreaterThanOrEqual(70)
  })
})
