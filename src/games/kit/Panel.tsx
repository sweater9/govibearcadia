import type { ReactNode } from 'react'

/** The start and end card that sits over a board: a title, a line or two, and the buttons. */
export function Panel({ title, children, className = '' }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`kit-panel ${className}`} role="status">
      <strong>{title}</strong>
      {children}
    </div>
  )
}
