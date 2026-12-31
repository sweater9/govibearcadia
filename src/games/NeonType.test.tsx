import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { NeonType } from './NeonType'

// The first frame ends the run, so a whole run can be checked without waiting.
vi.mock('./typing/rules', async (importOriginal) => ({ ...(await importOriginal<typeof import('./typing/rules')>()), step: (s: object) => ({ ...s, status: 'over', points: 90, zapped: 3, lives: 0 }) }))

describe('NeonType', () => {
  it('reports a finished run exactly once under StrictMode', async () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <NeonType onFinish={onFinish} seed="n" />
      </StrictMode>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Start' }))
    await waitFor(() => expect(screen.getByText('The city went dark')).toBeInTheDocument())
    await new Promise((r) => setTimeout(r, 80))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 90, won: false, stats: { words: 3 } })
  })
  it('has a text box for phone keyboards', () => {
    render(<NeonType onFinish={vi.fn()} seed="n" />)
    expect(screen.getByRole('textbox', { name: 'Type the falling words' })).toBeInTheDocument()
  })
})
