/** Preset reactions for online rooms. Players send an index, never free text, so there is nothing to moderate. Pure; shared with the Worker. */
export const REACTIONS = ['👏', '😮', '😅', '😂', '🔥', '🤝'] as const
export const REACTION_LABELS = ['Clap', 'Surprised', 'Phew', 'Laugh', 'Fire', 'Good game'] as const
export const isReaction = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < REACTIONS.length
