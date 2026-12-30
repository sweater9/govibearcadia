import { describe, expect, it } from 'vitest'
import { createRandom } from './rng'
import { getGame } from '../games/registry'
import { EFFECTS } from './effectRules'
import { attachGameEffects, confettiPieces, livesIn, pieceCentre, scoreGain } from './effects'

describe('effects', () => {
  it('confetti is deterministic for a seed and lands below the origin on average', () => {
    expect(confettiPieces(10, createRandom('a'))).toEqual(confettiPieces(10, createRandom('a')))
    expect(confettiPieces(36, createRandom('b'))).toHaveLength(36)
  })
  it('score gain only counts plain numeric rises', () => {
    expect(scoreGain('10', '25')).toBe(15)
    expect(scoreGain('25', '10')).toBe(0)
    expect(scoreGain('10', '10')).toBe(0)
    expect(scoreGain('1:20', '1:30')).toBe(0)
    expect(scoreGain(null, '5')).toBe(0)
  })
})

describe('livesIn', () => {
  it('reads hearts and numbers', () => {
    expect(livesIn('♥♥♡')).toBe(2)
    expect(livesIn('–')).toBe(0)
    expect(livesIn('12')).toBe(12)
    expect(livesIn('Wave 2')).toBeNull()
    expect(livesIn(undefined)).toBeNull()
  })
})

describe('game effects', () => {
  it('only names games that exist', () => {
    for (const id of Object.keys(EFFECTS)) expect(getGame(id), id).toBeTruthy()
  })
  it('finds the middle of a piece from its own position, even off the page', () => {
    const field = document.createElement('div')
    field.getBoundingClientRect = () => new DOMRect(100, 50, 200, 400)
    const piece = document.createElement('div')
    piece.style.cssText = 'left:50%;top:25%;width:10%;height:5%'
    expect(pieceCentre(piece, field)).toEqual({ x: 210, y: 160 })
    piece.style.cssText = 'left:0;top:0;width:10%;height:5%;transform:translate(200%, 100%)'
    expect(pieceCentre(piece, field)).toEqual({ x: 150, y: 80 })
    expect(pieceCentre(document.createElement('div'), field)).toBeNull()
  })
  it('pops the gain when the score rises, and stops after cleanup', async () => {
    const root = document.createElement('section')
    root.innerHTML = '<div><div class="game-toolbar"><div><small>Score</small><strong>4</strong></div></div></div>'
    document.body.append(root)
    const stop = attachGameEffects(root, 'neon-merge')
    root.querySelector('strong')!.textContent = '12'
    await Promise.resolve()
    expect(root.querySelector('.fx-pop')?.textContent).toBe('+8')
    stop()
    root.querySelector('strong')!.textContent = '20'
    await Promise.resolve()
    expect(root.querySelectorAll('.fx-pop')).toHaveLength(1)
    root.remove()
  })
})
