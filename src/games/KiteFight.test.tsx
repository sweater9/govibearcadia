import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { KiteFight } from './KiteFight'

vi.mock('./kite/rules', async (importOriginal) => ({ ...(await importOriginal<typeof import('./kite/rules')>()), step: (s: object) => ({ ...s, status: 'over', cuts: 5, lives: 2 }) }))

describe('KiteFight', () => {
  it('reports a finished game exactly once under StrictMode', async () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <KiteFight onFinish={onFinish} seed="k" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Fly' }))
    await waitFor(() => expect(screen.getByText('You rule the sky!')).toBeInTheDocument())
    await new Promise((r) => setTimeout(r, 80))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 1200, won: true, stats: { cuts: 5, kitesLost: 1 } })
  })
})
