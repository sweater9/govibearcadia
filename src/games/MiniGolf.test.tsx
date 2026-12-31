import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { MiniGolf } from './MiniGolf'

// Every putt drops at once, so a course can be played through with the keyboard.
vi.mock('./golf/rules', async (importOriginal) => {
  const real = await importOriginal<typeof import('./golf/rules')>()
  return { ...real, putt: (s: import('./golf/rules').GState, a: number, p: number) => ({ ...real.putt(s, a, p), moving: false, sunk: true }) }
})

describe('MiniGolf', () => {
  it('plays six holes in one each and reports the course once under StrictMode', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <MiniGolf onFinish={onFinish} seed="g" />
      </StrictMode>,
    )
    for (let h = 0; h < 6; h++) {
      fireEvent.keyDown(window, { key: ' ' })
      if (h < 5) fireEvent.click(screen.getByRole('button', { name: 'Next hole' }))
    }
    expect(screen.getByText('Course complete')).toBeInTheDocument()
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ score: 300, won: true, stats: { strokes: 6, holesInOne: 6 } })
  })
})
