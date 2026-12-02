import { Bug, Check } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { issueUrl, reportText, safePath, type ReportContext } from '../lib/bugReport'

const context = (path: string): ReportContext => ({
  path,
  userAgent: navigator.userAgent,
  screen: `${innerWidth}x${innerHeight} @${devicePixelRatio}x`,
  online: navigator.onLine,
  standalone: typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches,
})

/** A report needs no account on this site: it opens a pre-filled GitHub issue (only when clicked) or copies the text to send anywhere. */
export function ReportProblem() {
  const [params] = useSearchParams()
  const [note, setNote] = useState('')
  const [copied, setCopied] = useState(false)
  const from = safePath(params.get('from'))
  const ctx = context(from.startsWith('/room/') ? '/room' : from) // a room code stays out of the report
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reportText(ctx, note))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* the text area below stays as the fallback */
    }
  }
  return (
    <section id="report" aria-label="Report a problem">
      <h2>Report a problem</h2>
      <p>
        Found something broken? Describe it, then open a report on GitHub (needs a free GitHub account) or copy the details and send them to whoever shared this site with you.
        It includes the page you were on ({ctx.path}), your browser, screen size and whether you were online. It never includes scores, history or room codes.
      </p>
      <label className="report-note">
        What happened?
        <textarea rows={4} value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <div className="pp-backup">
        <a className="primary-btn" href={issueUrl(ctx, note)} target="_blank" rel="noopener noreferrer">
          <Bug size={18} aria-hidden="true" /> Open a report on GitHub
        </a>
        <button type="button" className="secondary-btn" onClick={copy}>
          {copied ? <Check size={16} /> : null} {copied ? 'Copied' : 'Copy the details'}
        </button>
      </div>
    </section>
  )
}
