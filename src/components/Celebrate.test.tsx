import { render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Celebrate } from './Celebrate'

const calls: string[] = []
beforeEach(() => {
  calls.length = 0
  HTMLCanvasElement.prototype.getContext = (() => new Proxy({}, { get: (_t, k) => (...a: unknown[]) => void calls.push(String(k) + a.length), set: () => true })) as never
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => setTimeout(() => cb(performance.now()), 16) as unknown as number)
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Celebrate', () => {
  it('is hidden from assistive tech and draws nothing until active', () => {
    const { container } = render(<Celebrate active={false} />)
    expect(container.querySelector('canvas')?.getAttribute('aria-hidden')).toBe('true')
    vi.advanceTimersByTime(100)
    expect(calls.filter((c) => c.startsWith('fillRect'))).toHaveLength(0)
  })
  it('bursts when active, then stops drawing', () => {
    render(<Celebrate active />)
    vi.advanceTimersByTime(200)
    expect(calls.some((c) => c.startsWith('fillRect'))).toBe(true)
    vi.advanceTimersByTime(3000)
    const n = calls.length
    vi.advanceTimersByTime(500)
    expect(calls.length).toBe(n)
  })
  it('does nothing when the person prefers reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    render(<Celebrate active />)
    vi.advanceTimersByTime(300)
    expect(calls.filter((c) => c.startsWith('fillRect'))).toHaveLength(0)
  })
})
