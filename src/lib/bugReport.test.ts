import { describe, expect, it } from 'vitest'
import { issueUrl, reportText, safePath } from './bugReport'

const ctx = { path: '/play/chess', userAgent: 'UA/1.0', screen: '390x844 @3x', online: true, standalone: false }

describe('bug report', () => {
  it('keeps only a site path, never a query string or a room code', () => {
    expect(safePath('/play/chess?seed=abc&daily=2026-03-01')).toBe('/play/chess')
    expect(safePath('/room/K7M2PQ?g=checkers')).toBe('/room/K7M2PQ') // a path is fine; callers drop rooms below
    expect(safePath('https://evil.example/x')).toBe('/')
    expect(safePath(null)).toBe('/')
  })
  it('lists the page, browser, screen and connection, and the note first', () => {
    const t = reportText(ctx, 'The knight vanished')
    expect(t.startsWith('The knight vanished')).toBe(true)
    for (const line of ['Page: /play/chess', 'Browser: UA/1.0', 'Screen: 390x844 @3x', 'Online: yes', 'Installed app: no']) expect(t).toContain(line)
  })
  it('builds a prefilled issue link on this project', () => {
    const u = new URL(issueUrl(ctx, 'x'))
    expect(u.origin + u.pathname).toBe('https://github.com/sweater9/govibearcadia/issues/new')
    expect(u.searchParams.get('title')).toBe('Problem on /play/chess')
    expect(u.searchParams.get('body')).toContain('Browser: UA/1.0')
  })
})
