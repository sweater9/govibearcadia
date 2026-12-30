import type { Rock } from './rules'

/** Rocks that were there a moment ago and are not any more. Rocks drift, so each is matched to its nearest twin. */
export function brokenRocks(before: readonly Rock[], after: readonly Rock[], world: number, near = 4): Rock[] {
  const left = [...after]
  const gap = (a: number, b: number) => { const d = Math.abs(a - b) % world; return Math.min(d, world - d) }
  return before.filter((r) => {
    const i = left.findIndex((o) => o.size === r.size && o.spin === r.spin && gap(o.x, r.x) < near && gap(o.y, r.y) < near)
    if (i < 0) return true
    left.splice(i, 1)
    return false
  })
}
