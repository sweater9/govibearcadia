/* eslint-disable react-refresh/only-export-components -- a table of SVG drawings, not a hot-reloaded component module */
import type { ReactNode } from 'react'
import { Astronaut, Hatch, Spikes } from '../../games/gravity/Art'
import { Frog, Tree, Vehicle } from '../../games/hopper/Art'
import { Face } from '../../games/memory/Art'
import { COLOURS } from '../../games/memory/colours'
import { Bomb, FlagArt } from '../../games/minesweeper/Art'
import { Critter, Lip, Mound } from '../../games/mole/Art'
import { PlayerCar, TrafficCar } from '../../games/traffic/Cars'
import { MoonArt, SunArt } from '../../games/twofold/Art'
import type { Cover } from './boards'
import { Disc, font, Shadow } from './parts'

// Covers for the games that were redrawn. They use the games' own pieces where those have no gradient ids of their
// own, so a cover cannot drift away from its game.

/** Places a game piece (an <svg> that fills its parent) at a spot on the cover. */
const Put = ({ x, y, w, h = w, mc, children }: { x: number; y: number; w: number; h?: number; mc?: string; children: ReactNode }) =>
  <svg x={x} y={y} width={w} height={h} overflow="visible" style={mc ? { '--mc': mc } as React.CSSProperties : undefined}>{children}</svg>

/** Traffic Dodger: your blue car slipping between a taxi, a van and a pick-up. */
const trafficDodger: Cover = () => <g>
  <rect width="160" height="90" fill="#24673f" /><rect y="22" width="160" height="22" fill="#1f5b3a" /><rect y="66" width="160" height="24" fill="#1f5b3a" />
  <rect x="25" width="110" height="90" fill="#c9b78a" /><rect x="29" width="102" height="90" fill="#343b46" />
  <path d="M54.5 0V90M80 0V90M105.5 0V90" stroke="#f4f7fb" strokeWidth="1.6" strokeDasharray="11 9" opacity=".85" />
  {[[11, 14], [148, 34], [10, 62], [149, 76]].map(([x, y]) => <Put key={y} x={x - 11} y={y - 11} w={22}><Tree kind={y === 34 ? 1 : 0} /></Put>)}
  <Put x={31} y={3} w={22} h={36.7}><TrafficCar kind={1} tint="#ffc62e" /></Put><Put x={82} y={-9} w={22} h={36.7}><TrafficCar kind={2} tint="#ff6b5a" /></Put><Put x={108} y={38} w={22} h={36.7}><TrafficCar kind={3} tint="#a78bfa" /></Put><Put x={31} y={58} w={22} h={36.7}><TrafficCar kind={0} tint="#3ddc97" /></Put>
  <path d="M62 50L52 8H82L73 50Z" fill="#fff3b8" opacity=".22" /><Put x={55} y={46} w={25} h={41.7}><PlayerCar /></Put>
</g>

