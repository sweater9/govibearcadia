import { memo } from 'react'
import { BUMPERS, H, MAX_MULTIPLIER, W, WALLS } from './rules'

// The painted table. Every guide follows the line in WALLS that the ball really bounces off.
const LANE = W - 26

/** Where a ray from the planet at this angle reaches the edge of the table (or 260, whichever is nearer). */
const edge = (deg: number) => {
  const dx = Math.sin((deg * Math.PI) / 180)
  const dy = -Math.cos((deg * Math.PI) / 180)
  const far = Math.min(260, dx > 0 ? (W - 137) / dx : -137 / dx, dy > 0 ? (H - 300) / dy : -300 / dy)
  return `${(137 + dx * far).toFixed(1)} ${(300 + dy * far).toFixed(1)}`
}

export const Table = memo(function Table() {
  return (
    <>
      <defs>
        <linearGradient id="pb-field" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3b1d78" /><stop offset=".45" stopColor="#23306f" /><stop offset="1" stopColor="#0d1c45" /></linearGradient>
        <linearGradient id="pb-metal" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ff9d3d" /><stop offset="1" stopColor="#c23a5e" /></linearGradient>
        <linearGradient id="pb-lane" x1="0" x2="1"><stop offset="0" stopColor="#0a1230" /><stop offset="1" stopColor="#1a2654" /></linearGradient>
        <radialGradient id="pb-cap" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ffb3c4" /><stop offset=".5" stopColor="#ff4f78" /><stop offset="1" stopColor="#9c1740" /></radialGradient>
        <radialGradient id="pb-cap-lit" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#fff2a8" /><stop offset="1" stopColor="#ffb52e" /></radialGradient>
        <radialGradient id="pb-chrome" cx=".34" cy=".28" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#cfd9e6" /><stop offset="1" stopColor="#4d5b70" /></radialGradient>
        <radialGradient id="pb-glow"><stop offset="0" stopColor="#ff6fa0" stopOpacity=".55" /><stop offset="1" stopColor="#ff6fa0" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#pb-field)" />
      {/* Sunburst and planet, the picture on the playfield. */}
      <g opacity=".16" fill="#ffd23f">{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M137 300L${edge(i * 22.5 - 1.8)}L${edge(i * 22.5 + 1.8)}Z`} />)}</g>
      <circle cx="137" cy="330" r="46" fill="#ff7a4d" opacity=".85" /><path d="M96 312q40 14 82 2M92 332q46 14 90 0M98 352q38 10 78 0" stroke="#ffd23f" strokeWidth="6" fill="none" opacity=".5" strokeLinecap="round" />
      <ellipse cx="137" cy="332" rx="74" ry="13" fill="none" stroke="#7fd8ff" strokeWidth="5" opacity=".75" transform="rotate(-14 137 332)" />
      <text x="137" y="340" textAnchor="middle" fontSize="25" fontWeight="900" fill="#fff" stroke="#3b1d78" strokeWidth="5" paintOrder="stroke" letterSpacing="2">VIBE</text>
      {/* Launch lane. */}
      <rect x={LANE} y="130" width="26" height={H - 160} fill="url(#pb-lane)" /><g className="pb-chase" fill="#5ee7ff">{[400, 350, 300, 250, 200].map((y) => <path key={y} d={`M${LANE + 13} ${y}l8 12h-5v8h-6v-8h-5Z`} />)}</g>
      <rect x={LANE} y={H - 30} width="26" height="30" fill="#2a3350" /><path d={`M${LANE + 6} ${H - 26}h14l-14 5h14l-14 5h14l-14 5h14`} stroke="#cfd9e6" strokeWidth="2" fill="none" /><rect x={LANE + 5} y={H - 31} width="16" height="4" rx="2" fill="#ff4f78" />
      {/* Corners and slopes, filled in behind the walls. */}
      <g fill="url(#pb-metal)"><path d="M0 0H50L0 60Z" /><path d={`M${W} 0H${W - 52}L${W} 70Z`} /><path d={`M0 385L78 432V${H}H0Z`} /><path d={`M${LANE} 385L196 432V${H}H${LANE}Z`} /></g>
      <g fill="#fff" opacity=".85"><path d="M12 12l3 7 7 .5-5 5 2 7-7-4-6 4 2-7-6-5 7-.5Z" /><path d="M285 14l3 7 7 .5-5 5 2 7-7-4-6 4 2-7-6-5 7-.5Z" /></g>
      <g fill="#fff3b0"><path d="M14 420l22 13-4 5-22-13ZM22 440l20 12-4 5-20-12Z" /><path d="M260 420l-22 13 4 5 22-13ZM252 440l-20 12 4 5 20-12Z" /></g>
      <path d={`M78 ${H}V462Q137 446 196 462V${H}Z`} fill="#050914" /><text x="137" y="474" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ff6b8b" letterSpacing="3">DRAIN</text>
      {/* Arrows that point up at the three targets. */}
      <g className="pb-chase" fill="#ffd23f">{[80, 137, 194].map((x) => <path key={x} d={`M${x} 116l8 11h-5v9h-6v-9h-5Z`} />)}</g>
      {BUMPERS.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r + 16} fill="url(#pb-glow)" />)}
      <g>{WALLS.map((w, i) => <line key={i} className="pb-rail" x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} />)}{WALLS.map((w, i) => <line key={i} className="pb-wall" x1={w[0]} y1={w[1]} x2={w[2]} y2={w[3]} />)}</g>
    </>)
})

export const BumperCap = memo(function BumperCap({ x, y, r, lit }: { x: number; y: number; r: number; lit: boolean }) {
  const star = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5; const d = k % 2 ? r * 0.24 : r * 0.5; return `${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}` }).join('L')
  return <g className="pb-cap" pointerEvents="none"><circle cx={x} cy={y} r={r - 3.5} fill={lit ? 'url(#pb-cap-lit)' : 'url(#pb-cap)'} /><path d={`M${star}Z`} fill={lit ? '#ff4f78' : '#fff'} /></g>
})

/** x2 to x5, lighting up as the multiplier climbs. */
export const Multipliers = memo(function Multipliers({ now }: { now: number }) {
  return <g fontSize="9" fontWeight="900" textAnchor="middle">{Array.from({ length: MAX_MULTIPLIER - 1 }, (_, i) => i + 2).map((n) => <g key={n} opacity={now >= n ? 1 : 0.4}><circle cx={77 + (n - 2) * 40} cy="402" r="10" fill={now >= n ? '#ffd23f' : '#1a2654'} stroke="#ffd23f" strokeWidth="1.5" /><text x={77 + (n - 2) * 40} y="405.5" fill={now >= n ? '#1a1204' : '#ffd23f'}>x{n}</text></g>)}</g>
})
