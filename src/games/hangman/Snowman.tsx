import { memo } from 'react'
import { MELT_STAGES } from './rules'

const SNOW = [[14, 20], [34, 44], [50, 14], [108, 52], [126, 74], [22, 70], [92, 12], [140, 48], [8, 46], [116, 30]]

/** A snowman in the sun. `stage` is 0 (whole) to MELT_STAGES (a puddle with a hat in it). */
export const Snowman = memo(function Snowman({ stage, won, label }: { stage: number; won: boolean; label: string }) {
  const m = stage / MELT_STAGES
  const k = 1 - m
  const gone = stage >= MELT_STAGES
  const X = 66
  const GROUND = 112
  // Heights of the three balls, and where each one rests on the one below.
  const base = 40 * (1 - 0.9 * m)
  const mid = 28 * (1 - 0.93 * m)
  const head = 23 * (1 - 0.88 * m * m)
  const midFoot = GROUND - base + 5 * k
  const headFoot = midFoot - mid + 4 * k
  const top = headFoot - head
  const faceY = headFoot - head / 2
  const move = (x: number, y: number, more = '') => ({ transform: `translate(${x}px,${y.toFixed(1)}px) ${more}` })
  const ball = (y: number, w: number, h: number) => ({ ...move(X, y - h / 2, `scale(${(w / 2).toFixed(2)},${(h / 2).toFixed(2)})`), opacity: gone ? 0 : 1 })
  const smile = won ? 5 : 4 - 7 * m
  const armY = midFoot - mid * 0.6
  const fallen = stage >= 8
  return (
    <svg className="hm-snowman" viewBox="0 0 150 130" role="img" aria-label={label} data-stage={stage} data-won={won || undefined}>
      <defs>
        <linearGradient id="hm-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3f7fd0" /><stop offset="1" stopColor="#bfe3ff" /></linearGradient>
        <linearGradient id="hm-warm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9f4a" /><stop offset="1" stopColor="#ffe6b0" /></linearGradient>
        <radialGradient id="hm-ball" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#eaf4ff" /><stop offset="1" stopColor="#a9c8ea" /></radialGradient>
      </defs>
      <rect width="150" height="130" fill="url(#hm-sky)" /><rect className="hm-soft" width="150" height="130" fill="url(#hm-warm)" style={{ opacity: m * 0.85 }} />
      <g className="hm-soft" style={move(122, 26, `scale(${(0.75 + m * 0.65).toFixed(2)})`)}>
        <g stroke="#ffd23f" strokeWidth="3" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0-14V-18" transform={`rotate(${a})`} />)}</g><circle r="10.5" fill="#ffd23f" />
      </g>
      <path d="M0 92Q30 76 62 90T150 82V130H0Z" fill="#d5e8fb" /><g fill="#2f7d5b"><path d="M20 62l9 15h-5l8 13H8l8-13h-5Z" /><path d="M134 66l7 12h-4l6 10h-18l6-10h-4Z" /></g><g fill="#fff"><path d="M20 62l5 8q-5 3-10 0Z" /><path d="M134 66l4 7q-4 2-8 0Z" /></g>
      <path d="M0 104Q40 94 80 102T150 98V130H0Z" fill="#fff" />
      <ellipse className="hm-soft" cx="0" cy="0" rx="50" ry="9" fill="#7fc4f2" stroke="#d9f1ff" strokeWidth="1.5" style={{ ...move(X, GROUND + 1, `scale(${(0.35 + 0.65 * m).toFixed(2)})`), opacity: stage ? 0.95 : 0 }} />
      <g stroke="#6b4426" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <g className="hm-soft" style={fallen ? move(X - 16, GROUND + 5, 'rotate(-4deg)') : move(X - 14 + 4 * m, armY, `rotate(${won ? 14 : -m * 62}deg)`)}><path d="M0 0L-20-10M-14-7l-2-7M-14-7l-7 1" /></g>
        <g className="hm-soft" style={fallen ? move(X + 18, GROUND + 3, 'rotate(10deg)') : move(X + 14 - 4 * m, armY, `rotate(${won ? -14 : m * 62}deg)`)}><path d="M0 0L20-10M14-7l2-7M14-7l7 1" /></g>
      </g>
      <circle className="hm-soft" r="1" fill="url(#hm-ball)" style={ball(GROUND, 48 + 4 * m, base)} />
      <circle className="hm-soft" r="1" fill="url(#hm-ball)" style={ball(midFoot, 34 + 2 * m, mid)} />
      <g fill="#24324d">{[0.28, 0.62].map((at, i) => <circle key={i} className="hm-soft" r="1.9" style={gone ? move(X - 24 + i * 9, GROUND + 3 + i * 2) : move(X, midFoot - mid * at)} />)}</g>
      <circle className="hm-soft" r="1" fill="url(#hm-ball)" style={ball(headFoot, 26 - 3 * m, head)} />
      <g className="hm-soft" style={move(X, headFoot + 1, `scale(${(1 - 0.15 * m).toFixed(2)})`)} opacity={gone ? 0 : 1}><path d="M-12-3Q0 3 12-3L12 2Q0 8-12 2Z" fill="#e0454f" /><path d="M6 3l7 13-6 2-5-13Z" fill="#c22f3c" /></g>
      <g className="hm-soft" style={{ ...move(X, faceY, `scale(1,${Math.max(0.3, head / 23).toFixed(2)})`), opacity: gone ? 0 : 1 }}>
        {won ? <path d="M-7-2q2.5-4 5 0M2-2q2.5-4 5 0" stroke="#24324d" strokeWidth="1.8" fill="none" strokeLinecap="round" /> : <g fill="#24324d"><circle cx="-4.5" cy="-3" r="1.7" /><circle cx="4.5" cy="-3" r="1.7" /></g>}
        <path d={`M-5 ${5.5 - smile / 3}Q0 ${(5.5 + smile).toFixed(1)} 5 ${5.5 - smile / 3}`} stroke="#24324d" strokeWidth="1.7" fill="none" strokeLinecap="round" />
      </g>
      <path className="hm-soft" d="M0-2L13 1 0 2.500Z" fill="#ff8a2b" style={gone ? move(X + 14, GROUND + 4, 'rotate(8deg)') : move(X, faceY + 0.5, `rotate(${m * 45}deg)`)} />
      <g className="hm-soft" style={gone ? move(X - 2, GROUND + 1, 'rotate(-9deg)') : move(X, top + 3, `rotate(${-m * 12}deg)`)}><rect x="-9" y="-17" width="18" height="17" rx="2" fill="#26314f" /><rect x="-9" y="-6" width="18" height="4" fill="#e0454f" /><rect x="-15" y="-2" width="30" height="4" rx="2" fill="#1b2440" /></g>
      {stage >= 4 && !gone && !won ? <g className="hm-drips" fill="#4aa8e8">{[-15, 13].map((x) => <path key={x} d={`M${X + x} ${midFoot}q3 5 0 6.500q-3-1.5 0-6.500Z`} />)}</g> : null}
      {won ? <g className="hm-flakes" fill="#fff">{SNOW.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 1.6 : 2.4} />)}</g> : null}
    </svg>)
})
