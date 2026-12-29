import { render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ShadeSpark } from './ShadeSpark'

describe('ShadeSpark', () => {
  it('embeds the bundled game from this site, with a title and a full screen button', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <ShadeSpark onFinish={onFinish} />
      </StrictMode>,
    )
    const frame = screen.getByTitle(/Shade & Spark/)
    expect(frame.getAttribute('src')).toBe('/games/shade-spark/index.html')
    expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-same-origin')
    expect(screen.getByRole('button', { name: /full screen/i })).toBeTruthy()
    // The bundle cannot report a result, so the component never claims one.
    expect(onFinish).not.toHaveBeenCalled()
  })
})
