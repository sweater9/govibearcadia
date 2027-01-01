import { memo } from 'react'

export const SunArt = memo(function SunArt() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><g fill="#fff3b0">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M24 3l3.2 7h-6.400Z" transform={`rotate(${a} 24 24)`} />)}</g><circle cx="24" cy="24" r="11.5" fill="#ffc21f" stroke="#fff3b0" strokeWidth="2" /><path d="M17.5 21q2-4.5 6.5-4.8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".85" /></svg>
})
export const MoonArt = memo(function MoonArt() {
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M29 7A17.5 17.5 0 1 0 41 31 15 15 0 0 1 29 7Z" fill="#e6ebff" stroke="#aab6f0" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="17" cy="23" r="2.6" fill="#bfc8f2" /><circle cx="22" cy="33" r="3.2" fill="#bfc8f2" /><g fill="#ffe9a3"><path d="M37 9l1.3 3.2 3.2 1.3-3.2 1.300L37 18l-1.3-3.2-3.2-1.3 3.2-1.300Z" /><circle cx="42" cy="22" r="1.2" /></g></svg>
})
