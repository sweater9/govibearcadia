import { memo } from 'react'

export const FlagArt = memo(function FlagArt() {
  return <svg className="ms-flag" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="13" cy="28" rx="8" ry="2" fill="#0004" /><path d="M11 4V28" stroke="#fff6e0" strokeWidth="2.6" strokeLinecap="round" /><path d="M12.3 4.500Q18 2.5 22 6t6 1.500Q26 12 27.5 16 22 18 18.5 15.500T12.3 16.500Z" fill="#ff3d4f" stroke="#9c1226" strokeWidth="1.2" strokeLinejoin="round" /></svg>
})
export const Bomb = memo(function Bomb() {
  return (
    <svg className="ms-bomb" viewBox="0 0 32 32" aria-hidden="true">
      <g stroke="#1d2230" strokeWidth="3.4" strokeLinecap="round"><path d="M16 4V28M4 16H28M7.5 7.500l17 17M24.5 7.500l-17 17" /></g>
      <circle cx="16" cy="16" r="8.5" fill="#2b3245" stroke="#10141e" strokeWidth="1.5" /><circle cx="13" cy="12.8" r="2.6" fill="#fff" opacity=".85" /><circle cx="18.5" cy="18.5" r="1.8" fill="#ff4d5e" />
    </svg>)
})
/** A flower or tuft on some squares, chosen by position only, so it says nothing about where the mines are. */
export const Turf = memo(function Turf({ r, c }: { r: number; c: number }) {
  const k = (r * 7 + c * 11 + r * c) % 9
  if (k > 3) return null
  return (
    <svg className="ms-turf" viewBox="0 0 32 32" aria-hidden="true">
      {k === 0 ? <g transform="translate(21 20)"><g fill="#fff">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-3.2" rx="1.9" ry="2.7" transform={`rotate(${a})`} />)}</g><circle r="1.9" fill="#ffd23f" /></g> : <path d={k === 1 ? 'M8 24q1-5-1-8M10 24q0-6 2-9M12 24q2-3 5-4' : 'M18 14q1-4-1-7M20 14q0-5 2-7M22 14q2-2 4-3'} stroke="#2c7a2f" strokeWidth="1.7" strokeLinecap="round" fill="none" opacity=".75" />}
    </svg>)
})
