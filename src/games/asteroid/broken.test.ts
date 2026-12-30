import { describe, expect, it } from 'vitest'
import { brokenRocks } from './broken'
import type { Rock } from './rules'

const rock = (x: number, y: number, size: Rock['size'], spin = 1): Rock => ({ x, y, vx: 0, vy: 0, size, spin })

describe('brokenRocks', () => {
  it('finds the one that was hit, however the list is reordered', () => {
    const a = [rock(10, 10, 3), rock(50, 50, 2, 2), rock(80, 20, 1, 3)]
    const b = [rock(80.4, 20, 1, 3), rock(10.5, 10, 3), rock(50, 50, 1, 4), rock(50, 50, 1, 5)]
    expect(brokenRocks(a, b, 100)).toEqual([a[1]])
  })
  it('follows a rock that drifts over the edge', () => {
    expect(brokenRocks([rock(99.5, 5, 2)], [rock(0.4, 5, 2)], 100)).toEqual([])
  })
})
