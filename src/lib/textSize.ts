/** Page size for readability: scales the whole page like browser zoom. Stored on this device only. */
export const SIZES = [
  { id: 'normal', label: 'Normal' },
  { id: 'large', label: 'Large' },
  { id: 'larger', label: 'Larger' },
] as const
export type SizeId = (typeof SIZES)[number]['id']
const KEY = 'govibearcadia.size'
export const isSizeId = (v: unknown): v is SizeId => SIZES.some((s) => s.id === v)

export function storedSize(): SizeId {
  try {
    const v = localStorage.getItem(KEY)
    return isSizeId(v) ? v : 'normal'
  } catch {
    return 'normal'
  }
}

export function applySize(id: SizeId, remember = true): void {
  // The zoom itself lives in src/styles/comfort.css, keyed on this attribute.
  if (id === 'normal') delete document.documentElement.dataset.size
  else document.documentElement.dataset.size = id
  if (!remember) return
  try {
    localStorage.setItem(KEY, id)
  } catch {
    /* the choice just won't persist */
  }
}
