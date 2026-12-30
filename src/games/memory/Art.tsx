import { memo } from 'react'

// One drawn picture per symbol. Shape and colour both differ, so a pair can be told apart without colour.

const PICTURES: Record<string, React.ReactNode> = {
  '◆': <><path d="M18 24h28l12 14-26 34L6 38Z" fill="#ff5f9e" transform="translate(0 -10)" /><path d="M18 14h28l-6 14H24Z" fill="#ffc2da" /><path d="M6 28h18l8 34Z" fill="#e03a7f" /><path d="M58 28H40l-8 34Z" fill="#b8225f" /><path d="M24 28h16l-8 34Z" fill="#ff86b6" /></>,
  '✦': <><path d="M32 3l8 19 21 2-16 14 5 21-18-11-18 11 5-21L3 24l21-2Z" fill="#ffc93c" stroke="#e08f10" strokeWidth="2.5" strokeLinejoin="round" /><path d="M32 10l5 14 15 2-20 8Z" fill="#fff0b3" /></>,
  '●': <><circle cx="32" cy="32" r="19" fill="#4da8ff" /><path d="M14 26q18 8 36-1M15 39q17 7 34 0" stroke="#1f6fd0" strokeWidth="4" fill="none" /><circle cx="25" cy="23" r="5" fill="#cfe8ff" /><path d="M14 38C2 47 6 51 22 45S62 22 57 18c-2-2-6-1-9 1" fill="none" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" /></>,
  '▲': <><path d="M32 5L60 56H4Z" fill="#4fd68a" stroke="#1d8f55" strokeWidth="2.5" strokeLinejoin="round" /><path d="M32 5L60 56H36Z" fill="#26a564" /><path d="M32 5l9 16-5 4-4-4-5 4-4-4Z" fill="#fff" /></>,
  '☾': <><path d="M42 6A27 27 0 1 0 58 45 23 23 0 0 1 42 6Z" fill="#c9b6ff" stroke="#7d5be0" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="22" cy="28" r="4" fill="#9a7df0" /><circle cx="27" cy="44" r="5.5" fill="#9a7df0" /><path d="M51 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#ffe08a" /></>,
  '⬡': <><path d="M32 4l24 14v28L32 60 8 46V18Z" fill="#ff8a3d" stroke="#c4520f" strokeWidth="2.5" strokeLinejoin="round" /><path d="M32 4l24 14-24 14L8 18Z" fill="#ffc08f" /><path d="M32 32v28L8 46V18Z" fill="#ff9d5c" /><path d="M32 18l8 4.5-8 4.5-8-4.5Z" fill="#fff2e5" /></>,
}

export const Face = memo(function Face({ symbol }: { symbol: string }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true">{PICTURES[symbol]}</svg>
})
export const Back = memo(function Back() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" fill="none">
      <rect x="5" y="5" width="54" height="54" rx="7" stroke="#b7a6ff" strokeOpacity=".5" strokeWidth="1.5" />
      <path d="M32 10L54 32 32 54 10 32Z" stroke="#b7a6ff" strokeOpacity=".45" strokeWidth="1.5" /><circle cx="32" cy="32" r="12" fill="#ffffff14" stroke="#ffd66b" strokeWidth="1.8" />
      <path d="M32 23l2.5 6.5L41 32l-6.5 2.5L32 41l-2.5-6.5L23 32l6.5-2.5Z" fill="#ffd66b" />
      <g fill="#b7a6ff" fillOpacity=".8"><circle cx="12" cy="12" r="1.8" /><circle cx="52" cy="12" r="1.8" /><circle cx="12" cy="52" r="1.8" /><circle cx="52" cy="52" r="1.8" /></g>
    </svg>)
})
