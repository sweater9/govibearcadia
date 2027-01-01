import type { ReactNode } from 'react'

/**
 * The start and end card that sits over a board: a title, a line or two, and the buttons. An end card passes
 * `result`, so the arcade can play its win or lose tune; a start card or a between-rounds card leaves it out.
 */
export function Panel({ title, children, className = '', result }: { title: string; children?: ReactNode; className?: string; result?: 'win' | 'lose' }) {
  return (
    <div className={`kit-panel ${className}`} role="status" data-game-result={result}>
      <strong>{title}</strong>
      {children}
    </div>
  )
}
