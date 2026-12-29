import { enemyPos, ENEMY_H, ENEMY_W, COLS, ROW_POINTS, type DefenderState } from './rules'

export type Kill = { x: number; y: number; row: number; points: number }

/** What happened between two drawn states, for effects only. Never changes the game. */
export function changes(prev: DefenderState, next: DefenderState): { kills: Kill[]; hit: boolean } {
  // A new game is not an explosion.
  if (prev === next || (next.status === 'ready' && prev.status !== 'ready')) return { kills: [], hit: false }
  const cleared = next.wave > prev.wave
  const kills: Kill[] = []
  prev.enemies.forEach((was, i) => {
    if (!was || (next.enemies[i] && !cleared)) return
    const p = enemyPos(prev, i)
    const row = Math.floor(i / COLS)
    kills.push({ x: p.x + ENEMY_W / 2, y: p.y + ENEMY_H / 2, row, points: ROW_POINTS[row] })
  })
  return { kills, hit: next.lives < prev.lives }
}
