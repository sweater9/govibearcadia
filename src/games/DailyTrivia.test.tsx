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
  it('opens today’s finished set on its results, so it cannot be replayed for a better score', () => {
    const onFinish = vi.fn()
    const first = render(<DailyTrivia onFinish={onFinish} />)
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    for (let i = 0; i < 10; i++) {
      fireEvent.click(screen.getAllByRole('button', { name: /^A/ })[0])
      fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
    }
    first.unmount()
    render(<DailyTrivia onFinish={onFinish} />)
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument()
    expect(screen.getByText(/Come back tomorrow/)).toBeInTheDocument()
    // Looking at the results again is not a new ending, so the end tune stays quiet.
    expect(document.querySelector('[data-game-result]')).toBeNull()
    expect(onFinish).toHaveBeenCalledTimes(1)
  })
  it('the daily challenge stays open until it is won, even after a go from the home page', () => {
    const play = (right: boolean) => {
      fireEvent.click(screen.getByRole('button', { name: 'Start' }))
      for (const c of dealQuiz(dailySeed())) {
        fireEvent.click(screen.getAllByRole('button', { name: /^[ABCD]/ })[right ? c.answer : (c.answer + 1) % 4])
        fireEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
      }
    }
    const open = (seed?: string) => render(<DailyTrivia onFinish={vi.fn()} seed={seed} />)
    let page = open()
    play(true)
    page.unmount()
    page = open(dailySeed())
    play(false)
    page.unmount()
    page = open(dailySeed())
    play(true)
    page.unmount()
    open(dailySeed())
    expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument()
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
