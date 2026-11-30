import { describe, expect, it } from 'vitest'
import { pairMoves } from './slide'

const empty = (t: string) => t === '.'
const side = (t: string) => (t === t.toUpperCase() ? 'w' : 'b')

describe('pairMoves', () => {
  it('pairs a simple move', () => {
    expect(pairMoves('P...'.split(''), '..P.'.split(''), empty, side, 4)).toEqual([{ from: 0, to: 2 }])
  })
  it('does not pair a capture with the captured enemy square', () => {
    // white P on 0 takes black p on 1: arrival on 1, departure from 0; the black piece is gone, not a mover
    expect(pairMoves('Pp..'.split(''), '.P..'.split(''), empty, side, 4)).toEqual([{ from: 0, to: 1 }])
  })
  it('pairs castling as two slides, by piece', () => {
    expect(pairMoves('K..R'.split(''), '.RK.'.split(''), empty, side, 4).sort((a, b) => a.to - b.to)).toEqual([{ from: 3, to: 1 }, { from: 0, to: 2 }])
  })
  it('lets a promoting pawn slide although it changed kind', () => {
    expect(pairMoves('P.'.split(''), '.Q'.split(''), empty, side, 2)).toEqual([{ from: 0, to: 1 }])
  })
  it('slides nothing for a new game or an unchanged board', () => {
    expect(pairMoves('PPPP'.split(''), '....'.split(''), empty, side, 4)).toEqual([])
    expect(pairMoves('....'.split(''), 'PPPP'.split(''), empty, side, 4)).toEqual([])
    expect(pairMoves('P..'.split(''), 'P..'.split(''), empty, side, 3)).toEqual([])
  })
  it('a placed piece with nothing leaving has nothing to slide from', () => {
    expect(pairMoves('....'.split(''), '.P..'.split(''), empty, side, 4)).toEqual([])
  })
})
