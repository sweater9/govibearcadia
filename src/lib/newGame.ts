/** True for one month from the day a game was added (YYYY-MM-DD), by the visitor's own clock. A short month ends on its last day. */
export function isNewGame(added: string | undefined, now: Date): boolean {
  if (!added) return false
  const [y, m, d] = added.split('-').map(Number)
  const lastDay = new Date(y, m + 1, 0).getDate()
  return now < new Date(y, m, Math.min(d, lastDay))
}
