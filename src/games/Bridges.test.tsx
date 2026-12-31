import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Bridges } from './Bridges'
import { edgesFor, type Puzzle } from './bridges/rules'

// A tiny two-island puzzle: one double bridge solves it.
const islands = [{ r: 0, c: 0, n: 2 }, { r: 0, c: 3, n: 2 }]
const tiny: Puzzle = { w: 4, h: 2, islands, edges: edgesFor(4, 2, islands) }
vi.mock('./bridges/rules', async (importOriginal) => {
  const real = await importOriginal<typeof import('./bridges/rules')>()
  return { ...real, newGame: () => ({ puzzle: tiny, bridges: [0], moves: 0 }) }
})

describe('Bridges', () => {
  it('builds bridges from the keyboard and reports a solve exactly once', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <Bridges onFinish={onFinish} seed="b" />
      </StrictMode>,
    )
    const board = screen.getByRole('group', { name: 'Islands' })
    fireEvent.keyDown(board, { key: 'Enter' })
    fireEvent.keyDown(board, { key: 'ArrowRight' })
    expect(screen.getByRole('img', { name: /Island 2, row 1, column 1, 1 bridge$/ })).toBeInTheDocument()
    fireEvent.keyDown(board, { key: 'ArrowRight' })
    expect(screen.getByText('Every island joined!')).toBeInTheDocument()
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true, stats: { islands: 2, moves: 2 } })
  })
})
