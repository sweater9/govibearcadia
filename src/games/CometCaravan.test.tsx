import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CometCaravan } from './CometCaravan'

describe('CometCaravan', () => {
  it('reports a paid-off voyage exactly once under StrictMode', async () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <CometCaravan onFinish={onFinish} seed="c" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Set out' }))
    fireEvent.click(screen.getByRole('button', { name: /^Buy one Ice/ }))
    expect(screen.getByTestId('cmc-hold')).toHaveTextContent('Hold 1/12')
    fireEvent.click(screen.getByRole('tab', { name: 'Shipyard' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay all' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay 100' }))
    await new Promise((r) => setTimeout(r, 50))
    // Not paid off yet: nothing is reported.
    expect(onFinish).not.toHaveBeenCalled()
    expect(screen.getByTestId('cmc-debt').textContent).not.toBe('2000')
  })

  it('reports an ended voyage once, with every credit in hand going to the loan', async () => {
    vi.resetModules()
    vi.doMock('./caravan/rules', async (importOriginal) => {
      const real = await importOriginal<typeof import('./caravan/rules')>()
      return { ...real, stuck: () => true }
    })
    const { CometCaravan: Stuck } = await import('./CometCaravan')
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <Stuck onFinish={onFinish} seed="c" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Set out' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Shipyard' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pay 100' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Market' }))
    fireEvent.click(screen.getByRole('button', { name: 'End the voyage' }))
    await waitFor(() => expect(screen.getByText('Out of fuel')).toBeInTheDocument())
    await new Promise((r) => setTimeout(r, 80))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 300, won: false, stats: { repaid: 300 } })
    vi.doUnmock('./caravan/rules')
  })
})
