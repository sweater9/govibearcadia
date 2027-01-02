import { ARCADE_COVERS } from './arcade'
import { BOARD_COVERS, type Cover } from './boards'
import { CARAVAN_COVERS } from './caravan'
import { CARD_COVERS } from './cards'
import { MORE_COVERS } from './more'
import { PUZZLE_COVERS } from './puzzles'
import { REDRAWN_COVERS } from './redrawn'

export type { Cover }
export const COVERS: Record<string, Cover> = { ...BOARD_COVERS, ...CARD_COVERS, ...PUZZLE_COVERS, ...ARCADE_COVERS, ...MORE_COVERS, ...REDRAWN_COVERS, ...CARAVAN_COVERS }
