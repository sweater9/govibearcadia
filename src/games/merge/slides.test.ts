import { describe, expect, it } from 'vitest'
import { createRandom } from '../../lib/rng'
import { move, type Board } from './logic'
import { slides } from './slides'

const DIRS = ['left', 'right', 'up', 'down'] as const

describe('merge slides', () => {
  it('says where each tile goes and which ones join', () => {
    expect(slides([[2, 0, 2, 4], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'left')).toEqual([
      { from: [0, 0], to: [0, 0], merged: true },
      { from: [0, 2], to: [0, 0], merged: true },
      { from: [0, 3], to: [0, 1], merged: false },
    ])
  })
  it('always agrees with the rules', () => {
    const random = createRandom('slides')
    for (let n = 0; n < 200; n++) {
      const board: Board = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => [0, 0, 2, 2, 4, 8][Math.floor(random() * 6)]))
      for (const dir of DIRS) {
        const out: Board = Array.from({ length: 4 }, () => Array(4).fill(0))
        for (const s of slides(board, dir)) out[s.to[0]][s.to[1]] += board[s.from[0]][s.from[1]]
        expect(out).toEqual(move(board, dir).board)
      }
    }
  })
})
