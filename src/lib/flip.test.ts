import { describe, expect, it } from 'vitest'
import { slideDelta } from './flip'

describe('slideDelta', () => {
  it('is null for a new piece and for one that stayed put', () => {
    expect(slideDelta(undefined, { x: 10, y: 10 })).toBeNull()
    expect(slideDelta({ x: 10, y: 10 }, { x: 11, y: 10 })).toBeNull()
  })
  it('points from the new square back to the old one', () => {
    expect(slideDelta({ x: 100, y: 20 }, { x: 40, y: 20 })).toEqual({ dx: 60, dy: 0 })
  })
})
