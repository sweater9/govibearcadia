import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AirHockey } from './AirHockey'

vi.mock('./hockey/rules', async (importOriginal) => ({ ...(await importOriginal<typeof import('./hockey/rules')>()), step: (s: object) => ({ ...s, status: 'over', score: [7, 3] }) }))

describe('AirHockey', () => {
  it('reports a finished match exactly once under StrictMode', async () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <AirHockey onFinish={onFinish} seed="h" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Face off' }))
    await waitFor(() => expect(screen.getByText('You win!')).toBeInTheDocument())
    await new Promise((r) => setTimeout(r, 80))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true, stats: { goals: 7, against: 3, friend: 0 } })
  })
  it('offers a two-player mode', () => {
    render(<AirHockey onFinish={vi.fn()} seed="h" />)
    fireEvent.click(screen.getByRole('button', { name: '2 players' }))
    expect(screen.getByText(/top uses W A S D/)).toBeInTheDocument()
  })
})
