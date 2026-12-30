import { memo } from 'react'

// Lane Hopper's pieces, seen from above. One square of the board is 100 x 100.

export const Frog = memo(function Frog() {
  return (
    <svg viewBox="0 0 100 100" className="hp-frog" aria-hidden="true">
      <ellipse cx="50" cy="56" rx="38" ry="34" fill="#0005" />
      <g fill="#ff9d2e" stroke="#5a3300" strokeWidth="3" strokeLinejoin="round">
        <path d="M30 66Q8 62 10 84l-6 6 12 0 4 6 4-10Q30 88 38 78ZM70 66q22-4 20 18l6 6-12 0-4 6-4-10Q70 88 62 78Z" />
        <path d="M32 38Q16 34 14 20l-7-4 9-3 3-8 5 8q3 10 14 14ZM68 38q16-4 18-18l7-4-9-3-3-8-5 8q-3 10-14 14Z" />
      </g>
      <path d="M50 16q24 0 26 30 1 36-26 38-27-2-26-38 2-30 26-30Z" fill="#ffdf3f" stroke="#5a3300" strokeWidth="3.5" />
      <path d="M41 46q9-5 18 0M39 58q11-5 22 0M42 70q8-4 16 0" fill="none" stroke="#e0a800" strokeWidth="4" strokeLinecap="round" />
      <g stroke="#5a3300" strokeWidth="3"><circle cx="35" cy="22" r="11" fill="#fff" /><circle cx="65" cy="22" r="11" fill="#fff" /></g>
      <circle cx="35" cy="18" r="5" fill="#111" /><circle cx="65" cy="18" r="5" fill="#111" /><circle cx="37" cy="16" r="1.7" fill="#fff" /><circle cx="67" cy="16" r="1.7" fill="#fff" />
      <circle cx="34" cy="37" r="4" fill="#ff8f6b" opacity=".8" /><circle cx="66" cy="37" r="4" fill="#ff8f6b" opacity=".8" />
    </svg>)
})

export const Tree = memo(function Tree({ kind }: { kind: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="56" cy="60" rx="38" ry="34" fill="#0005" />
      {kind === 2 ? <>
        <path d="M20 66 32 32l26-10 22 20 2 26-22 14-28-2Z" fill="#7f8b99" /><path d="m32 32 26-10 22 20-24 8Z" fill="#aab5c1" /><path d="m20 66 12-34 24 18-6 30Z" fill="#929eab" /><path d="M24 70q10-8 20 2" stroke="#3f9a5f" strokeWidth="6" fill="none" strokeLinecap="round" />
      </> : <>
        <circle cx="50" cy="50" r="40" fill="#0f3d27" /><circle cx="48" cy="46" r="33" fill="#1b6640" />
        <circle cx="34" cy="38" r="14" fill="#2a8a57" /><circle cx="60" cy="34" r="13" fill="#2a8a57" /><circle cx="52" cy="56" r="13" fill="#2a8a57" /><circle cx="30" cy="32" r="5" fill="#56bd83" /><circle cx="57" cy="29" r="5" fill="#56bd83" />
        {kind === 1 ? <g fill="#ff5a5f"><circle cx="40" cy="52" r="5" /><circle cx="66" cy="50" r="5" /><circle cx="50" cy="32" r="5" /></g> : null}
      </>}
    </svg>)
})

/** Drives to the right; the board flips it for the other way. */
export const Vehicle = memo(function Vehicle({ long, tint, dir }: { long: boolean; tint: string; dir: 1 | -1 }) {
  const w = long ? 200 : 100
  const wheels = long ? [22, 62, 150] : [16, 62]
  return (
    <svg viewBox={`0 0 ${w} 100`} aria-hidden="true" style={dir < 0 ? { transform: 'scaleX(-1)' } : undefined}>
      <rect x="8" y="24" width={w - 14} height="66" rx="14" fill="#0006" />
      {wheels.map((x) => <g key={x} fill="#07090d"><rect x={x} y="12" width="22" height="10" rx="4" /><rect x={x} y="78" width="22" height="10" rx="4" /></g>)}
      {long ? <>
        <rect x="6" y="16" width="136" height="68" rx="6" fill="#eef3f8" /><path d="M6 40h136M6 60h136" stroke={tint} strokeWidth="7" /><path d="M40 16v68M74 16v68M108 16v68" stroke="#0001" strokeWidth="3" />
        <rect x="146" y="18" width="48" height="64" rx="12" fill={tint} /><path d="M168 24q14 26 0 52l12-4q8-22 0-44Z" fill="#10202f" /><rect x="148" y="20" width="40" height="9" rx="4" fill="#fff" opacity=".25" />
        <rect x="4" y="20" width="5" height="12" rx="2" fill="#ff3b4e" /><rect x="4" y="68" width="5" height="12" rx="2" fill="#ff3b4e" /><rect x="190" y="24" width="6" height="12" rx="2" fill="#fff6cf" /><rect x="190" y="64" width="6" height="12" rx="2" fill="#fff6cf" />
      </> : <>
        <rect x="5" y="17" width="90" height="66" rx="20" fill={tint} /><rect x="14" y="19" width="72" height="10" rx="5" fill="#fff" opacity=".28" />
        <path d="M60 28q12 22 0 44l12-4q9-18 0-36Z" fill="#10202f" /><path d="M30 28q-8 22 0 44l-9-5q-5-17 0-34Z" fill="#10202f" /><path d="M34 24h24l-3 6H37ZM34 76h24l-3-6H37Z" fill="#10202f" />
        <rect x="3" y="24" width="5" height="12" rx="2" fill="#ff3b4e" /><rect x="3" y="64" width="5" height="12" rx="2" fill="#ff3b4e" /><rect x="91" y="26" width="6" height="12" rx="2" fill="#fff6cf" /><rect x="91" y="62" width="6" height="12" rx="2" fill="#fff6cf" />
      </>}
    </svg>)
})

/** The eagle's shadow, wings spread. */
export const Eagle = memo(function Eagle() {
  return <svg viewBox="0 0 200 120" aria-hidden="true"><path d="M100 12q8 4 8 16l6 10q40-26 84-8-16 4-20 14-12 0-16 10-14-2-18 8-14-2-24 8l-8 14 14 24-20-8-6 8-6-8-20 8 14-24-8-14q-10-10-24-8-4-10-18-8-4-10-16-10-4-10-20-14 44-18 84 8l6-10q0-12 8-16Z" fill="currentColor" /></svg>
})
