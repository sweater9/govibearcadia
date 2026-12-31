import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Reversi } from './Reversi'

vi.mock('./reversi/rules', async (importOriginal) => {
  const real = await importOriginal<typeof import('./reversi/rules')>()
  // The first move ends the game, so a run can be finished in one tap.
  return { ...real, play: (s: import('./reversi/rules').RState, at: number) => ({ ...real.play(s, at), over: true }) }
})

describe('Reversi', () => {
  it('shows the four legal opening moves and four discs', () => {
    render(<Reversi onFinish={vi.fn()} seed="r" />)
    expect(screen.getAllByRole('button', { name: /you can play here/ })).toHaveLength(4)
    expect(screen.getByTestId('rv-mine')).toHaveTextContent('2')
    expect(screen.getByTestId('rv-theirs')).toHaveTextContent('2')
  })
  it('reports a finished game exactly once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <Reversi onFinish={onFinish} seed="r" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'D3, you can play here' }))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true, stats: { discs: 4, rival: 1 } })
    expect(screen.getByText('Play again')).toBeInTheDocument()
  })
})
