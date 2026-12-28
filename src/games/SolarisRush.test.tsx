import { render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { SolarisRush } from './SolarisRush'

describe('SolarisRush', () => {
  it('embeds the bundled game from this site, with a title and a full screen button', () => {
    const onFinish = vi.fn()
    render(
      <StrictMode>
        <SolarisRush onFinish={onFinish} />
      </StrictMode>,
    )
    const frame = screen.getByTitle(/Solaris Rush/)
    expect(frame.getAttribute('src')).toBe('/games/solaris-rush/index.html')
    expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-same-origin')
    expect(screen.getByRole('button', { name: /full screen/i })).toBeTruthy()
    // The bundle cannot report a result, so the component never claims one.
    expect(onFinish).not.toHaveBeenCalled()
  })
})
