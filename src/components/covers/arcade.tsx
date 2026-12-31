/* eslint-disable react-refresh/only-export-components -- a table of SVG drawings, not a hot-reloaded component module */
import type { ReactNode } from 'react'
import { Shadow, type Paint } from './parts'

type Cover = (u: string, f: Paint) => ReactNode

/** Brick Breaker: a wall with a gap, the ball streaking in off the paddle. */
const brickBreaker: Cover = (u, f) => {
  const cols = ['rose', 'orange', 'yellow', 'green']
  const w = 22
  const h = 9
  return <g>
    <rect width="160" height="90" fill="#1d1020" />
    {Array.from({ length: 4 * 6 }, (_, i) => {
      const r = Math.floor(i / 6)
      const c = i % 6
      if (r === 2 && c === 3) return null
      const x = 12 + c * (w + 2)
      const y = 8 + r * (h + 2)
      return <g key={i}>
        <rect x={x} y={y + 1} width={w} height={h} rx="2" fill="#000" opacity=".35" />
        <rect x={x} y={y} width={w} height={h} rx="2" fill={f(cols[r])} />
        <rect x={x} y={y} width={w} height={h} rx="2" fill={f('gloss')} opacity=".7" />
      </g>
    })}
    {[[76, 36, 1.6], [84, 38, 1.2], [80, 33, 1], [88, 34, 1.3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffd36a" opacity=".85" />)}
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={100 + i * 5.4} cy={72 - i * 5.8} r={5.2 - i * 0.7} fill="#fff" opacity={0.08 + i * 0.07} />)}
    <circle cx="94" cy="76" r="5.6" fill="#fff" opacity=".35" filter={`url(#${u}-glow)`} />
    <circle cx="94" cy="76" r="4.4" fill={f('ivory')} stroke="#000" strokeOpacity=".2" strokeWidth=".5" />
    <Shadow u={u} cx={82} cy={87} rx={26} ry={3} o={0.45} />
    <rect x="58" y="80" width="44" height="7" rx="3.5" fill={f('teal')} />
    <rect x="58" y="80" width="44" height="7" rx="3.5" fill={f('gloss')} opacity=".7" />
    <rect x="58" y="80" width="10" height="7" rx="3.5" fill="#ff5a76" opacity=".9" /><rect x="92" y="80" width="10" height="7" rx="3.5" fill="#ff5a76" opacity=".9" />
  </g>
}

const ALIEN_A = ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...']
const ALIEN_B = ['...####...', '.########.', '##########', '###..##..#', '##########', '..##..##..', '.##.##.##.', '##......##']

function Pixels({ rows, x, y, s, fill }: { rows: string[]; x: number; y: number; s: number; fill: string }) {
  return <g fill={fill}>{rows.flatMap((row, r) => [...row].map((ch, c) => (ch === '#' ? <rect key={`${r}${c}`} x={x + c * s} y={y + r * s} width={s + 0.05} height={s + 0.05} /> : null)))}</g>
}

/** Space Defender: a wave of invaders, one hit, and the cannon firing from behind the shields. */
const spaceDefender: Cover = (u, f) => {
  const cols = ['#ff6b8a', '#ffb04d', '#7be0a6']
  return <g>
    <rect width="160" height="90" fill="#0d1224" />
    <g fill="#fff">{Array.from({ length: 28 }, (_, i) => <circle key={i} cx={(i * 47) % 156 + 2} cy={(i * 29) % 70 + 2} r={i % 5 === 0 ? 1 : 0.6} opacity={0.25 + (i % 4) * 0.12} />)}</g>
    {[0, 1, 2].flatMap((r) => [0, 1, 2, 3, 4].map((c) => {
      const x = 20 + c * 25 + (r === 1 ? 0 : 1)
      const y = 6 + r * 15.5
      if (r === 1 && c === 2) return null
      return <g key={`${r}${c}`}>
        <Pixels rows={r === 1 ? ALIEN_B : ALIEN_A} x={x} y={y} s={r === 1 ? 1.9 : 1.6} fill={cols[r]} />
      </g>
    }))}
    <g transform="translate(80 29)">
      {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -6 V-11" stroke="#ffd36a" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
      <circle r="5" fill="#fff6c8" />
    </g>
    <path d="M80 64 V38" stroke="#7fe3ff" strokeWidth="2" strokeLinecap="round" />
    <path d="M80 64 V38" stroke="#7fe3ff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" filter={`url(#${u}-glow)`} />
    {[24, 62, 98, 136].map((x) => <path key={x} d={`M${x - 11} 68 V60 Q${x - 11} 54 ${x - 5} 54 H${x + 5} Q${x + 11} 54 ${x + 11} 60 V68 H${x + 5} V63 H${x - 5} V68Z`} fill="#3fae6a" opacity={x === 62 ? 0.5 : 0.85} />)}
    <Shadow u={u} cx={80} cy={86} rx={14} ry={2} o={0.5} />
    <path d="M80 66 L92 83 H68Z" fill={f('steel')} />
    <path d="M80 66 L86 83 H74Z" fill="#fff" opacity=".35" />
    <rect x="76" y="76" width="8" height="5" rx="2" fill="#4cc9f0" />
  </g>
}

/** Gravity Flip: the cube standing on the ceiling, its ghost on the floor, the exit glowing ahead. */
const gravityFlip: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#141a38" />
  <rect x="0" y="0" width="160" height="14" fill="#2a3470" />
  <rect x="0" y="14" width="160" height="2.4" fill="#7f95ff" />
  <rect x="0" y="76" width="160" height="14" fill="#2a3470" />
  <rect x="0" y="73.6" width="160" height="2.4" fill="#7f95ff" />
  {Array.from({ length: 9 }, (_, i) => <g key={i} stroke="#4a5cc0" strokeWidth=".8"><path d={`M${i * 20 + 6} 0 V14 M${i * 20 + 6} 76 V90`} /></g>)}
  {[46, 56, 66].map((x) => <path key={x} d={`M${x} 73.6 L${x + 5} 62 L${x + 10} 73.6Z`} fill="#ff6b8a" />)}
  <g opacity=".4" transform="translate(30 0)">
    <rect x="0" y="55" width="18" height="18" rx="4" fill="none" stroke="#9fe8ff" strokeWidth="1.4" strokeDasharray="3 2" />
  </g>
  <path d="M42 54 C56 40 56 38 52 30" fill="none" stroke="#ffc94a" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
  <path d="M52 30 l-5 1 m5 -1 l1 5" stroke="#ffc94a" strokeWidth="2" strokeLinecap="round" />
  <g transform="translate(30 16.4)">
    <Shadow u={u} cx={9} cy={20} rx={9} ry={1.6} o={0.4} />
    <rect width="18" height="18" rx="4" fill={f('teal')} />
    <rect width="18" height="18" rx="4" fill={f('gloss')} opacity=".6" transform="scale(1 -1) translate(0 -18)" />
    <circle cx="5.8" cy="11.5" r="2.2" fill="#10202c" /><circle cx="12.2" cy="11.5" r="2.2" fill="#10202c" />
    <circle cx="6.4" cy="12" r=".8" fill="#fff" /><circle cx="12.8" cy="12" r=".8" fill="#fff" />
  </g>
  <g transform="translate(130 56)">
    <ellipse cx="0" cy="0" rx="9" ry="14" fill="#a56bff" opacity=".55" filter={`url(#${u}-glow)`} />
    <ellipse cx="0" cy="0" rx="8" ry="13" fill="none" stroke="#d9c0ff" strokeWidth="2" />
    <ellipse cx="0" cy="0" rx="4.6" ry="8" fill="#6b3dd0" />
    <ellipse cx="0" cy="0" rx="2" ry="4" fill="#fff" opacity=".8" />
  </g>
</g>

/** Space Defender: a wave of invaders, one hit, and the cannon firing from behind the shields. */
/** Pixel Run: a small hero on a grassy ledge, a coin, a spike and the flag. */
const pixelRun: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#6ec8ff" />
  <rect y="56" width="160" height="34" fill="#7a5236" />
  <rect y="56" width="160" height="6" fill="#4fbf5d" />
  <rect x="62" y="62" width="22" height="28" fill="#6ec8ff" />
  <polygon points="96,56 102,44 108,56 114,44 120,56" fill="#c9d3e0" stroke="#6b7a90" strokeWidth="1" />
  <ellipse cx="80" cy="36" rx="5" ry="6" fill={f('gold')} stroke="#c98e00" strokeWidth="1" />
  <rect x="34" y="40" width="12" height="16" fill="#3f7cff" /><rect x="34" y="34" width="12" height="8" fill="#ffd2a6" /><rect x="33" y="31" width="13" height="4" fill="#e8465f" />
  <rect x="138" y="26" width="2.5" height="30" fill="#f1f6ff" /><polygon points="140.5,26 154,31 140.5,36" fill={f('red')} />
</g>

const towerDefense: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#10261d" />
  <path d="M-4 20 H120 V46 H40 V70 H130 V94" fill="none" stroke="#6b5a3a" strokeWidth="12" strokeLinejoin="round" />
  {[[30, 34], [80, 34], [80, 58], [140, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={['#ffc247', '#7fd8ff', '#ff6b8b', '#ffc247'][i]} stroke="#fff" strokeWidth="1.4" />)}
  {[[60, 20], [100, 20], [40, 46]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={f('red')} stroke="#0b0f1a" strokeWidth="1" />)}
  <path d="M80 34 L100 20" stroke="#fff" strokeWidth="1.2" opacity=".8" />
  <ellipse cx="80" cy="87" rx="40" ry="3" fill="#000" opacity=".3" filter={`url(#${u}-soft)`} />
</g>

/** Shade & Spark: a dark neon grid with a sentinel's vision cone sweeping towards a cyan runner. */
const shadeSpark: Cover = () => <g>
  <rect width="160" height="90" fill="#080e16" />
  <path d="M0 30H160M0 60H160M40 0V90M80 0V90M120 0V90" stroke="#00ffd5" strokeOpacity=".1" />
  <rect x="96" y="10" width="20" height="20" fill="#152233" stroke="#00f5ff" strokeOpacity=".4" /><rect x="20" y="62" width="40" height="18" fill="#152233" stroke="#00f5ff" strokeOpacity=".4" />
  <path d="M128 40L64 24L64 64Z" fill="#ffc43d" opacity=".28" />
  <circle cx="128" cy="44" r="8" fill="#ff5252" /><circle cx="123" cy="44" r="2.5" fill="#fff" />
  <circle cx="40" cy="44" r="7" fill="#00f5ff" /><circle cx="43" cy="44" r="3" fill="#fff" />
  <rect x="76" y="68" width="9" height="9" fill="#ffe066" transform="rotate(45 80 72)" />
</g>

/** Solaris Rush: a sunset coast road with palms and a sports car heading for the horizon. */
const solarisRush: Cover = () => <g>
  <rect width="160" height="90" fill="#2b8fc4" />
  <rect y="46" width="160" height="44" fill="#1b6ca8" />
  <circle cx="118" cy="40" r="14" fill="#ffb066" />
  <rect y="40" width="160" height="8" fill="#ff9a62" opacity=".55" />
  <path d="M-10 90L72 46H88L170 90Z" fill="#3a4250" />
  <path d="M80 90L80 46" stroke="#fff" strokeWidth="2" strokeDasharray="5 6" />
  <path d="M-10 90L72 46" stroke="#d8352f" strokeWidth="3" />
  <path d="M170 90L88 46" stroke="#f1f1f1" strokeWidth="3" />
  <path d="M26 56c0-12 4-18 4-18s2 6 -4 18z" fill="#2e7d4f" /><path d="M24 56L28 36M28 36l-8 4M28 36l8 3M28 36l-5-7M28 36l6-6" stroke="#2e7d4f" strokeWidth="3" strokeLinecap="round" fill="none" />
  <g transform="translate(66 62)"><rect width="28" height="10" rx="3" fill="#e0453a" /><rect x="5" y="-5" width="18" height="7" rx="2" fill="#9ad8ff" /><circle cx="6" cy="11" r="3.5" fill="#10141c" /><circle cx="22" cy="11" r="3.5" fill="#10141c" /></g>
</g>

export const ARCADE_COVERS: Record<string, Cover> = {
  'shade-spark': shadeSpark,
  'solaris-rush': solarisRush,
  'brick-breaker': brickBreaker, 'space-defender': spaceDefender, 'gravity-flip': gravityFlip, 'pixel-run': pixelRun, 'tower-defense': towerDefense }