/** Lane Hopper: the frog about to cross two busy lanes. */
const laneHopper: Cover = () => <g>
  <rect width="160" height="90" fill="#39a35a" /><rect y="17" width="160" height="50" fill="#39404b" /><path d="M0 17H160M0 67H160" stroke="#e9eef5" strokeWidth="1.4" /><path d="M0 42H160" stroke="#fff" strokeWidth="1.6" strokeDasharray="10 8" opacity=".8" />
  <g fill="#ffe08a">{[[30, 78], [104, 84], [144, 74], [66, 6], [126, 9]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.3" />)}</g>
  <Put x={8} y={-5} w={22}><Tree kind={1} /></Put><Put x={96} y={-6} w={22}><Tree kind={0} /></Put><Put x={132} y={69} w={22}><Tree kind={2} /></Put><Put x={4} y={70} w={21}><Tree kind={0} /></Put>
  <Put x={12} y={18} w={48} h={24}><Vehicle long tint="#ff6b5a" dir={1} /></Put><Put x={104} y={18} w={25} h={24}><Vehicle long={false} tint="#6fd3ff" dir={1} /></Put>
  <g transform="translate(52 0) scale(-1 1)"><Put x={0} y={43} w={25} h={24}><Vehicle long={false} tint="#ffc62e" dir={1} /></Put></g><g transform="translate(152 0) scale(-1 1)"><Put x={0} y={43} w={48} h={24}><Vehicle long tint="#a78bfa" dir={1} /></Put></g>
  <path d="M80 60v-9M75.5 55l4.5-5 4.5 5" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
  <Put x={67} y={61} w={27}><Frog /></Put>
</g>

/** Mole Mash: two moles in hard hats, a golden one, and a bomb. */
const moleMash: Cover = () => {
  const hole = (x: number, y: number, w: number, who: ReactNode, mc = '#ff5a76') => <g key={x}><Put x={x} y={y} w={w}><Mound /></Put><Put x={x} y={y} w={w} mc={mc}>{who}</Put><Put x={x} y={y} w={w}><Lip /></Put></g>
  return <g>
    <rect width="160" height="90" fill="#3fa457" /><g fill="#48b362">{[0, 2, 4, 6].map((i) => <rect key={i} x={i * 23} width="23" height="90" />)}</g>
    <g fill="#fff">{[[12, 10], [150, 14], [82, 6], [104, 84], [6, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.3" />)}</g>
    {hole(6, -2, 42, <Critter kind="mole" />, '#4da3ff')}{hole(112, -2, 42, <Critter kind="bomb" />)}{hole(47, 16, 68, <Critter kind="gold" />, '#ff5a76')}
  </g>
}

/** Stack Tower: storeys of many colours over a dusk city, with a cut piece falling. */
const stackTower: Cover = (u) => {
  const floors = [[42, 76, 200], [44, 72, 226], [44, 68, 252], [47, 65, 278], [47, 60, 304], [50, 57, 330]]
  const storey = (x: number, y: number, w: number, hue: number) => <g>
    <rect x={x} y={y} width={w} height="11.4" rx="1.8" fill={`hsl(${hue} 72% 55%)`} /><rect x={x} y={y} width={w} height="2.2" rx="1" fill={`hsl(${hue} 85% 75%)`} />
    {Array.from({ length: Math.floor((w - 5) / 7) }, (_, i) => <rect key={i} x={x + 3.5 + i * 7} y={y + 4.2} width="4.4" height="4" fill="#fff4c4" />)}
  </g>
  return <g>
    <rect width="160" height="90" fill="#f0a58c" /><rect width="160" height="58" fill="#8d7fce" /><rect width="160" height="30" fill="#4a63b8" /><rect y="50" width="160" height="16" fill="#c995ac" opacity=".7" />
    <g fill="#fff" opacity=".45"><ellipse cx="24" cy="22" rx="14" ry="3" /><ellipse cx="136" cy="36" rx="13" ry="3" /></g>
    <path d="M0 90V62H13V54H26V68H38V90ZM124 90V60H134V48H146V64H160V90Z" fill="#1b2550" /><g fill="#ffd97a">{[[4, 67], [17, 60], [20, 70], [30, 74], [128, 66], [138, 54], [141, 62], [151, 72]].map(([x, y]) => <rect key={x} x={x} y={y} width="2.2" height="2.8" />)}</g>
    <Shadow u={u} cx={80} cy={89} rx={44} ry={3} />{floors.map(([x, w, hue], i) => <g key={hue}>{storey(x, 78 - i * 11.8, w, hue)}</g>)}
    {storey(62, 3, 57, 356)}<rect x="62" y="3" width="57" height="11.4" rx="1.8" fill="none" stroke="#fff" strokeWidth="1.2" />
    <g transform="rotate(38 122 40)">{storey(117, 35, 11, 330)}</g>
  </g>
}

const ROCKS = [[30, 24, 17, 0], [128, 62, 21, 1], [136, 17, 9, 0], [18, 72, 9, 1]]
/** Rock Blaster: the rocket under thrust, shooting cratered rocks among the stars. */
const rockBlaster: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#070a1f" /><circle cx="40" cy="70" r="40" fill="#6b3dd0" opacity=".22" filter={`url(#${u}-glow)`} /><circle cx="120" cy="20" r="34" fill="#1a96ae" opacity=".2" filter={`url(#${u}-glow)`} />
  <g fill="#fff">{Array.from({ length: 42 }, (_, i) => <circle key={i} cx={(i * 47) % 160} cy={(i * 29 + (i % 5) * 7) % 90} r={0.35 + (i % 4) * 0.2} opacity={0.4 + (i % 3) * 0.25} />)}</g>
  {ROCKS.map(([x, y, r, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${r / 10})`}><path d="M-9-3L-5-9 2-10 8-7 10 0 7 7 1 10-6 8-10 3Z" fill={k ? '#727d91' : '#8f7a69'} stroke="#1a1512" strokeWidth=".7" strokeLinejoin="round" /><path d="M-9-3L-5-9 2-10 8-7 3-3-4-1Z" fill="#fff" opacity=".25" /><g fill="#0005"><circle cx="-3" cy="2" r="2.6" /><circle cx="4" cy="4" r="1.7" /><circle cx="3" cy="-4" r="1.5" /></g></g>)}
  {[0, 1, 2].map((i) => <g key={i}><path d={`M${93 + i * 11} ${36 - i * 5.3}l6-2.9`} stroke="#ffb52e" strokeWidth="2.6" strokeLinecap="round" /><circle cx={99 + i * 11} cy={33.1 - i * 5.3} r="1.5" fill="#fff6c9" /></g>)}
  <g transform="translate(76 47) rotate(64) scale(4.6)"><path d="M-1.1 1.700Q0 8.5 0 5.500Q0 8.5 1.1 1.700Z" fill="#ff7a2f" /><path d="M-.7 1.700L0 4.6 .7 1.700Z" fill="#ffe066" /><path d="M-.9 .1L-2.6 2-2.5 2.7-.8 1.900ZM.9 .1L2.6 2 2.5 2.7 .8 1.900Z" fill="#e0454f" /><path d="M0-3.400Q1.3-1.6 1.2 .7L.9 2H-.9L-1.2 .7Q-1.3-1.6 0-3.400Z" fill={f('steel')} /><path d="M0-2.200Q.7-1.2 .55-.2H-.55Q-.7-1.2 0-2.200Z" fill="#37c8ff" /></g>
</g>

/** Pinball: a painted table with a lit bumper, lane arrows and both flippers. */
const pinball: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#2b2a78" /><g fill="#ffd23f" opacity=".15">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M80 60L74-50h12Z" transform={`rotate(${i * 30} 80 60)`} />)}</g>
  <g fill={f('orange')} stroke="#e9f3ff" strokeWidth="1.8" strokeLinejoin="round"><path d="M-3-3H34L-3 28ZM163-3H126L163 28ZM-3 56L48 78V93H-3ZM163 56L112 78V93H163Z" /></g>
  <g fill="#ffd23f">{[[56, 4], [80, 2], [104, 4]].map(([x, y]) => <path key={x} d={`M${x} ${y}l5 6h-3v6h-4v-6h-3Z`} />)}</g>
  {([[50, 32, 0], [110, 32, 0], [80, 46, 1]] as const).map(([x, y, lit]) => <g key={x}><circle cx={x} cy={y} r="17" fill={lit ? '#ffd23f' : '#ff5a86'} opacity={lit ? 0.6 : 0.28} filter={`url(#${u}-glow)`} /><circle cx={x} cy={y} r="13" fill={lit ? '#fff2a8' : '#fff'} stroke={lit ? '#ffd23f' : '#ff4f78'} strokeWidth="2.6" /><circle cx={x} cy={y} r="9.5" fill={lit ? '#ffd23f' : '#e8386a'} /><path d="M0-6L1.7-2 6-1.9 2.7 .9 3.7 5 0 2.7-3.7 5-2.7 .9-6-1.9-1.7-2Z" transform={`translate(${x} ${y})`} fill={lit ? '#ff4f78' : '#fff'} /></g>)}
  <g strokeLinecap="round"><path d="M50 78L72 84" stroke="#d61f4c" strokeWidth="7.5" /><path d="M110 78L90 69" stroke="#d61f4c" strokeWidth="7.5" /><path d="M50 77L71 82.500M110 77L91 68" stroke="#ff9db4" strokeWidth="2.2" /></g>
  <g fill="#fff">{[0, 1, 2].map((i) => <circle key={i} cx={104 - i * 2} cy={62 - i * 5} r={1.5 + i * 0.7} opacity={0.2 + i * 0.12} />)}</g><Disc u={u} f={f} cx={98} cy={44} r={5} m="steel" ring={false} />
</g>

const NEON = { 2: '#6fe0ff', 4: '#3d8bff', 8: '#8570ff', 16: '#c35cff', 32: '#ff4fd0', 64: '#ff4668', 128: '#ff7a33', 256: '#ffb020', 512: '#c9f02c', 1024: '#35ea86' } as const
/** Neon Merge: glowing tubes, one colour per number, with two tiles about to join. */
const neonMerge: Cover = (u) => {
  const rows = [[2, 4, 8, 16, 32], [0, 1024, 512, 64, 0], [128, 256, 0, 256, 2]] as const
  return <g>
    <rect width="160" height="90" fill="#0d0f24" /><rect x="10" y="2.5" width="140" height="85" rx="7" fill="#11142c" stroke="#4b3fa0" strokeWidth="1.4" />
    {rows.flatMap((row, r) => row.map((v, c) => {
      const x = 14.5 + c * 26.6
      const y = 6.5 + r * 26.2
      if (!v) return <rect key={`${r}${c}`} x={x} y={y} width="24.6" height="24.6" rx="4.5" fill="#ffffff0c" stroke="#8f86ff" strokeOpacity=".25" strokeWidth=".6" />
      const n = NEON[v]
      return <g key={`${r}${c}`}><rect x={x} y={y} width="24.6" height="24.6" rx="4.5" fill={n} opacity={v > 100 ? 0.65 : 0.35} filter={`url(#${u}-glow)`} /><rect x={x} y={y} width="24.6" height="24.6" rx="4.5" fill="#10132b" /><rect x={x + 0.7} y={y + 0.7} width="23.2" height="23.2" rx="4" fill={n} fillOpacity=".34" stroke={n} strokeWidth="1.5" /><text x={x + 12.3} y={y + 12.3 + (v > 999 ? 3 : 4)} textAnchor="middle" fontSize={v > 999 ? 8.5 : v > 99 ? 10.5 : 12.5} {...font} fill="#fff">{v}</text></g>
    }))}
    <path d="M71 71.500h5m-2-2.500l2.5 2.5-2.5 2.500M89 71.500h-5m2-2.500l-2.5 2.5 2.5 2.5" stroke="#ffd36a" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
}

/** Memory Grid: patterned violet backs, and a matched pair of stars among the faces. */
const memoryGrid: Cover = (u) => {
  const cards = ['', '✦', '', '☾', '', '◆', '', '✦', '', '●']
  return <g>
    <rect width="160" height="90" fill="#141a3c" />
    {cards.map((s, i) => {
      const x = 8 + (i % 5) * 29.4
      const y = 8 + Math.floor(i / 5) * 38.5
      return <g key={i}>
        {s === '✦' ? <rect x={x - 1} y={y - 1} width="28" height="37" rx="5" fill="#ffc93c" opacity=".8" filter={`url(#${u}-glow)`} /> : null}
        <rect x={x} y={y + 1.8} width="26" height="35" rx="4" fill="#0008" /><rect x={x} y={y} width="26" height="35" rx="4" fill={s ? '#fff' : '#4634a8'} stroke={s ? COLOURS[s] : '#8f7cf0'} strokeWidth={s ? 1.8 : 0.8} />
        {s ? <Put x={x + 4.5} y={y + 9} w={17}><Face symbol={s} /></Put> : <g fill="none" stroke="#b7a6ff" strokeWidth=".8" opacity=".9"><rect x={x + 2.5} y={y + 2.5} width="21" height="30" rx="2.5" opacity=".6" /><path d={`M${x + 13} ${y + 5}L${x + 22} ${y + 17.5} ${x + 13} ${y + 30} ${x + 4} ${y + 17.5}Z`} opacity=".6" /><circle cx={x + 13} cy={y + 17.5} r="5" stroke="#ffd66b" /><path d={`M${x + 13} ${y + 14}l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z`} fill="#ffd66b" stroke="none" /></g>}
      </g>
    })}
  </g>
}

/** Rhythm Master: notes falling down four coloured lanes to their targets, with the stage behind. */
const rhythmMaster: Cover = (u) => {
  const lanes = ['#4fd4ff', '#ff6fae', '#7dff8a', '#ffcf4a']
  return <g>
    <rect width="160" height="90" fill="#2a1050" /><ellipse cx="80" cy="32" rx="34" ry="28" fill="#ff7a9a" opacity=".5" /><ellipse cx="80" cy="22" rx="28" ry="18" fill="#ffd66b" opacity=".35" />
    {Array.from({ length: 26 }, (_, i) => { const h = 12 + ((i * 37) % 34); return <rect key={i} x={i * 6.2 + 0.5} y={90 - h} width="4.8" height={h} rx="1" fill={i % 2 ? '#8a4dff' : '#ff5fd2'} opacity=".55" /> })}
    {lanes.map((c, i) => <g key={c}><rect x={32 + i * 24.5} width="23" height="90" fill="#0a0a24" opacity=".66" /><rect x={32 + i * 24.5} y="54" width="23" height="36" fill={c} opacity=".2" /></g>)}
    <path d="M32 74H128.5" stroke="#fff" strokeWidth="1.4" opacity=".8" />
    {lanes.map((c, i) => <g key={c}><circle cx={43.5 + i * 24.5} cy="74" r="8.5" fill="#0a0a24" stroke={c} strokeWidth="2.6" /><circle cx={43.5 + i * 24.5} cy="74" r="3.6" fill={c} opacity=".6" /></g>)}
    {([[0, 24], [0, 50], [1, 8], [1, 74], [2, 36], [3, 18], [3, 56]] as const).map(([l, y]) => <g key={`${l}${y}`}>{y === 74 ? <><circle cx={43.5 + l * 24.5} cy={y} r="13" fill={lanes[l]} opacity=".9" filter={`url(#${u}-glow)`} /><circle cx={43.5 + l * 24.5} cy={y} r="13" fill="none" stroke="#fff" strokeWidth="1.6" /></> : null}<rect x={34 + l * 24.5} y={y - 4} width="19" height="8" rx="4" fill={lanes[l]} stroke="#fff" strokeWidth="1.2" /><rect x={37 + l * 24.5} y={y - 2.6} width="13" height="2" rx="1" fill="#fff" opacity=".7" /></g>)}
  </g>
}

/** Pulse Tap: a bullseye signal on the radar, caught by the sweep. */
const pulseTap: Cover = (u) => <g>
  <rect width="160" height="90" fill="#0a2c3f" /><circle cx="80" cy="45" r="60" fill="#0f5560" opacity=".8" />
  <path d="M80 45L170 5V-20H98Z" fill="#5effe0" opacity=".22" /><path d="M80 45L98-20" stroke="#5effe0" strokeWidth="1.2" opacity=".7" />
  <g fill="none" stroke="#4fe3d0" strokeWidth=".9" opacity=".45">{[14, 30, 46, 62, 78].map((r) => <circle key={r} cx="80" cy="45" r={r} />)}<path d="M80 0V90M0 45H160" /></g>
  <g fill="#7dffe6" opacity=".6">{[[24, 20], [40, 72], [66, 14], [138, 70], [148, 38], [92, 80]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.5" />)}</g>
  <circle cx="112" cy="28" r="22" fill="#ff476f" opacity=".6" filter={`url(#${u}-glow)`} /><circle cx="112" cy="28" r="24" fill="none" stroke="#ff476f" strokeWidth="1.5" opacity=".55" />
  <circle cx="112" cy="28" r="16.5" fill="#ff476f" stroke="#fff" strokeWidth="2.2" /><circle cx="112" cy="28" r="9.5" fill="#ff476f" stroke="#fff" strokeWidth="2.6" /><circle cx="112" cy="28" r="3.4" fill="#fff" />
  <g><circle cx="48" cy="60" r="10" fill="#ffa02e" opacity=".28" stroke="#ffa02e" strokeWidth="1.2" /><text x="48" y="63.5" textAnchor="middle" fontSize="9" {...font} fill="#fff">+100</text></g>
</g>

/** Neon Pong: the pink and cyan halves of the lit court, seen side on, ball mid-rally. */
const neonPong: Cover = (u, f) => <g>
  <rect width="80" height="90" fill="#0f4a5c" /><rect x="80" width="80" height="90" fill="#5c1a55" />
  <g stroke="#fff" strokeWidth=".5" opacity=".12">{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${(i + 1) * 10} 0V90`} />)}{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${(i + 1) * 10}H160`} />)}</g>
  <path d="M80 0V90" stroke="#fff" strokeWidth="1.8" strokeDasharray="6 5" opacity=".6" /><circle cx="80" cy="45" r="20" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".35" />
  <g textAnchor="middle" fontSize="50" {...font}><text x="42" y="63" fill="#5ef0e0" opacity=".28">5</text><text x="118" y="63" fill="#ff7ab4" opacity=".3">3</text></g>
  <rect width="3" height="90" fill="#2fe0d0" /><rect x="157" width="3" height="90" fill="#ff4f9a" />
  {([[12, 20, '#2fe0d0', 'teal'], [141, 42, '#ff4f9a', 'rose']] as const).map(([x, y, c, m]) => <g key={m}><rect x={x} y={y} width="7.5" height="32" rx="3.7" fill={c} filter={`url(#${u}-glow)`} /><rect x={x} y={y} width="7.5" height="32" rx="3.7" fill={f(m)} /><rect x={x + 1.2} y={y + 2} width="2.2" height="28" rx="1" fill="#fff" opacity=".6" /></g>)}
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={58 + i * 8} cy={24 + i * 4.6} r={1.5 + i * 0.6} fill="#ffd166" opacity={0.15 + i * 0.09} />)}
  <circle cx="108" cy="52" r="8" fill="#ffd166" opacity=".8" filter={`url(#${u}-glow)`} /><circle cx="108" cy="52" r="5.6" fill="#ffe88a" /><circle cx="106.5" cy="50.3" r="2.4" fill="#fff" />
</g>

/** Neon Snake: the green snake sliding toward an apple on its checkered board. */
const neonSnake: Cover = (u) => {
  const pts = [[15, 75], [30, 75], [45, 75], [45, 60], [45, 45], [45, 30], [60, 30], [75, 30], [75, 45], [75, 60], [90, 60], [105, 60], [105, 45]]
  return <g>
    <rect width="160" height="90" fill="#113c35" /><g fill="#164a3f">{Array.from({ length: 66 }, (_, i) => { const c = i % 11; const r = Math.floor(i / 11); return (c + r) % 2 ? <rect key={i} x={c * 15 - 7.5} y={r * 15 + 7.5} width="15" height="15" /> : null })}</g>
    <polyline points={pts.map((p) => p.join(' ')).join(' ')} fill="none" stroke="#063024" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity=".8" />
    {pts.slice(1).map(([x, y], i) => <path key={i} d={`M${pts[i][0]} ${pts[i][1]}L${x} ${y}`} stroke={`hsl(${175 - i * 7} 82% ${50 + i}%)`} strokeWidth={7.5 + i * 0.36} strokeLinecap="round" />)}
    {pts.slice(1, -1).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#fff" opacity=".45" />)}
    <g transform="translate(105 43) scale(17)"><path d="M0-.4V-.7M0-.68L-.1-.82M0-.68L.1-.82" stroke="#ff4f7a" strokeWidth=".07" fill="none" strokeLinecap="round" /><path d="M-.46 .2C-.5-.3-.28-.52 0-.52S.5-.3 .46 .2C.44 .44 .25 .48 0 .48S-.44 .44-.46 .2Z" fill="#c4f53a" stroke="#063024" strokeWidth=".06" /><circle cx="-.23" cy="-.14" r=".17" fill="#fff" /><circle cx=".23" cy="-.14" r=".17" fill="#fff" /><circle cx="-.22" cy="-.19" r=".09" fill="#10151f" /><circle cx=".22" cy="-.19" r=".09" fill="#10151f" /></g>
    <circle cx="105" cy="15" r="10" fill="#ff5f7e" opacity=".5" filter={`url(#${u}-glow)`} /><g transform="translate(105 15) scale(17)"><path d="M0-.2C-.18-.36-.42-.24-.4 .05-.38 .3-.18 .42 0 .34 .18 .42 .38 .3 .4 .05 .42-.24 .18-.36 0-.2Z" fill="#ff3f5f" stroke="#8f0f2c" strokeWidth=".05" /><path d="M.02-.22Q.02-.36 .08-.44" stroke="#7a4a24" strokeWidth=".08" fill="none" /><path d="M.06-.32Q.22-.5 .36-.4 .26-.24 .06-.32Z" fill="#7dff8a" /><ellipse cx="-.18" cy="-.05" rx=".08" ry=".12" fill="#ffd0d8" /></g>
  </g>
}

const INK = ['', '#1757c4', '#1c6b28', '#b81d30']
/** Minesweeper: a lawn half dug up, with numbers in the earth, two flags and a mine. */
const minesweeper: Cover = (_u, f) => {
  // Digits are dug squares, g is grass, f a flag and m the mine that was hit.
  const rows = ['0011gggg', '012fgggg', '01f3gggg', '0112mggg']
  const s = 18
  return <g>
    <rect width="160" height="90" fill={f('woodD')} />
    {rows.flatMap((row, r) => [...row].map((k, c) => {
      const x = 8 + c * s
      const y = 9 + r * s
      const odd = (r + c) % 2
      const grass = k === 'g' || k === 'f'
      return <g key={`${r}${c}`}>
        <rect x={x + 0.5} y={y + 0.5} width={s - 1} height={s - 1} rx="2.2" fill={k === 'm' ? '#ff6a2a' : grass ? (odd ? '#55b03c' : '#66c34a') : odd ? '#e2c591' : '#ecd3a4'} />
        {grass ? <><rect x={x + 0.5} y={y + 0.5} width={s - 1} height="2" rx="1" fill="#b9f08a" /><rect x={x + 0.5} y={y + s - 2.5} width={s - 1} height="2" rx="1" fill="#35802a" /></> : null}
        {k === 'f' ? <Put x={x + 2} y={y + 1.5} w={14}><FlagArt /></Put> : null}{k === 'm' ? <Put x={x + 2} y={y + 2} w={14}><Bomb /></Put> : null}
        {/[123]/.test(k) ? <text x={x + s / 2} y={y + 13.6} textAnchor="middle" fontSize="13" {...font} fill={INK[Number(k)]}>{k}</text> : null}
        {k === 'g' && (r * 3 + c) % 5 === 0 ? <g transform={`translate(${x + 10} ${y + 10})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-1.9" rx="1.2" ry="1.6" fill="#fff" transform={`rotate(${a})`} />)}<circle r="1.2" fill="#ffd23f" /></g> : null}
      </g>
    }))}
  </g>
}

/** Tic-Tac-Toe: a chalkboard in a wooden frame, won on the diagonal. */
const ticTacToe: Cover = (_u, f) => {
  const at = (i: number) => [80 + ((i % 3) - 1) * 25, 45 + (Math.floor(i / 3) - 1) * 25]
  const x = (i: number) => { const [cx, cy] = at(i); return <path key={i} d={`M${cx - 6.5} ${cy - 6.5}Q${cx - 1} ${cy - 1} ${cx + 6.5} ${cy + 7}M${cx + 6.5} ${cy - 7}Q${cx + 1} ${cy} ${cx - 7} ${cy + 6.5}`} stroke="#8fe3ff" /> }
  const o = (i: number) => { const [cx, cy] = at(i); return <path key={i} d={`M${cx + 1} ${cy - 7}C${cx - 6} ${cy - 8} ${cx - 8} ${cy - 2} ${cx - 7} ${cy + 1}S${cx - 1} ${cy + 8} ${cx + 3} ${cy + 6.5} ${cx + 8} ${cy} ${cx + 6} ${cy - 3} ${cx + 1} ${cy - 7} ${cx - 1} ${cy - 6}`} stroke="#ffa9c6" /> }
  return <g>
    <rect width="160" height="90" fill={f('woodD')} /><rect x="1.5" y="1.5" width="157" height="87" rx="4" fill={f('wood')} /><rect x="6" y="6" width="148" height="78" rx="2" fill="#23574a" />
    <g fill="#fff" opacity=".06"><ellipse cx="38" cy="28" rx="26" ry="12" /><ellipse cx="126" cy="62" rx="24" ry="14" /></g>
    <g fill="none" strokeLinecap="round"><path d="M67.5 9Q68.5 45 67 81M92.5 9Q91.5 45 93 81M43 32.500Q80 33.5 117 32M43 57.500Q80 56.5 117 58" stroke="#f4f7f0" strokeWidth="1.8" opacity=".85" /><g strokeWidth="3.4">{[0, 4, 8, 2].map(x)}{[1, 5, 6].map(o)}</g><path d="M46 11Q80 43 114 79" stroke="#fff3a8" strokeWidth="2.6" /></g>
    <g fill="#f4f7f0" opacity=".75" fontSize="8" {...font} textAnchor="middle"><text x="25" y="40">You</text><text x="25" y="53" fontSize="13">1</text><text x="136" y="40">CPU</text><text x="136" y="53" fontSize="13">0</text></g>
    <g transform="rotate(-12 134 78)"><rect x="126" y="76" width="16" height="4.2" rx="2" fill="#fff" /></g>
  </g>
}

/** Dots and Boxes: blue and orange crayon on squared paper, three boxes shaded in. */
const dotsAndBoxes: Cover = (u) => {
  const p = (c: number, r: number) => `${32 + c * 24} ${10 + r * 23.3}`
  const line = (c: number, r: number, c2: number, r2: number) => `M${p(c, r)}L${p(c2, r2)}`
  const blue = [line(0, 0, 1, 0), line(1, 0, 1, 1), line(0, 1, 1, 1), line(1, 1, 1, 2), line(0, 2, 1, 2), line(3, 2, 3, 3), line(2, 0, 3, 0)]
  const orange = [line(0, 0, 0, 1), line(0, 1, 0, 2), line(3, 1, 4, 1), line(3, 1, 3, 2), line(3, 2, 4, 2), line(4, 1, 4, 2), line(1, 3, 2, 3)]
  const box = (c: number, r: number, tint: string, ink: string) => { const x = 32 + c * 24; const y = 10 + r * 23.3; return <g key={`${c}${r}`}><rect x={x} y={y} width="24" height="23.3" fill={tint} /><path d={`M${x + 2} ${y + 9}L${x + 9} ${y + 2}M${x + 2} ${y + 16}L${x + 16} ${y + 2}M${x + 3} ${y + 21.5}L${x + 22} ${y + 3}M${x + 9} ${y + 21.5}L${x + 22} ${y + 9}M${x + 16} ${y + 21.5}L${x + 22} ${y + 16}`} stroke={ink} strokeWidth="2" strokeLinecap="round" /></g> }
  return <g>
    <rect width="160" height="90" fill="#b98a5a" /><Shadow u={u} cx={80} cy={84} rx={64} ry={8} o={0.5} /><rect x="14" y="-6" width="132" height="102" rx="2" fill="#fffdf4" />
    <path d={Array.from({ length: 17 }, (_, i) => `M${18 + i * 7.8} 0V90`).join('') + Array.from({ length: 12 }, (_, i) => `M14 ${2 + i * 7.8}H146`).join('')} stroke="#a9cbe8" strokeWidth=".5" opacity=".7" />
    {box(0, 0, '#ffe0c7', '#ffae76')}{box(0, 1, '#cfe7fb', '#7fbdf0')}{box(3, 1, '#ffe0c7', '#ffae76')}
    <g fill="none" strokeWidth="4" strokeLinecap="round"><path d={blue.join('')} stroke="#1277cf" /><path d={orange.join('')} stroke="#e8590c" /></g>
    {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={32 + (i % 5) * 24} cy={10 + Math.floor(i / 5) * 23.3} r="2.7" fill="#26304a" />)}
    <g transform="translate(120 62) rotate(38)"><rect x="0" y="-4" width="40" height="8" rx="1.5" fill="#1277cf" /><rect x="6" y="-4" width="26" height="8" fill="#6db4f2" /><path d="M0-3L-8 0 0 3Z" fill="#1277cf" /></g>
  </g>
}

/** Nonogram: glazed tiles making a heart in a wooden tray, with the clue numbers beside it. */
const nonogram: Cover = (_u, f) => {
  const rows = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000']
  const s = 12
  const left = 52
  const top = 15.5
  return <g>
    <rect width="160" height="90" fill={f('woodD')} /><rect x="3" y="2" width="154" height="86" rx="4" fill={f('wood')} />
    <rect x={left - 2} y={top - 2} width={7 * s + 4} height={6 * s + 2.6} rx="1.5" fill="#6d4219" />
    {rows.flatMap((row, r) => [...row].map((v, c) => {
      const x = left + c * s
      const y = top + r * (s - 0.2)
      const hue = Math.round(185 + ((r + c) / 11) * 190)
      return <g key={`${r}${c}`}><rect x={x + 0.3} y={y + 0.3} width={s - 0.6} height={s - 0.8} fill="#f7edd8" />{v === '1'
        ? <><rect x={x + 0.9} y={y + 0.8} width={s - 1.8} height={s - 1.8} rx="2" fill={`hsl(${hue} 78% 48%)`} /><path d={`M${x + 2} ${y + 7}V${y + 3}Q${x + 2} ${y + 2} ${x + 3} ${y + 2}H${x + 7}Z`} fill="#fff" opacity=".5" /></>
        : (r * 5 + c) % 3 === 0 ? <path d={`M${x + 4} ${y + 4}l4 4m0-4l-4 4`} stroke="#8d6f49" strokeWidth="1.3" strokeLinecap="round" /> : null}</g>
    }))}
    <g {...font} fontSize="8.5" fill="#2b1503">{['2 2', '7', '7', '5', '3', '1'].map((t, r) => <text key={r} x={left - 5} y={top + r * 11.8 + 8.8} textAnchor="end">{t}</text>)}{[2, 4, 5, 5, 5, 4, 2].map((n, c) => <text key={c} x={left + c * s + 6} y="11.5" textAnchor="middle">{n}</text>)}</g>
  </g>
}

/** VibeLine: the rainbow ribbon running through its numbered beads. */
const vibeline: Cover = (u) => {
  const path = [[0, 2], [0, 1], [0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [3, 2], [3, 1], [2, 1], [2, 0], [3, 0], [4, 0]]
  const beads = [[0, 2, 1], [1, 0, 2], [2, 2, 3], [2, 0, 4], [4, 2, 5]]
  const at = ([c, r]: number[]) => [26 + c * 27, 17.5 + r * 27.5]
  const on = new Map(path.map(([c, r], i) => [`${c}${r}`, i]))
  const hue = (i: number) => (165 + i * 16) % 360
  return <g>
    <rect width="160" height="90" fill="#33248a" /><circle cx="50" cy="0" r="70" fill="#6a4de0" opacity=".45" />
    {Array.from({ length: 15 }, (_, i) => { const c = i % 5; const r = Math.floor(i / 5); const [x, y] = at([c, r]); const k = on.get(`${c}${r}`); return <g key={i}><rect x={x - 12.3} y={y - 10.8} width="24.6" height="24.6" rx="5.5" fill="#1a114a" /><rect x={x - 12.3} y={y - 12.3} width="24.6" height="24.6" rx="5.5" fill={k === undefined ? '#5543b2' : `hsl(${hue(k)} 50% 40%)`} /><rect x={x - 10} y={y - 11.3} width="20" height="1.6" rx=".8" fill="#fff" opacity=".22" /></g> })}
    <polyline points={path.map((p) => at(p).join(' ')).join(' ')} fill="none" stroke="#180f45" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity=".75" />
    {path.slice(1).map((p, i) => { const [x1, y1] = at(path[i]); const [x2, y2] = at(p); return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={`hsl(${hue(i)} 95% 64%)`} strokeWidth="8.4" strokeLinecap="round" /> })}
    <polyline points={path.map((p) => at(p).join(' ')).join(' ')} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
    <circle cx={at([4, 0])[0]} cy={at([4, 0])[1]} r="9" fill="#ff9a3d" opacity=".8" filter={`url(#${u}-glow)`} /><circle cx={at([4, 0])[0]} cy={at([4, 0])[1]} r="5" fill="#fff" />
    {beads.map(([c, r, n]) => { const [x, y] = at([c, r]); return <g key={n}><circle cx={x} cy={y + 1} r="8.4" fill="#0006" /><circle cx={x} cy={y} r="8.2" fill="#ffc94f" stroke="#fff" strokeWidth="1" /><circle cx={x - 1.5} cy={y - 2} r="4.6" fill="#fff" opacity=".55" /><text x={x} y={y + 3.7} textAnchor="middle" fontSize="10.5" {...font} fill="#3a1d00">{n}</text></g> })}
  </g>
}

/** Gravity Flip: an astronaut on the ceiling of a space station, over a bed of spikes. */
const gravityFlip: Cover = (u) => {
  const s = 18
  const at = (x: number, y: number, art: ReactNode, size = s) => <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}><svg width={size} height={size} viewBox="0 0 32 32">{art}</svg></g>
  return <g>
    <rect width="160" height="90" fill="#131442" /><ellipse cx="50" cy="52" rx="62" ry="34" fill="#5a2f8f" opacity=".5" />
    <circle cx="112" cy="36" r="12" fill="#3c57b8" /><circle cx="109" cy="33" r="8" fill="#6f92ee" /><circle cx="106.5" cy="30.5" r="3.5" fill="#b4ccff" />
    {[[30, 30], [52, 44], [78, 28], [92, 54], [134, 24], [140, 56], [24, 56], [66, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r=".9" fill="#fff" />)}
    {[0, 1].map((r) => Array.from({ length: 9 }, (_, i) => <g key={`${r}${i}`} transform={`translate(${i * s - 1} ${r ? 74 : -2})`}><rect width={s} height={s} fill="#93a3c3" stroke="#4d5d80" strokeWidth=".8" /><rect x="1" y="1" width={s - 2} height="1.4" fill="#fff" opacity=".45" />{[3, 15].map((x) => <g key={x} fill="#44557a"><circle cx={x} cy="3.6" r="1" /><circle cx={x} cy="14.6" r="1" /></g>)}</g>))}
    {[56, 74, 92].map((x) => at(x, 56, <Spikes floor />))}
    <circle cx="140" cy="62" r="11" fill="#3fe09a" opacity=".5" filter={`url(#${u}-glow)`} />{at(130, 53, <Hatch />, 20)}
    <path d="M30 62Q34 30 60 26" stroke="#9fe8ff" strokeWidth="1.8" strokeDasharray="3 3" fill="none" strokeLinecap="round" />
    <g opacity=".35">{at(12, 46, <Astronaut dead={false} />, 28)}</g>
    <g transform="translate(0 60) scale(1 -1)">{at(66, 14, <Astronaut dead={false} />, 30)}</g>
  </g>
}

/** Twofold: day tiles and night tiles. */
const twofold: Cover = () => {
  const rows = ['SMSSM.', 'M.MS.S', 'SSM.MM']
  const s = 25
  return <g>
    <rect width="160" height="90" fill="#e0679a" /><path d="M0 0H90L40 90H0Z" fill="#ffb35c" opacity=".75" /><path d="M120 0H160V90H70Z" fill="#3d3a9c" opacity=".8" />
    {rows.flatMap((row, r) => [...row].map((ch, c) => <g key={`${r}${c}`} transform={`translate(${5 + c * s} ${7.5 + r * s})`}>
      <rect x="1" y="2.2" width="23" height="23" rx="5" fill={ch === 'S' ? '#1876b8' : '#0a0e33'} /><rect x="1" y="1" width="23" height="23" rx="5" fill={ch === 'S' ? '#63c6ff' : ch === 'M' ? '#25307a' : '#3a3670'} />
      {ch === '.' ? null : <svg x="2.5" y="2.5" width="20" height="20" viewBox="0 0 48 48">{ch === 'S' ? <SunArt /> : <MoonArt />}</svg>}
    </g>))}
  </g>
}

/** Carve: a slab of chocolate cut into iced pieces. */
const carve: Cover = () => {
  const s = 18.500
  const at = (c: number, r: number) => [6.5 + c * s, 8 + r * s]
  const pieces: [number, number, number, number, string, string, number][] = [[0, 0, 2, 2, '#f8a9c0', '#b04a6c', 4], [2, 0, 3, 1, '#d8f58a', '#7f9a35', 3], [5, 0, 1, 2, '#8ff0dc', '#2f9a86', 2], [2, 1, 2, 2, '#ffcf8f', '#b9782c', 4], [0, 2, 2, 1, '#9cc4ff', '#3f68ad', 2], [6, 2, 2, 2, '#d3adff', '#7a4cb5', 4]]
  const cut = new Set(pieces.flatMap(([c, r, w, h]) => Array.from({ length: w * h }, (_, i) => `${c + (i % w)}${r + Math.floor(i / w)}`)))
  return <g>
    <rect width="160" height="90" fill="#d9a63e" /><path d="M0 60L70 0H96L0 82ZM60 90L160 4V20L80 90Z" fill="#fff" opacity=".3" />
    {Array.from({ length: 32 }, (_, i) => [i % 8, Math.floor(i / 8)]).filter(([c, r]) => !cut.has(`${c}${r}`)).map(([c, r]) => { const [x, y] = at(c, r); return <g key={`${c}${r}`}><rect x={x + 0.7} y={y + 0.7} width={s - 1.4} height={s - 1.4} rx="2.6" fill="#38190a" /><rect x={x + 0.7} y={y + 0.7} width={s - 1.4} height={s - 2.8} rx="2.6" fill="#7d4828" /><rect x={x + 4} y={y + 3.6} width={s - 8} height={s - 8.6} rx="1.6" fill="#63351b" /><path d={`M${x + 3} ${y + 1.7}H${x + s - 3}`} stroke="#b57a50" strokeWidth="1" strokeLinecap="round" /></g> })}
    {pieces.map(([c, r, w, h, fill, side, n]) => { const [x, y] = at(c, r); return <g key={`${c}${r}`}><rect x={x + 0.7} y={y + 0.7} width={w * s - 1.4} height={h * s - 1.4} rx="3.6" fill={side} /><rect x={x + 0.7} y={y + 0.7} width={w * s - 1.4} height={h * s - 3.4} rx="3.6" fill={fill} /><path d={`M${x + 4} ${y + 2.2}H${x + w * s - 4}`} stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" /><text x={x + (w * s) / 2} y={y + (h * s) / 2 + 4} textAnchor="middle" fontSize="13" {...font} fill="#37160a">{n}</text></g> })}
  </g>
}

export const REDRAWN_COVERS: Record<string, Cover> = {
  'traffic-dodger': trafficDodger, 'lane-hopper': laneHopper, 'mole-mash': moleMash, 'stack-tower': stackTower, 'asteroid-assault': rockBlaster, pinball,
  'neon-merge': neonMerge, 'memory-grid': memoryGrid, 'rhythm-master': rhythmMaster, 'pulse-tap': pulseTap, 'neon-pong': neonPong, 'neon-snake': neonSnake,
  minesweeper, 'tic-tac-toe': ticTacToe, 'dots-and-boxes': dotsAndBoxes, nonogram, vibeline, 'gravity-flip': gravityFlip, twofold, carve,
}
