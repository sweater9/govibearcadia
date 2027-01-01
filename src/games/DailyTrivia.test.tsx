import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DailyTrivia } from './DailyTrivia'
import { dealQuiz } from './trivia/rules'
import { dailySeed } from '../lib/rng'

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
})
afterEach(() => vi.useRealTimers())

describe('DailyTrivia', () => {
  it('answers ten questions, reports once under StrictMode and starts a streak for today', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <DailyTrivia onFinish={onFinish} />
      </StrictMode>,
    )
    const cards = dealQuiz(dailySeed())
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    for (const c of cards) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`^[ABCD]\\s*${c.options[c.answer].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }))
      fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
    }
    expect(screen.getByText('Well played!')).toBeInTheDocument()
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true, stats: { correct: 10, streak: 1 } })
    expect(JSON.parse(localStorage.getItem('gva-trivia-streak')!)).toMatchObject({ streak: 1 })
  })
  it('runs out of time on a question it is not answered', () => {
    vi.setSystemTime(new Date('2027-03-05T12:00:00Z')) // any other day: on the day itself the page says so instead
    render(<DailyTrivia onFinish={vi.fn()} seed="2027-01-01" />)
    expect(screen.getByText('Questions for 2027-01-01')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    act(() => {
      vi.advanceTimersByTime(16_000)
    })
    expect(screen.getByText('Out of time.')).toBeInTheDocument()
  })
})
