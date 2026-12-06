import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Cricket } from './Cricket'
import { APPROACH, WICKETS, bestShot, newMatch } from './cricket/rules'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const SEED = 'cricket-component'

function setup() {
  const onFinish = vi.fn()
  const view = render(
    <StrictMode>
      <Cricket onFinish={onFinish} seed={SEED} />
    </StrictMode>,
  )
  const field = () => view.container.querySelector<HTMLElement>('.cri-field')!
  // One tick per act, as a browser renders them: the ball clock reacts to each tick separately.
  const ticks = (n: number) => {
    for (let i = 0; i < n; i++) act(() => void vi.advanceTimersByTime(40))
  }
  /** Let the clock run with no input until the match is over. */
  const untilOver = (limit = 3000) => {
    for (let i = 0; i < limit && field().dataset.status === 'playing'; i++) ticks(1)
  }
  return { onFinish, field, ticks, untilOver }
}

const KEY = { drive: { '-1': 'a', '0': 's', '1': 'd' }, loft: { '-1': 'q', '0': 'w', '1': 'e' } } as const

describe('Cricket component', () => {
  it('waits for Start, and the ball does not move until then', () => {
    const { field, ticks } = setup()
    expect(field().dataset.phase).toBe('idle')
    ticks(50)
    expect(field().dataset.phase).toBe('idle')
    expect(field().dataset.balls).toBe('0')
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(field().dataset.phase).toBe('ready')
  })

  it('perfect play wins and reports once, even under StrictMode', () => {
    const { onFinish, field, ticks } = setup()
    const match = newMatch(`${SEED}:0`, 'county')
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    for (let i = 0; i < match.deliveries.length && field().dataset.status === 'playing'; i++) {
      const d = match.deliveries[i]
      const shot = bestShot(d)
      ticks(14) // the bowler runs in
      expect(field().dataset.phase).toBe('ball')
      ticks(APPROACH[d.pace])
      if (shot.kind === 'attack') fireEvent.keyDown(window, { key: KEY[shot.loft ? 'loft' : 'drive'][String(shot.dir) as '-1' | '0' | '1'] })
      expect(field().dataset.phase).toBe('result')
      ticks(26)
    }
    expect(field().dataset.status).toBe('won')
    expect(onFinish).toHaveBeenCalledTimes(1)
    const result = onFinish.mock.calls[0][0]
    expect(result).toMatchObject({ won: true })
    expect(result.score).toBeGreaterThan(100)
    expect(result.stats).toMatchObject({ wickets: 0 })
    ticks(100)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('not playing at all is out each ball, and three wickets lose the match, reported once', () => {
    const { onFinish, field, ticks, untilOver } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    untilOver()
    ticks(40)
    expect(field().dataset.status).toBe('lost')
    expect(field().dataset.wickets).toBe(String(WICKETS))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: false, score: 0 })
  })

  it('shots only count while the ball is in flight, and a press before the ball is ignored', () => {
    const { field, ticks } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    fireEvent.keyDown(window, { key: 'w' })
    expect(field().dataset.phase).toBe('ready')
    ticks(14)
    expect(screen.getByRole('button', { name: /Loft straight/ })).toBeEnabled()
  })

  it('pause stops the clock', () => {
    const { field, ticks } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    ticks(5)
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
    const before = field().dataset.t
    ticks(30)
    expect(field().dataset.t).toBe(before)
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }))
    ticks(2)
    expect(Number(field().dataset.t)).toBe(Number(before) + 2)
  })

  it('New game starts again and can report a second run', () => {
    const { onFinish, field, ticks, untilOver } = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    untilOver()
    ticks(40)
    expect(onFinish).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'New game' }))
    expect(field().dataset).toMatchObject({ phase: 'idle', status: 'playing', balls: '0', wickets: '0' })
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    untilOver()
    ticks(40)
    expect(onFinish).toHaveBeenCalledTimes(2)
  })
})
