/** "Report a problem": a plain-text report with no personal data (no scores, history, nicknames or room codes), pure so it can be tested. */
export const REPO_ISSUES = 'https://github.com/sweater9/govibearcadia/issues/new'

export type ReportContext = { path: string; userAgent: string; screen: string; online: boolean; standalone: boolean }

/** Where the player was, kept to a path on this site (no query string, so a room code or seed never leaves with it). */
export const safePath = (from: string | null | undefined): string => (from && /^\/[A-Za-z0-9/_-]*/.exec(from)?.[0]) || '/'

export function reportText(c: ReportContext, note = ''): string {
  return [
    note.trim() || '(Describe what happened and what you expected.)',
    '',
    '---',
    `Page: ${safePath(c.path)}`,
    `Browser: ${c.userAgent}`,
    `Screen: ${c.screen}`,
    `Online: ${c.online ? 'yes' : 'no'}`,
    `Installed app: ${c.standalone ? 'yes' : 'no'}`,
  ].join('\n')
}

export const issueUrl = (c: ReportContext, note = ''): string => {
  const title = `Problem on ${safePath(c.path)}`
  return `${REPO_ISSUES}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(reportText(c, note))}`
}
