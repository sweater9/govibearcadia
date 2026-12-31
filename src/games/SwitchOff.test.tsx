import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SwitchOff } from './SwitchOff'
import { newPuzzle, shortest } from './lights/rules'

describe('SwitchOff', () => {
  it('solving the board reports once, with a perfect score when no move is wasted', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <SwitchOff onFinish={onFinish} seed="s" />
      </StrictMode>,
    )
    const p = newPuzzle('s', 1)
    const cells = screen.getAllByRole('button', { name: /^Row \d, column \d/ })
    expect(cells).toHaveLength(25)
    for (const i of shortest(p.lights, p.size)) fireEvent.click(cells[i])
    expect(screen.getByText('All lights off!')).toBeInTheDocument()
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 1000, won: true, stats: { moves: p.best } })
  })
  it('shows the lights that are on and does not report before it is solved', () => {
    const onFinish = vi.fn()
    render(<SwitchOff onFinish={onFinish} seed="s" />)
    expect(Number(screen.getByTestId('so-lit').textContent)).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole('button', { name: 'Hint' }))
    expect(onFinish).not.toHaveBeenCalled()
  })
})
