import { describe, expect, it } from 'vitest'
import { REACTIONS, REACTION_LABELS, isReaction } from './reactions'

describe('reactions', () => {
  it('accepts only the preset indexes', () => {
    expect(REACTIONS.every((_, i) => isReaction(i))).toBe(true)
    for (const bad of [-1, REACTIONS.length, 1.5, '1', null, undefined, NaN, {}]) expect(isReaction(bad)).toBe(false)
  })
  it('has a spoken label for every reaction', () => {
    expect(REACTION_LABELS).toHaveLength(REACTIONS.length)
  })
})
