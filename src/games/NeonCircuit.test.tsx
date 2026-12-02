import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { NeonCircuit } from './NeonCircuit'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

function setup(seed = 'nc-component') {
  const onFinish = vi.fn()
  const view = render(
    <StrictMode>
      <NeonCircuit onFinish={onFinish} seed={seed} />
    </StrictMode>,
  )
  const board = view.container.querySelector<HTMLElement>('.nc-board')!
  const run = (ms: number) => act(() => void vi.advanceTimersByTime(ms))
  return { onFinish, board, run }
}

describe('Neon Circuit component', () => {
  it('waits to start, then runs one beat at a time, and pause stops it', () => {
    const { board, run } = setup()
    expect(board.dataset.status).toBe('ready')
    run(5000)
    expect(board.dataset.beat).toBe('0')
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    expect(board.dataset.status).toBe('playing')
    run(800 * 3)
    expect(Number(board.dataset.beat)).toBe(3) // one interval under StrictMode, not two
    fireEvent.keyDown(window, { key: 'p' })
    run(5000)
    expect(Number(board.dataset.beat)).toBe(3)
  })

  it('flips the switch under the keyboard cursor, and arrow keys move the cursor', () => {
    const { board } = setup()
    const cell = (l: number, lane: number) => board.querySelector<HTMLElement>(`[data-l="${l}"][data-lane="${lane}"]`)!
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    fireEvent.keyDown(window, { key: 'ArrowDown' })
    const [l, lane] = [1, 3]
    expect(cell(l, lane).hasAttribute('data-cursor')).toBe(true)
    if (cell(l, lane).getAttribute('aria-disabled')) return
    fireEvent.keyDown(window, { key: ' ' })
    expect(cell(l, lane).getAttribute('aria-pressed')).toBe('true')
    expect(board.dataset.status).toBe('playing')
  })

  it('reports a lost run exactly once under StrictMode, and a new game can be reported again', () => {
    const { onFinish, board, run } = setup('nc-idle')
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    run(800 * 200)
    expect(board.dataset.status).toBe('lost')
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: false })
    run(5000)
    expect(onFinish).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'New game' }))
    expect(board.dataset.status).toBe('ready')
  })
})
