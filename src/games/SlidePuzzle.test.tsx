import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SlidePuzzle } from './SlidePuzzle'

// One slide away from solved, so the component test can finish a board.
vi.mock('./slide/rules', async (importOriginal) => {
  const real = await importOriginal<typeof import('./slide/rules')>()
  return { ...real, newPuzzle: (_seed: string, size = 4) => ({ size, moves: 0, start: [], tiles: [...real.solvedTiles(size).slice(0, -2), 0, size * size - 1] }) }
})

describe('SlidePuzzle', () => {
  it('reports a solved board exactly once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <SlidePuzzle onFinish={onFinish} seed="p" />
      </StrictMode>,
    )
    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(screen.getByText('Solved!')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true, stats: { moves: 1, size: 4 } })
  })
  it('switches between numbers and the picture', () => {
    const { container } = render(<SlidePuzzle onFinish={vi.fn()} seed="p" />)
    expect(screen.getAllByRole('button', { name: /^Tile \d+$/ })).toHaveLength(15)
    fireEvent.click(screen.getByRole('button', { name: 'Show the picture' }))
    expect(container.querySelectorAll('.sl-tile svg')).toHaveLength(15)
  })
})
