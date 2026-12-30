import type { Direction } from './state'
import type { Board } from './logic'

export type Cell = [row: number, col: number]
export type Slide = { from: Cell; to: Cell; merged: boolean }

/** Where every tile goes on a move, and which places merge. For the animation only: `move` in logic.ts is the rule. */
export function slides(board: Board, dir: Direction): Slide[] {
  const n = board.length
  const out: Slide[] = []
  // Walk each line from the side the tiles move towards.
  const at = (line: number, i: number): Cell => (dir === 'left' ? [line, i] : dir === 'right' ? [line, n - 1 - i] : dir === 'up' ? [i, line] : [n - 1 - i, line])
  for (let line = 0; line < n; line++) {
    const tiles = Array.from({ length: n }, (_, i) => at(line, i)).filter(([r, c]) => board[r][c])
    for (let i = 0, slot = 0; i < tiles.length; i++, slot++) {
      const [r, c] = tiles[i]
      const next = tiles[i + 1]
      const merged = !!next && board[next[0]][next[1]] === board[r][c]
      out.push({ from: tiles[i], to: at(line, slot), merged })
      if (merged) { out.push({ from: next, to: at(line, slot), merged }); i++ }
    }
  }
  return out
}
