import { memo } from 'react'
import { createRandom } from '../../lib/rng'

const rnd = createRandom('rhythm-stage')
const BARS = Array.from({ length: 20 }, (_, i) => ({ x: i * 5 + 0.6, h: 12 + rnd() * 34, d: Math.floor(rnd() * 4) }))

/** The stage behind the lanes: a sun, spotlights and an equaliser that jumps on the beat. */
export const Stage = memo(function Stage() {
  return (
    <svg className="rh-stage" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rh-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1a0b3d" /><stop offset=".6" stopColor="#4a1a6e" /><stop offset="1" stopColor="#12082b" /></linearGradient>
        <linearGradient id="rh-bar" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff5fd2" /><stop offset="1" stopColor="#5a4dff" stopOpacity=".2" /></linearGradient>
        <linearGradient id="rh-sun" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffd66b" /><stop offset="1" stopColor="#ff4f9a" /></linearGradient>
      </defs>
      <rect width="100" height="120" fill="url(#rh-sky)" />
      <g fill="#fff" opacity=".07"><path d="M8 0L0 92h38Z" /><path d="M92 0l8 92H62Z" /><path d="M50 0L28 98h44Z" /></g>
      <ellipse cx="50" cy="44" rx="26" ry="22" fill="url(#rh-sun)" opacity=".55" /><g fill="#4a1a6e" opacity=".8"><rect y="46" width="100" height="1.5" /><rect y="51" width="100" height="2" /><rect y="57" width="100" height="2.5" /></g>
      <g className="rh-bars">{BARS.map((b, i) => <rect key={i} data-d={b.d} x={b.x} y={100 - b.h} width="3.8" height={b.h} rx=".8" fill="url(#rh-bar)" opacity=".7" />)}</g>
    </svg>)
})
