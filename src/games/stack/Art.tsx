import { memo } from 'react'
import { createRandom } from '../../lib/rng'

// The city the tower climbs out of. Drawn once; the game only slides and fades the layers.

const rnd = createRandom('stack-sky')
const STARS = Array.from({ length: 46 }, () => [rnd() * 100, rnd() * 100, 0.25 + rnd() * 0.5] as const)
const NEAR = Array.from({ length: 9 }, (_, i) => ({ x: i * 11.5 - 2, w: 9 + rnd() * 4, h: 16 + rnd() * 24, roof: Math.floor(rnd() * 3) }))
const FAR = Array.from({ length: 12 }, (_, i) => ({ x: i * 8.6 - 2, w: 7 + rnd() * 3, h: 28 + rnd() * 26 }))
const LIT = NEAR.flatMap((b) => Array.from({ length: Math.floor(b.h / 4) * 3 }, (_, k) => ({ x: b.x + 1.4 + (k % 3) * (b.w / 3.3), y: 100 - b.h + 2.5 + Math.floor(k / 3) * 4, on: rnd() < 0.45 })))

export const City = memo(function City() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {FAR.map((b, i) => <rect key={i} x={b.x} y={100 - b.h} width={b.w} height={b.h} fill="#3a4c86" opacity=".55" />)}
      {NEAR.map((b, i) => <g key={i} fill="#1b2550"><rect x={b.x} y={100 - b.h} width={b.w} height={b.h} />{b.roof === 1 ? <path d={`M${b.x} ${100 - b.h}h${b.w}l${-b.w / 2} -5Z`} /> : b.roof === 2 ? <path d={`M${b.x + b.w / 2 - 0.4} ${100 - b.h - 7}h.8v7h-.8Z`} /> : null}</g>)}
      {LIT.map((w, i) => <rect key={i} x={w.x} y={w.y} width="1.6" height="1.9" fill={w.on ? '#ffd97a' : '#2c3a70'} />)}
    </svg>)
})
export const Clouds = memo(function Clouds() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="#fff">
      {[[14, 18, 1], [70, 34, 1.2], [30, 60, 0.9], [84, 78, 1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity=".5"><ellipse rx="11" ry="2.6" /><ellipse cx="-3" cy="-2" rx="5" ry="3" /><ellipse cx="4" cy="-1.6" rx="4" ry="2.4" /></g>)}
    </svg>)
})
export const Stars = memo(function Stars() {
  return <><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" fill="#fff">{STARS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} opacity={0.4 + r} />)}</svg><svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><circle cx="80" cy="16" r="6" fill="#fff3c9" /><circle cx="77.5" cy="14.5" r="5.2" fill="#0b1130" /></svg></>
})
