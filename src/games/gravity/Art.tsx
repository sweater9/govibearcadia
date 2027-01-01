import { memo } from 'react'

/** Feet on the floor of the square; the stylesheet turns it over when gravity points up. */
export const Astronaut = memo(function Astronaut({ dead }: { dead: boolean }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6.5" y="15" width="19" height="11" rx="3.5" fill={dead ? '#8b4452' : '#ff8a3d'} />
      <path d="M11 24v6.500M21 24v6.5" stroke="#dfe8f6" strokeWidth="5" strokeLinecap="round" /><path d="M8 31h6M18 31h6" stroke="#ff8a3d" strokeWidth="2" strokeLinecap="round" />
      <rect x="9" y="15" width="14" height="12" rx="4" fill="#f4f8ff" /><rect x="12.5" y="19" width="7" height="4.5" rx="1" fill="#5b6b88" /><circle cx="14.5" cy="21.2" r=".9" fill="#5dffb0" /><circle cx="17.5" cy="21.2" r=".9" fill="#ffd23f" />
      <circle cx="16" cy="9.5" r="8.7" fill="#f4f8ff" stroke="#a9b8d3" strokeWidth=".8" /><rect x="9.3" y="5.5" width="13.4" height="8.6" rx="4.2" fill={dead ? '#5c2230' : '#173a6e'} /><path d="M11.5 8.500q1.5-2 4-2" stroke="#9fdcff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      {dead ? <path d="M12.5 8.500l2.5 2.500m0-2.500l-2.5 2.500M17.5 8.500l2.5 2.500m0-2.500l-2.5 2.5" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" /> : null}
    </svg>)
})
export const Spikes = memo(function Spikes({ floor }: { floor: boolean }) {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><g transform={floor ? undefined : 'rotate(180 16 16)'}>{[1, 11.5, 22].map((x) => <g key={x}><path d={`M${x} 32L${x + 4.5} 11 ${x + 9} 32Z`} fill="#ff4d6a" /><path d={`M${x + 4.5} 11L${x + 9} 32H${x + 4.5}Z`} fill="#a8183a" /></g>)}</g></svg>
})
export const Hatch = memo(function Hatch() {
  return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#0f6a45" stroke="#7dffc0" strokeWidth="2" /><circle cx="16" cy="16" r="9" fill="#3fe09a" /><path d="M11 16.500l3.5 3.5 7-8" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
})
