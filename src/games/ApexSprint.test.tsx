import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApexSprint } from './ApexSprint'
import { drive } from './apex/autopilot'
import { GRID_TICKS, NO_INPUT, newRace, step, type Input } from './apex/rules'

/** A canvas context that accepts every call, so the drawing code runs for real in jsdom. */
const fakeContext = () =>
  new Proxy({} as Record<string, unknown>, {
    get: (t, k) => (k in t ? t[k as string] : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: () => {} }) : () => {}),
    set: (t, k, v) => ((t[k as string] = v), true),
  })

beforeEach(() => {
  vi.useFakeTimers()
  HTMLCanvasElement.prototype.getContext = (() => fakeContext()) as never
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => setTimeout(() => cb(0), 16) as unknown as number)
  vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id))
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const SEED = 'apex-component'

function setup() {
  const onFinish = vi.fn()
  const view = render(
    <StrictMode>
      <ApexSprint onFinish={onFinish} seed={SEED} />
    </StrictMode>,
  )
  const field = () => view.container.querySelector<HTMLElement>('.ax-field')!
  // One tick per act, as a browser renders them.
  const tick = () => act(() => void vi.advanceTimersByTime(50))
  const ticks = (n: number) => {
    for (let i = 0; i < n; i++) tick()
  }
  const untilDone = (limit = 6000) => {
    for (let i = 0; i < limit && field().dataset.status !== 'finished'; i++) tick()
  }
  return { onFinish, field, tick, ticks, untilDone }
}

const start = () => fireEvent.click(screen.getByRole('button', { name: 'Start' }))

describe('ApexSprint component', () => {
  it('waits for Start, then counts the lights down before the car moves', () => {
    const { field, ticks } = setup()
    expect(field().dataset.started).toBe('false')
    ticks(30)
    expect(field().dataset.tick).toBe('0')
    start()
    ticks(GRID_TICKS - 1)
    expect(field().dataset.status).toBe('grid')
    ticks(2)
    expect(field().dataset.status).toBe('racing')
  })

  it('holding a steering key moves across the road; letting go stops it', () => {
    const { field, ticks } = setup()
    start()
    ticks(GRID_TICKS + 2)
    fireEvent.keyDown(window, { key: 'd' })
    ticks(10)
    const right = Number(field().dataset.lat)
    expect(right).toBeGreaterThan(0.5)
    fireEvent.keyUp(window, { key: 'd' })
    ticks(10)
    expect(Number(field().dataset.lat)).toBe(right)
    fireEvent.keyDown(window, { key: 'a' })
    ticks(5)
    fireEvent.keyUp(window, { key: 'a' })
    expect(Number(field().dataset.lat)).toBeLessThan(right)
  })

  it('a quick tap on a button between two ticks still steers for one tick', () => {
    const { field, ticks } = setup()
    start()
    ticks(GRID_TICKS + 2)
    const left = screen.getByRole('button', { name: /^Left/ })
    fireEvent.pointerDown(left)
    fireEvent.pointerUp(left)
    ticks(3)
    expect(Number(field().dataset.lat)).toBeCloseTo(-0.08, 2)
  })

  it('boost is spent once per press', () => {
    const { field, ticks } = setup()
    start()
    ticks(GRID_TICKS + 20)
    fireEvent.keyDown(window, { key: 'w' })
    ticks(2)
    expect(field().dataset.boosts).toBe('2')
    fireEvent.keyUp(window, { key: 'w' })
    ticks(40)
    expect(field().dataset.boosts).toBe('2')
  })

  it('driving with no input finishes the race and reports once, even under StrictMode', () => {
    const { onFinish, field, ticks, untilDone } = setup()
    start()
    untilDone()
    expect(field().dataset.status).toBe('finished')
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: expect.any(Boolean) })
    expect(onFinish.mock.calls[0][0].stats).toMatchObject({ laps: 3 })
    ticks(100)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('a clean drive with the reference driver, pressing real keys, wins the race', () => {
    const { onFinish, field, tick, untilDone } = setup()
    start()
    let mirror = newRace(`${SEED}:0`, 'harbour')
    const down = new Set<string>()
    const set = (key: string, on: boolean) => {
      if (on && !down.has(key)) fireEvent.keyDown(window, { key })
      if (!on && down.has(key)) fireEvent.keyUp(window, { key })
      if (on) down.add(key)
      else down.delete(key)
    }
    for (let i = 0; i < 5000 && field().dataset.status !== 'finished'; i++) {
      const want: Input = mirror.tick < GRID_TICKS ? NO_INPUT : drive(mirror)
      set('a', want.steer === -1)
      set('d', want.steer === 1)
      set('s', want.brake)
      if (want.boost) fireEvent.keyDown(window, { key: 'w' })
      tick()
      mirror = step(mirror, want)
    }
    untilDone()
    expect(field().dataset.position).toBe('1')
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onFinish.mock.calls[0][0]).toMatchObject({ won: true })
    expect(Number(field().dataset.tyre)).toBeGreaterThan(90)
  })

  it('pause stops the clock', () => {
    const { field, ticks } = setup()
    start()
    ticks(10)
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
    const before = field().dataset.tick
    ticks(30)
    expect(field().dataset.tick).toBe(before)
    fireEvent.click(screen.getByRole('button', { name: 'Resume' }))
    ticks(3)
    expect(Number(field().dataset.tick)).toBe(Number(before) + 3)
  })

  it('New race starts again and the next finish is reported as a second run', () => {
    const { onFinish, field, untilDone } = setup()
    start()
    untilDone()
    expect(onFinish).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'New race' }))
    expect(field().dataset).toMatchObject({ started: 'false', status: 'grid', tick: '0' })
    start()
    untilDone()
    expect(onFinish).toHaveBeenCalledTimes(2)
  })
})
