import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Tambola } from './Tambola'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

describe('Tambola', () => {
  it('plays a whole game against the computer and reports it once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <Tambola onFinish={onFinish} seed="t" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Play with the computer' }))
    fireEvent.change(screen.getByRole('combobox', { name: 'Calling speed' }), { target: { value: '2' } })
    for (let i = 0; i < 120 && !screen.queryByText(/Game over|You win!/); i++) {
      act(() => {
        vi.advanceTimersByTime(2500)
      })
    }
    expect(screen.getByText(/Game over|You win!/)).toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(20_000)
    })
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 0, won: false })
  })
  it('a wrong claim is a bogey', () => {
    render(<Tambola onFinish={vi.fn()} seed="t" />)
    fireEvent.click(screen.getByRole('button', { name: 'Play with the computer' }))
    fireEvent.click(screen.getByRole('button', { name: /Full House/ }))
    expect(screen.getByText(/bogey/)).toBeInTheDocument()
  })
  it('caller mode shows the number board and calls on request', () => {
    render(<Tambola onFinish={vi.fn()} seed="t" />)
    fireEvent.click(screen.getByRole('button', { name: 'Call for a family game' }))
    expect(screen.getByLabelText('Number board').children).toHaveLength(90)
    fireEvent.click(screen.getByRole('button', { name: 'Call next number' }))
    expect(screen.getByTestId('tb-last').textContent).toMatch(/^\d+$/)
  })
})
