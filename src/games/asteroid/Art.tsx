import { memo } from 'react'
import { createRandom } from '../../lib/rng'
import { RADIUS, type Size } from './rules'

const rnd = createRandom('rock-blaster-sky')
const STARS = Array.from({ length: 130 }, () => [rnd() * 100, rnd() * 100, 0.1 + rnd() * rnd() * 0.42, rnd()] as const)

export const Defs = memo(function Defs() {
  return (
    <defs>
      <radialGradient id="aa-stone" cx=".34" cy=".28" r=".85"><stop offset="0" stopColor="#d9c6ae" /><stop offset=".45" stopColor="#8f7a69" /><stop offset="1" stopColor="#41352f" /></radialGradient>
      <radialGradient id="aa-stone-2" cx=".34" cy=".28" r=".85"><stop offset="0" stopColor="#c3cbd8" /><stop offset=".45" stopColor="#727d91" /><stop offset="1" stopColor="#313747" /></radialGradient>
      <linearGradient id="aa-hull" x1="0" x2="1"><stop offset="0" stopColor="#7d93b5" /><stop offset=".5" stopColor="#f6faff" /><stop offset="1" stopColor="#7d93b5" /></linearGradient>
      <linearGradient id="aa-fire" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#ffe066" /><stop offset=".7" stopColor="#ff7a2f" /><stop offset="1" stopColor="#ff3b2f" stopOpacity="0" /></linearGradient>
      <radialGradient id="aa-neb-a" gradientUnits="userSpaceOnUse" cx="24" cy="70" r="46"><stop offset="0" stopColor="#8a4dff" stopOpacity=".34" /><stop offset="1" stopColor="#8a4dff" stopOpacity="0" /></radialGradient>
      <radialGradient id="aa-neb-b" gradientUnits="userSpaceOnUse" cx="78" cy="26" r="42"><stop offset="0" stopColor="#1fb6c9" stopOpacity=".26" /><stop offset="1" stopColor="#1fb6c9" stopOpacity="0" /></radialGradient>
      <radialGradient id="aa-world" cx=".32" cy=".3" r=".9"><stop offset="0" stopColor="#7fb6ff" /><stop offset=".5" stopColor="#2f5fae" /><stop offset="1" stopColor="#0b1838" /></radialGradient>
    </defs>)
})

export const Space = memo(function Space() {
  return (
    <g>
      <rect width="100" height="100" fill="url(#aa-neb-a)" /><rect width="100" height="100" fill="url(#aa-neb-b)" />
      {STARS.map(([x, y, r, k], i) => <circle key={i} cx={x} cy={y} r={r} fill={k < 0.12 ? '#ffd9a0' : k > 0.9 ? '#a9d4ff' : '#fff'} opacity={0.35 + k * 0.6} />)}
      <g opacity=".55"><circle cx="82" cy="85" r="9" fill="url(#aa-world)" /><ellipse cx="82" cy="85" rx="15" ry="3" fill="none" stroke="#a9c4ee" strokeWidth=".7" transform="rotate(-18 82 85)" /></g>
    </g>)
})

/** A lumpy rock that keeps to its collision circle: the same `spin` always gives the same rock. */
export const RockShape = memo(function RockShape({ size, spin }: { size: Size; spin: number }) {
  const random = createRandom(`rock:${spin}`)
  const r = RADIUS[size]
  const n = size === 1 ? 8 : 11
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + random() * 0.25
    const d = r * (0.9 + random() * 0.17)
    return [Math.cos(a) * d, Math.sin(a) * d] as const
  })
  const craters = Array.from({ length: size + 1 }, () => { const a = random() * 6.28; const d = r * random() * 0.55; return [Math.cos(a) * d, Math.sin(a) * d, r * (0.12 + random() * 0.13)] as const })
  return (
    <>
      <path d={`M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`} fill={random() < 0.5 ? 'url(#aa-stone)' : 'url(#aa-stone-2)'} stroke="#1a1512" strokeWidth=".35" strokeLinejoin="round" />
      {craters.map(([x, y, c], i) => <g key={i}><circle cx={x} cy={y} r={c} fill="#0005" /><path d={`M${x - c} ${y}A${c} ${c} 0 0 0 ${x + c} ${y}`} fill="none" stroke="#fff5" strokeWidth=".25" /></g>)}
    </>)
})

/** Points up at angle 0. `burn` is the flame's length, 0 when coasting. */
export function Ship({ burn }: { burn: number }) {
  return (
    <>
      {burn > 0 ? <path className="aa-flame" d={`M-1.1 1.7Q0 ${1.7 + burn * 1.5} 0 ${1.7 + burn}Q0 ${1.7 + burn * 1.5} 1.1 1.7Z M-.9 1.7L0 ${1.8 + burn}L.9 1.7Z`} fill="url(#aa-fire)" /> : null}
      <path d="M-.9 .1L-2.6 2 -2.5 2.7 -.8 1.900Z M.9 .1L2.6 2 2.5 2.7 .8 1.900Z" fill="#e0454f" stroke="#5c1218" strokeWidth=".18" />
      <path d="M0 -3.4Q1.3 -1.6 1.2 .7L.9 2H-.9L-1.2 .7Q-1.3 -1.6 0 -3.4Z" fill="url(#aa-hull)" stroke="#23314a" strokeWidth=".2" />
      <path d="M0 -2.200Q.7 -1.2 .55 -.2H-.55Q-.7 -1.2 0 -2.200Z" fill="#37c8ff" stroke="#0e4a66" strokeWidth=".14" /><path d="M-.6 .7H.6" stroke="#e0454f" strokeWidth=".35" />
      <path d="M-2.55 1.200V2.500M2.55 1.200V2.5" stroke="#dfe8f5" strokeWidth=".3" />
    </>)
}
