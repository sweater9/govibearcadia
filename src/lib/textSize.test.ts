import { afterEach, describe, expect, it } from 'vitest'
import { applySize, isSizeId, storedSize } from './textSize'

afterEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.size
})

describe('page size', () => {
  it('defaults to normal and ignores junk in storage', () => {
    expect(storedSize()).toBe('normal')
    localStorage.setItem('govibearcadia.size', 'huge')
    expect(storedSize()).toBe('normal')
    expect(isSizeId('large')).toBe(true)
  })
  it('applies and remembers a size, and normal clears the zoom', () => {
    applySize('larger')
    expect(document.documentElement.dataset.size).toBe('larger')
    expect(storedSize()).toBe('larger')
    applySize('normal')
    expect(document.documentElement.dataset.size).toBeUndefined()
  })
  it('can apply without remembering (first paint)', () => {
    applySize('large', false)
    expect(storedSize()).toBe('normal')
  })
})
