import { describe, expect, it } from 'vitest'
import { getGame } from '../games/registry'
import { attachFit, FITS, fitScale } from './fit'

describe('fitScale', () => {
  it('fills whichever side runs out first', () => {
    expect(fitScale(400, 400, 900, 600)).toBe(1.5)
    expect(fitScale(400, 200, 900, 600)).toBe(2.25)
  })
  it('shrinks a board that is too tall, but never below a playable size', () => {
    expect(fitScale(400, 400, 900, 300)).toBe(0.75)
    expect(fitScale(400, 400, 900, 40)).toBe(0.5)
  })
  it('respects a widest size and ignores a board with no layout', () => {
    expect(fitScale(400, 400, 900, 900, 600)).toBe(1.5)
    expect(fitScale(0, 0, 900, 900)).toBe(1)
  })
})

describe('attachFit', () => {
  it('only names games that exist', () => {
    for (const id of Object.keys(FITS)) expect(getGame(id), id).toBeTruthy()
  })
  it('leaves an unlisted game, or one with no layout yet, untouched', () => {
    const shell = document.createElement('section')
    shell.innerHTML = '<div class="merge"><div class="merge-board"></div></div>'
    const before = shell.innerHTML
    attachFit(shell, 'poker')()
    attachFit(shell, 'neon-merge')()
    expect(shell.innerHTML).toBe(before)
  })
})
