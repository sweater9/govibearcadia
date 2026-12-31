import type { Cover } from './boards'
import { Card, Disc, font, Shadow } from './parts'

/** Reversi: a corner of the board mid-battle, with one disc caught turning over. */
const reversi: Cover = (u, f) => {
  const s = 17
  const at = (c: number, r: number) => [80 - s * 4 + c * s + s / 2, 2.5 + r * s + s / 2]
  const discs = [[1, 1, 'ink'], [2, 1, 'ivory'], [3, 1, 'ivory'], [2, 2, 'ink'], [3, 2, 'ink'], [4, 2, 'ivory'], [5, 2, 'ivory'], [3, 3, 'ivory'], [5, 3, 'ink'], [2, 3, 'ink'], [6, 1, 'ink'], [6, 4, 'ivory'], [1, 4, 'ivory']] as const
  const [tx, ty] = at(4, 3)
  return <g>
    <rect width="160" height="90" fill={f('woodD')} />
    <rect x="9" y="0" width="142" height="90" fill="#0c3324" />
    {Array.from({ length: 40 }, (_, i) => { const [x, y] = at(i % 8, Math.floor(i / 8)); return <rect key={i} x={x - s / 2 + 0.6} y={y - s / 2 + 0.6} width={s - 1.2} height={s - 1.2} rx="1.6" fill={f('felt')} /> })}
    {discs.map(([c, r, m]) => { const [x, y] = at(c, r); return <Disc key={`${c}${r}`} u={u} f={f} cx={x} cy={y} r={6.8} m={m} ring={false} /> })}
    <circle cx={tx} cy={ty} r="10" fill="#ffd36a" opacity=".55" filter={`url(#${u}-glow)`} />
    <g transform={`rotate(-24 ${tx} ${ty})`}><ellipse cx={tx + 1.6} cy={ty} rx="3.4" ry="7.4" fill={f('ivory')} /><ellipse cx={tx - 0.6} cy={ty} rx="3.4" ry="7.4" fill={f('ink')} stroke="#ffd36a" strokeWidth=".6" /></g>
  </g>
}

/** Mini Golf: the ball rolling to the cup round a brick corner, past a windmill. */
const miniGolf: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#8fd4f5" />
  <circle cx="24" cy="16" r="8" fill={f('gold')} /><g fill="#fff" opacity=".85"><ellipse cx="66" cy="14" rx="12" ry="3.6" /><ellipse cx="60" cy="11" rx="6" ry="4" /></g>
  <path d="M0 40Q40 28 84 38T160 32V90H0Z" fill="#3f9d57" />
  <path d="M10 90L38 46H146L156 90Z" fill="#a8673a" /><path d="M16 90L41 49H143L151 90Z" fill="#46c266" />
  <g fill="#fff" opacity=".1"><path d="M30 90L52 49H64L48 90ZM68 90L77 49H89L87 90ZM106 90L102 49H115L126 90Z" /></g>
  <g><Shadow u={u} cx={118} cy={62} rx={14} ry={3} /><path d="M108 62L111 30H125L128 62Z" fill={f('rose')} /><path d="M109 32L118 20 127 32Z" fill="#7a2b3f" /><path d="M114 62V54a4 4 0 0 1 8 0V62Z" fill="#3b1420" />
    <g transform="translate(118 34) rotate(24)" fill="#fff" stroke="#c9b8a0" strokeWidth=".5">{[0, 90, 180, 270].map((a) => <rect key={a} x="-2.4" y="-19" width="4.8" height="17" rx="1" transform={`rotate(${a})`} />)}<circle r="2" fill="#7a2b3f" /></g></g>
  <ellipse cx="72" cy="58" rx="5" ry="2" fill="#0d3b1c" /><path d="M72 58V30" stroke="#fff" strokeWidth="1.4" /><path d="M72 30L88 35 72 40Z" fill={f('red')} />
  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={34 + i * 6} cy={82 - i * 3.6} r={1 + i * 0.2} fill="#fff" opacity={0.25 + i * 0.1} />)}
  <Shadow u={u} cx={65} cy={68} rx={5} ry={1.6} /><circle cx="64" cy="64" r="4.6" fill={f('ivory')} stroke="#0003" strokeWidth=".4" />
</g>

/** Neon Type: words falling on a neon city, one of them being zapped from below. */
const neonType: Cover = (u) => <g>
  <rect width="160" height="90" fill="#150a30" />
  <circle cx="122" cy="52" r="22" fill="#ff4fa3" opacity=".35" />
  <path d="M0 90V66H12V54H24V66H34V46H46V60H60V52H70V68H88V56H98V44H110V62H122V50H134V66H146V56H160V90Z" fill="#23104d" stroke="#a45cff" strokeWidth=".9" />
  <g fill="#ffd36a" opacity=".8">{[[16, 60], [38, 52], [42, 58], [64, 58], [102, 50], [106, 58], [128, 56], [150, 62]].map(([x, y]) => <rect key={x} x={x} y={y} width="1.8" height="2.4" />)}</g>
  <path d="M80 82L58 32" stroke="#5ef0ff" strokeWidth="5" opacity=".6" filter={`url(#${u}-glow)`} /><path d="M80 82L58 32" stroke="#e6fdff" strokeWidth="1.4" />
  <g textAnchor="middle" {...font} fontSize="13">
    <text x="118" y="22" fill="#fff">rocket</text><text x="24" y="17" fontSize="10" fill="#c9b6ff">moon</text>
    <text x="56" y="30" fontSize="16" fill="#5ef0ff" opacity=".7" filter={`url(#${u}-glow)`}>spark</text><text x="56" y="30" fontSize="16"><tspan fill="#5ef0ff">spa</tspan><tspan fill="#fff">rk</tspan></text>
  </g>
  <g>{['s', 'p', 'a', 'r'].map((k, i) => <g key={k}><rect x={49 + i * 16} y="75" width="14" height="13" rx="3" fill={i < 3 ? '#2aa9c4' : '#3b2a6b'} /><rect x={49 + i * 16} y="74" width="14" height="11.5" rx="3" fill={i < 3 ? '#6ff0ff' : '#5b459c'} /><text x={56 + i * 16} y="83" textAnchor="middle" fontSize="8.5" {...font} fill={i < 3 ? '#0d2a3a' : '#fff'}>{k.toUpperCase()}</text></g>)}</g>
</g>

/** Air Hockey: the puck flying off a mallet across the glowing table. */
const airHockey: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#0c1836" /><rect x="6" y="6" width="148" height="78" rx="12" fill="#e9f4ff" /><rect x="6" y="6" width="148" height="78" rx="12" fill="none" stroke={f('steel')} strokeWidth="4" />
  <g fill="#9fb8d8" opacity=".5">{Array.from({ length: 13 * 6 }, (_, i) => <circle key={i} cx={14 + (i % 13) * 11} cy={14 + Math.floor(i / 13) * 12.4} r=".7" />)}</g>
  <path d="M80 8V82" stroke="#e8455f" strokeWidth="2" /><circle cx="80" cy="45" r="15" fill="none" stroke="#e8455f" strokeWidth="2" />
  <path d="M8 25A20 20 0 0 1 8 65M152 25A20 20 0 0 0 152 65" fill="none" stroke="#2f7fe0" strokeWidth="2" /><rect x="3" y="31" width="5" height="28" rx="2" fill="#0a1020" /><rect x="152" y="31" width="5" height="28" rx="2" fill="#0a1020" />
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={58 + i * 9} cy={55 - i * 5} r={3 + i * 0.6} fill="#ff9d2e" opacity={0.1 + i * 0.09} />)}
  <circle cx="111" cy="26" r="10" fill="#ffb52e" opacity=".5" filter={`url(#${u}-glow)`} /><Disc u={u} f={f} cx={111} cy={25} r={7} m="orange" />
  {([[42, 60, 'blue'], [136, 50, 'red']] as const).map(([x, y, m]) => <g key={m}><Disc u={u} f={f} cx={x} cy={y} r={12.5} m={m} ring={false} /><circle cx={x} cy={y} r="8.6" fill="#0002" /><Disc u={u} f={f} cx={x} cy={y - 1.5} r={5.6} m={m} ring={false} /></g>)}
</g>

/** Slide Puzzle: a desert picture in tiles, one sliding into the gap. */
const slidePuzzle: Cover = (u, f) => {
  const s = 25
  const sky = ['#ff9a5a', '#ff7a6b', '#c9507e']
  const tile = (c: number, r: number, dx = 0) => {
    const x = 42 + c * s + dx
    const y = 7 + r * s
    return <g key={`${c}${r}`}>
      <rect x={x + 1} y={y + 1.8} width={s - 1.6} height={s - 1.6} rx="3" fill="#000" opacity=".45" />
      <rect x={x} y={y} width={s - 1.6} height={s - 1.6} rx="3" fill={sky[2 - r]} />
      {r === 0 && c === 2 ? <circle cx={x + 11} cy={y + 12} r="7" fill="#fff0b8" /> : null}
      {r === 0 && c === 0 ? <g fill="#ffd9c9"><circle cx={x + 7} cy={y + 8} r=".9" /><circle cx={x + 16} cy={y + 14} r="1.1" /></g> : null}
      {r === 1 ? <path d={[`M${x} ${y + 17}Q${x + 12} ${y + 12} ${x + 23.4} ${y + 6}V${y + 23.4}H${x}Z`, `M${x} ${y + 6}Q${x + 10} ${y + 2} ${x + 23.4} ${y + 12}V${y + 23.4}H${x}Z`, `M${x} ${y + 12}Q${x + 14} ${y + 18} ${x + 23.4} ${y + 13}V${y + 23.4}H${x}Z`][c]} fill="#e8a04c" /> : null}
      {r === 2 ? <><rect x={x} y={y} width={s - 1.6} height={s - 1.6} rx="3" fill="#c97a30" /><path d={`M${x} ${y + 10}Q${x + 12} ${y + 3 + c * 3} ${x + 23.4} ${y + 11}V${y + 20}Q${x + 12} ${y + 12} ${x} ${y + 19}Z`} fill="#efb565" /></> : null}
      {r === 1 && c === 0 ? <path d={`M${x + 12} ${y + 15}V${y + 5}M${x + 12} ${y + 11}h-4v-4M${x + 12} ${y + 9}h4v-3`} stroke="#2f7d4b" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <rect x={x} y={y} width={s - 1.6} height={(s - 1.6) / 2} rx="3" fill={f('gloss')} opacity=".55" />
    </g>
  }
  return <g>
    <rect width="160" height="90" fill="#241433" /><Shadow u={u} cx={80} cy={86} rx={52} ry={4} />
    <rect x="37" y="2" width="84" height="85" rx="7" fill={f('woodD')} /><rect x="40.5" y="5.5" width="77" height="78" rx="4" fill="#170c1f" />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].filter((c) => !(r === 2 && c > 0)).map((c) => tile(c, r)))}{tile(1, 2, 11)}
    <path d="M132 70H146M141 65l6 5-6 5" stroke="#ffd36a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
}

/** Archery: an arrow in the gold, and another on its way. */
const archery: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#9bdcf7" /><path d="M0 60Q40 48 90 57T160 52V90H0Z" fill="#3f9d57" /><path d="M0 72Q60 62 160 70V90H0Z" fill="#57b862" />
  <g fill="#2c7a48"><path d="M10 62l8-20 8 20ZM24 60l6-15 6 15Z" /></g>
  <path d="M96 84L104 48M128 84L120 48" stroke="#7a4e2a" strokeWidth="4" strokeLinecap="round" /><Shadow u={u} cx={112} cy={84} rx={24} ry={3} />
  {([['#fdfdf6', 35], ['#20242e', 28.5], ['#2f8be6', 22], ['#ee3e4c', 15], ['#ffd23f', 8]] as const).map(([c, r]) => <ellipse key={c} cx="112" cy="42" rx={r * 0.92} ry={r} fill={c} stroke="#0002" strokeWidth=".6" />)}
  <g strokeLinecap="round"><path d="M111 43L84 52" stroke="#6b4426" strokeWidth="2" /><path d="M84 52l-7-1 5 3.5-3 4.5 8-4.5" fill={f('rose')} /></g>
  <g transform="translate(12 34) rotate(4)"><path d="M-10-1.500H0M-14 3H-4" stroke="#fff" strokeWidth="1.3" opacity=".8" strokeLinecap="round" /><path d="M6 0H52" stroke="#6b4426" strokeWidth="2.4" /><path d="M52-3.500L61 0 52 3.500Z" fill={f('steel')} /><path d="M4-4.500H13L17 0 13 4.500H4L8 0Z" fill={f('teal')} /></g>
</g>

/** Switch Off: lit and unlit buttons, with a finger press flipping a cross of five. */
const switchOff: Cover = (u) => {
  const lit = new Set(['1-0', '4-0', '2-1', '1-1', '3-1', '2-2', '5-2', '0-2', '5-1'])
  return <g>
    <rect width="160" height="90" fill="#0f1424" />
    {Array.from({ length: 18 }, (_, i) => {
      const c = i % 6
      const r = Math.floor(i / 6)
      const x = 11 + c * 23.4
      const y = 10 + r * 24.4
      const on = lit.has(`${c}-${r}`)
      return <g key={i}>
        {on ? <rect x={x - 1} y={y - 1} width="23" height="23" rx="6" fill="#ffb52e" opacity=".65" filter={`url(#${u}-glow)`} /> : null}
        <rect x={x} y={y + 1.5} width="21" height="21" rx="5" fill="#000" opacity=".5" /><rect x={x} y={y} width="21" height="21" rx="5" fill={on ? '#ffc23f' : '#26304d'} /><rect x={x + 1.5} y={y + 1.2} width="18" height="7" rx="3.5" fill="#fff" opacity={on ? 0.5 : 0.08} />
        <circle cx={x + 10.5} cy={y + 11} r="4.6" fill={on ? '#fffbe0' : '#18203a'} />
      </g>
    })}
    <g transform="translate(70 47) rotate(-14)"><path d="M-3.5 2Q-3.5-2 0-2T3.5 2V13Q12 13 13 20L11 40H-7L-13 25Q-13 20-8 22L-3.5 26Z" fill="#ffd9b8" stroke="#8a5634" strokeWidth="1.1" strokeLinejoin="round" /></g>
  </g>
}

/** Bridges: numbered islands joined by planks over the sea. */
const bridges: Cover = (u, f) => {
  const isles = [[26, 22, 2], [80, 22, 4], [134, 22, 2], [26, 68, 2], [80, 68, 3], [134, 68, 1]]
  const plank = (x1: number, y1: number, x2: number, y2: number, off = 0) => {
    const flat = y1 === y2
    const [a, b, c, d] = flat ? [x1, y1 + off, x2, y2 + off] : [x1 + off, y1, x2 + off, y2]
    return <g key={`${x1}${y1}${x2}${y2}${off}`}><path d={`M${a} ${b + 1.5}L${c} ${d + 1.5}`} stroke="#04202f" strokeWidth="6" opacity=".5" /><path d={`M${a} ${b}L${c} ${d}`} stroke="#8a5a2c" strokeWidth="5.6" /><path d={`M${a} ${b}L${c} ${d}`} stroke="#e0ac69" strokeWidth="4.2" strokeDasharray="2.6 .8" /></g>
  }
  return <g>
    <rect width="160" height="90" fill={f('sea')} />
    <g stroke="#9fe3ff" strokeWidth="1.2" fill="none" opacity=".4" strokeLinecap="round">{[[48, 42], [100, 44], [8, 46], [144, 45], [52, 84], [104, 86], [54, 8], [106, 7]].map(([x, y]) => <path key={x} d={`M${x} ${y}q3-3 6 0t6 0`} />)}</g>
    {plank(26, 22, 80, 22, -3.6)}{plank(26, 22, 80, 22, 3.6)}{plank(80, 22, 134, 22)}{plank(134, 22, 134, 68)}{plank(26, 68, 80, 68, -3.6)}{plank(26, 68, 80, 68, 3.6)}{plank(80, 22, 80, 68)}
    {isles.map(([x, y, n]) => <g key={`${x}${y}`}><Shadow u={u} cx={x} cy={y + 9} rx={15} ry={4} /><ellipse cx={x} cy={y + 1} rx="15.5" ry="13.5" fill="#f2d79a" /><ellipse cx={x} cy={y - 0.5} rx="12.5" ry="10.5" fill="#58bd63" /><ellipse cx={x - 3} cy={y - 4} rx="6" ry="3" fill="#fff" opacity=".2" /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" {...font} fill="#fff" stroke="#1c5c30" strokeWidth="2.4" paintOrder="stroke">{n}</text></g>)}
  </g>
}

/** Kite Fight: two patang kites with crossed strings over the rooftops. */
const kiteFight: Cover = (u, f) => {
  const kite = (x: number, y: number, rot: number, a: string, b: string) => <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M0-19L19 0 0 21-19 0Z" fill={f(a)} /><path d="M0-19L19 0H-19Z" fill={b} opacity=".5" /><circle cy="-3" r="4.5" fill="#fff" opacity=".85" />
    <path d="M0-19V21M-19 0Q0-17 19 0" stroke="#5a3418" strokeWidth="1.2" fill="none" /><path d="M0 21l-6 9h12Z" fill={b} />
  </g>
  return <g>
    <rect width="160" height="90" fill="#ff9a4d" /><rect width="160" height="38" fill="#5a4fb8" opacity=".55" /><rect width="160" height="22" fill="#3c3a96" opacity=".45" />
    <circle cx="82" cy="60" r="17" fill="#ffe08a" /><circle cx="82" cy="60" r="24" fill="#ffe08a" opacity=".35" filter={`url(#${u}-glow)`} />
    <path d="M48 36Q70 62 134 82M114 32Q92 62 24 82" stroke="#fff" strokeWidth="1.2" fill="none" /><g transform="translate(84.5 60)"><circle r="6" fill="#fff" opacity=".8" filter={`url(#${u}-glow)`} /><path d="M0-8L1.8-1.8 8 0 1.8 1.8 0 8-1.8 1.8-8 0-1.8-1.800Z" fill="#fff" /></g>
    {kite(46, 28, -16, 'red', '#ffd23f')}{kite(116, 25, 20, 'green', '#8b5cf6')}
    <path d="M0 90V76H18V70H34V80H52V74H60V68H70V74H84V80H102V72H122V78H140V70H160V90Z" fill="#33194a" /><g fill="#ffd36a">{[[8, 81], [26, 76], [64, 80], [110, 78], [148, 76]].map(([x, y]) => <rect key={x} x={x} y={y} width="3" height="4" />)}</g>
  </g>
}

/** Tambola: a ticket with a few numbers struck, and called balls beside it. */
const tambola: Cover = (u, f) => {
  const rows = [[4, 0, 23, 0, 48, 0, 71], [0, 17, 0, 36, 0, 62, 80], [9, 0, 28, 0, 55, 69, 0]]
  const hit = new Set([23, 17, 36, 62, 80, 55])
  return <g>
    <rect width="160" height="90" fill="#4a1460" /><g fill="#ffd36a" opacity=".5">{[[10, 12], [30, 6], [148, 40], [60, 10], [12, 82], [96, 84], [150, 80]].map(([x, y]) => <rect key={x} x={x} y={y} width="3" height="3" transform={`rotate(${x} ${x} ${y})`} />)}</g>
    <g transform="rotate(-5 60 50)">
      <rect x="9" y="22" width="106" height="58" rx="5" fill="#000" opacity=".4" filter={`url(#${u}-soft)`} /><rect x="7" y="19" width="106" height="58" rx="5" fill={f('orange')} /><rect x="10.5" y="22.5" width="99" height="51" rx="2.5" fill="#fffaf0" />
      {rows.flatMap((row, r) => row.map((n, c) => { const x = 12 + c * 13.8; const y = 24 + r * 16.2; return <g key={`${r}${c}`}><rect x={x} y={y} width="13" height="15.4" rx="1.5" fill={n ? '#fff' : '#f6d9a4'} stroke="#e0b36a" strokeWidth=".6" />{hit.has(n) ? <circle cx={x + 6.5} cy={y + 7.7} r="6.2" fill="#ff4f78" opacity=".55" /> : null}{n ? <text x={x + 6.5} y={y + 10.6} textAnchor="middle" fontSize="8.5" {...font} fill="#3a1650">{n}</text> : null}</g> }))}
    </g>
    {([[132, 22, 14, 'gold', 80], [139, 57, 11, 'teal', 36], [117, 74, 9, 'rose', 7]] as const).map(([x, y, r, m, n]) => <g key={n}><Disc u={u} f={f} cx={x} cy={y} r={r} m={m} ring={false} /><circle cx={x} cy={y} r={r * 0.62} fill="#fff" /><text x={x} y={y + r * 0.3} textAnchor="middle" fontSize={r * 0.8} {...font} fill="#2a1038">{n}</text></g>)}
  </g>
}

/** Penalty Shootout: the ball heading for the top corner past a diving keeper. */
const penalty: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#13224a" /><g>{Array.from({ length: 48 }, (_, i) => <circle key={i} cx={4 + (i % 16) * 10.2 + (Math.floor(i / 16) % 2) * 5} cy={4 + Math.floor(i / 16) * 6} r="2.2" fill={['#ff6b8a', '#ffd36a', '#6fd3ff', '#e8edf7'][(i * 7 + Math.floor(i / 5)) % 4]} opacity=".55" />)}</g>
  <rect y="60" width="160" height="30" fill="#2f9e4f" /><g fill="#fff" opacity=".08"><rect y="60" width="160" height="7" /><rect y="75" width="160" height="8" /></g>
  <g stroke="#fff" strokeWidth=".6" opacity=".45">{Array.from({ length: 13 }, (_, i) => <path key={`v${i}`} d={`M${26 + i * 9} 16V62`} />)}{Array.from({ length: 6 }, (_, i) => <path key={`h${i}`} d={`M22 ${20 + i * 8}H138`} />)}</g>
  <path d="M22 64V15H138V64" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
  <g transform="translate(78 44) rotate(28)" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M-20 12L-6 4M-22 0L-6 0" stroke="#24324d" strokeWidth="5.5" /><path d="M-6 2H10" stroke="#ffb02e" strokeWidth="12" /><path d="M12-2L26-12M12 3L27-4" stroke="#ffb02e" strokeWidth="5" /><circle cx="27" cy="-13" r="3.6" fill="#5ef0a0" /><circle cx="28.5" cy="-4" r="3.6" fill="#5ef0a0" /><circle cx="17" cy="3" r="5.4" fill="#e8b088" /></g>
  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={96 + i * 6} cy={76 - i * 9.5} r={5.5 - i * 0.5} fill="#fff" opacity={0.1 + i * 0.07} />)}
  <circle cx="126" cy="27" r="10" fill="#fff" opacity=".4" filter={`url(#${u}-glow)`} /><circle cx="126" cy="27" r="7.5" fill={f('ivory')} stroke="#1b2230" strokeWidth=".7" /><path d="M126 23l3.8 2.8-1.5 4.400h-4.600l-1.5-4.400Z" fill="#1b2230" /><path d="M126 23v-3.300M129.8 25.800l3.2-1M128.3 30.200l2 2.800M123.7 30.200l-2 2.800M122.2 25.800l-3.2-1" stroke="#1b2230" strokeWidth="1" />
</g>

/** Daily Trivia: a question mark on a card, four answers and the right one ticked. */
const trivia: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#1b2a6b" /><g fill="#fff" opacity=".06">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M52 44L46-60h12Z" transform={`rotate(${i * 30} 52 44)`} />)}</g>
  <g transform="rotate(-6 46 44)"><rect x="18" y="13" width="56" height="66" rx="8" fill="#000" opacity=".4" filter={`url(#${u}-soft)`} /><rect x="16" y="10" width="56" height="66" rx="8" fill={f('purple')} /><rect x="20" y="14" width="48" height="58" rx="5" fill="none" stroke="#fff" strokeOpacity=".4" /><text x="44" y="61" textAnchor="middle" fontSize="52" {...font} fill={f('gold')} stroke="#3a1a80" strokeWidth="3" paintOrder="stroke">?</text></g>
  {['A', 'B', 'C', 'D'].map((k, i) => { const y = 9 + i * 18.5; const right = i === 2; return <g key={k}><rect x="84" y={y + 1.5} width="68" height="15" rx="7.5" fill="#000" opacity=".35" /><rect x="84" y={y} width="68" height="15" rx="7.5" fill={right ? f('green') : '#3c50a8'} /><circle cx="92" cy={y + 7.5} r="5.4" fill="#fff" /><text x="92" y={y + 10.4} textAnchor="middle" fontSize="8" {...font} fill="#1b2a6b">{k}</text><rect x="102" y={y + 5.7} width={[36, 28, 30, 40][i]} height="3.6" rx="1.8" fill="#fff" opacity={right ? 0.95 : 0.45} />{right ? <path d={`M139 ${y + 7.5}l3 3 5-6`} stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}</g> })}
</g>

/** Slap Pile: a hand coming down on a pair of kings. */
const slapPile: Cover = (u, f) => <g>
  <rect width="160" height="90" fill={f('felt')} />
  <Card u={u} x={36} y={16} w={36} h={52} rot={-24} rank="7" suit="C" /><Card u={u} x={44} y={17} w={38} h={55} rot={-9} rank="K" suit="S" /><Card u={u} x={62} y={17} w={38} h={55} rot={9} rank="K" suit="H" />
  <g stroke="#ffd36a" strokeWidth="3" strokeLinecap="round">{[[18, 24, 28, 30], [12, 46, 24, 47], [18, 70, 29, 64], [66, 4, 68, 11], [94, 5, 91, 12]].map(([a, b, c, d]) => <path key={a + b} d={`M${a} ${b}L${c} ${d}`} />)}</g>
  <g transform="translate(112 50) rotate(-68)">
    <path d="M-11 60V12Q-24 6-27-4-28-9-24-10-20-10-17-4L-11 2V-26Q-11-31-7-31T-3-26V-34Q-3-39 1.5-39T6-34V-30Q6-35 10-35T14-30V-20Q14-25 18-25T22-20V12Q22 24 15 30V60Z" fill="#0007" transform="translate(-3 3)" filter={`url(#${u}-soft)`} />
    <path d="M-11 60V12Q-24 6-27-4-28-9-24-10-20-10-17-4L-11 2V-26Q-11-31-7-31T-3-26V-34Q-3-39 1.5-39T6-34V-30Q6-35 10-35T14-30V-20Q14-25 18-25T22-20V12Q22 24 15 30V60Z" fill="#f2b98c" stroke="#8a5634" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M-3-26V-6M6-30V-6M14-20V-4" stroke="#8a5634" strokeWidth="1.2" strokeLinecap="round" /><rect x="-15" y="36" width="34" height="30" rx="3" fill={f('red')} /><rect x="-15" y="36" width="34" height="6" rx="3" fill="#fff" opacity=".35" />
  </g>
</g>

/** Marble Maze: a steel marble rolling between wooden walls, past a hole, to the green goal. */
const marbleMaze: Cover = (u, f) => {
  const walls = 'M6 6H154V84H6ZM42 6V34M42 58H72V32H102M72 58V84M102 58V84M102 58H128M128 6V34'
  return <g>
    <rect width="160" height="90" fill={f('wood')} /><g stroke="#8a5a30" strokeWidth=".7" opacity=".35" fill="none">{[16, 28, 41, 53, 66, 78].map((y) => <path key={y} d={`M0 ${y}Q40 ${y - 5} 80 ${y}T160 ${y}`} />)}</g>
    {[[57, 20], [115, 74], [24, 70]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="8.2" fill="#6b4222" /><circle cx={x} cy={y + 0.8} r="7.2" fill="#120a05" /></g>)}
    <circle cx="141" cy="70" r="13" fill="#3fd08a" opacity=".7" filter={`url(#${u}-glow)`} /><circle cx="141" cy="70" r="9" fill={f('green')} stroke="#d8ffe9" strokeWidth="1.8" /><path d="M137 70l3 3.2 5.5-6.2" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={walls} transform="translate(1.5 3)" stroke="#000" strokeOpacity=".4" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={walls} stroke="#5a3218" strokeWidth="6" fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={walls} transform="translate(-.6 -.9)" stroke="#a9693a" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M24 20V46H58" stroke="#fff" strokeWidth="2.4" strokeDasharray=".1 5.5" strokeLinecap="round" fill="none" opacity=".8" /><Shadow u={u} cx={87} cy={54} rx={9} ry={3} o={0.5} /><path d="M58 46H76" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".18" />
    <Disc u={u} f={f} cx={87} cy={46} r={9} m="steel" ring={false} />
  </g>
}

/** Maze Runner: the runner eating down a corridor of pellets with a chaser close behind. */
const mazeRunner: Cover = (u, f) => {
  const walls = 'M4 4H156V86H4ZM30 4V28M30 58V86M56 28H104M56 28V32M130 28V58M56 60H104M80 60V86M130 4V8'
  return <g>
    <rect width="160" height="90" fill="#0e1430" /><path d={walls} stroke="#4fc3ff" strokeWidth="7" opacity=".5" fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${u}-glow)`} /><path d={walls} stroke="#1d5fc4" strokeWidth="4.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={walls} stroke="#9be1ff" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g fill="#ffe3a0">{[[99, 44], [110, 44], [121, 44], [17, 16], [17, 30], [17, 72], [43, 16], [56, 16], [69, 16], [82, 16], [95, 16], [108, 16], [118, 27], [43, 73], [56, 73], [69, 73], [92, 73], [105, 73], [118, 73], [118, 60], [143, 18], [143, 32], [143, 58]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.9" />)}</g>
    <circle cx="143" cy="73" r="8" fill="#ff8fe8" opacity=".7" filter={`url(#${u}-glow)`} /><circle cx="143" cy="73" r="5.2" fill="#ffb3f0" />
    <g><path d="M66 44H78" stroke="#6fd3ff" strokeWidth="12" strokeLinecap="round" opacity=".25" /><Disc u={u} f={f} cx={84} cy={44} r={9.5} m="teal" ring={false} shadow={false} /><circle cx="88" cy="41.5" r="3" fill="#fff" /><circle cx="89" cy="41.5" r="1.5" fill="#0d1626" /></g>
    <g transform="translate(42 44)"><rect x="-10" y="-10" width="20" height="20" rx="4" fill="#c45cff" opacity=".7" filter={`url(#${u}-glow)`} /><rect x="-9" y="-9" width="18" height="18" rx="3.5" fill={f('purple')} /><path d="M-6-6.500l5 2.500M7-6.500L2-4" stroke="#1b0b33" strokeWidth="1.8" strokeLinecap="round" /><rect x="-4.5" y="-3.5" width="4" height="5" rx="1" fill="#fff" /><rect x="2.5" y="-3.5" width="4" height="5" rx="1" fill="#fff" /><rect x="-2.5" y="-2" width="2" height="3" fill="#1b0b33" /><rect x="4.5" y="-2" width="2" height="3" fill="#1b0b33" /></g>
  </g>
}

/** Neon Circuit: coloured sparks running through switches to the ports that match their shapes. */
const neonCircuit: Cover = (u) => {
  const wire = (d: string, c: string) => <g key={d}><path d={d} stroke={c} strokeWidth="7" opacity=".55" fill="none" filter={`url(#${u}-glow)`} /><path d={d} stroke={c} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#fff" strokeWidth="1" fill="none" strokeLinecap="round" opacity=".7" /></g>
  const shape = (x: number, y: number, k: number, s: number, c: string) => k === 0 ? <circle cx={x} cy={y} r={s} fill={c} stroke="#fff" strokeWidth="1.2" /> : k === 1 ? <rect x={x - s} y={y - s} width={s * 2} height={s * 2} rx="1.5" fill={c} stroke="#fff" strokeWidth="1.2" /> : <path d={`M${x} ${y - s * 1.1}L${x + s * 1.15} ${y + s * 0.9}H${x - s * 1.15}Z`} fill={c} stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
  const [cyan, pink, gold] = ['#22d3ee', '#ff5fb0', '#ffc61a']
  return <g>
    <rect width="160" height="90" fill="#0b1526" /><g stroke="#23406b" strokeWidth="1.2" fill="none">{[[12, 6, 30], [150, 5, -26], [20, 85, 36], [96, 84, 30], [70, 5, 24]].map(([x, y, w]) => <g key={x}><path d={`M${x} ${y}h${w}`} /><circle cx={x} cy={y} r="1.6" fill="#23406b" /></g>)}</g>
    <path d="M10 18H140M10 45H140M10 72H140M48 18L76 45M76 72L104 45" stroke="#2b4468" strokeWidth="3" fill="none" />
    {wire('M8 18H48L76 45H104L122 72H140', gold)}{wire('M8 45H42', pink)}{wire('M8 72H60', cyan)}
    {[[48, 18, 45], [76, 45, 0], [104, 45, 45], [48, 45, 0], [76, 72, -45], [104, 18, 0]].map(([x, y, a], i) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="7.6" fill="#16263f" stroke={[0, 1, 2].includes(i) ? gold : '#4a6c9c'} strokeWidth="1.8" /><path d="M-3.5 0H3M.5-2.700L3.3 0 .5 2.7" transform={`translate(${x} ${y}) rotate(${a})`} stroke="#fff" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
    {([[18, 0, cyan], [45, 1, pink], [72, 2, gold]] as const).map(([y, k, c]) => <g key={y}><rect x="137" y={y - 10} width="20" height="20" rx="4" fill="#13233c" stroke={c} strokeWidth="1.8" />{shape(147, y, k, 5, c)}</g>)}
    <circle cx="90" cy="45" r="10" fill={gold} opacity=".7" filter={`url(#${u}-glow)`} />{shape(90, 44.5, 2, 6.5, gold)}{shape(26, 45, 1, 5.6, pink)}{shape(60, 72, 0, 6, cyan)}
  </g>
}

/** Cricket: the ball flying off the bat, stumps behind, under the stadium lights. */
const cricket: Cover = (u, f) => <g>
  <rect width="160" height="90" fill="#1c2f6e" /><path d="M0 26Q80 12 160 26V50H0Z" fill="#101c46" />
  {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={3 + (i % 20) * 8.1 + (Math.floor(i / 20) % 2) * 4} cy={29 + Math.floor(i / 20) * 6 - Math.sin(((i % 20) / 19) * Math.PI) * 5} r="1.9" fill={['#ff8fa8', '#ffd36a', '#8fe0ff', '#fff', '#8bf0b0'][(i * 7 + Math.floor(i / 6)) % 5]} opacity=".7" />)}
  {[16, 146].map((x) => <g key={x}><path d={`M${x} 40V8`} stroke="#7f93c4" strokeWidth="2" /><ellipse cx={x} cy="7" rx="13" ry="7" fill="#fff6cf" opacity=".6" filter={`url(#${u}-glow)`} /><rect x={x - 8} y="3" width="16" height="7" rx="1.5" fill="#fff6cf" /></g>)}
  <rect y="46" width="160" height="44" fill="#3a9c4d" /><g fill="#fff" opacity=".07"><path d="M0 46H26L-20 90H-40ZM52 46H78L62 90H20ZM104 46H130L150 90H106Z" /></g><path d="M0 48H160" stroke="#fff" strokeWidth="1.6" opacity=".8" /><path d="M56 54H112L134 90H30Z" fill="#d9b275" /><path d="M42 76H124" stroke="#fff" strokeWidth="1.8" />
  <Shadow u={u} cx={52} cy={78} rx={13} ry={2.4} /><g>{[42, 50, 58].map((x) => <rect key={x} x={x} y="38" width="3.8" height="40" rx="1.6" fill={f('gold')} stroke="#8a5a10" strokeWidth=".5" />)}<rect x="42.5" y="35.8" width="8" height="2.6" rx="1.2" fill="#fff" /><rect x="52.5" y="35.8" width="8" height="2.6" rx="1.2" fill="#fff" /></g>
  <g transform="translate(100 62) rotate(-38)"><rect x="-6" y="-26" width="13" height="40" rx="4" fill="#0006" transform="translate(-2 2)" filter={`url(#${u}-soft)`} /><path d="M-6.5-22Q-6.5-27 0-28 6.5-27 6.5-22V12Q6.5 16 0 16T-6.5 12Z" fill={f('wood')} stroke="#7a4e2a" strokeWidth=".9" /><path d="M0-26V15" stroke="#fff" strokeWidth="1.6" opacity=".35" /><rect x="-6.5" y="-10" width="13" height="8" fill="#e0453a" /><rect x="-2.3" y="-45" width="4.6" height="18" rx="2" fill="#2b62d9" /><path d="M-2.3-41h4.600M-2.3-37h4.600M-2.3-33h4.6" stroke="#fff" strokeWidth=".8" opacity=".6" /></g>
  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={112 + i * 4.2} cy={56 - i * 7.6} r={1.6 + i * 0.6} fill="#fff" opacity={0.2 + i * 0.11} />)}
  <Disc u={u} f={f} cx={133} cy={19} r={7} m="red" ring={false} shadow={false} /><path d="M129 14Q134 19 135 25" stroke="#fff" strokeWidth="1.3" strokeDasharray="1.6 1.2" fill="none" />
</g>

/** Apex Sprint: chasing two open-wheel racers into the corner. */
const apexSprint: Cover = (u, f) => {
  const racer = (x: number, y: number, k: number, body: string, dark: string) => <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse cy="15" rx="25" ry="4" fill="#000" opacity=".45" />
    <rect x="-24" y="-2" width="12" height="18" rx="3.5" fill="#12151c" /><rect x="12" y="-2" width="12" height="18" rx="3.5" fill="#12151c" /><rect x="-22" y="1" width="8" height="2" rx="1" fill="#4a5262" /><rect x="14" y="1" width="8" height="2" rx="1" fill="#4a5262" />
    <path d="M-12 14L-9-4Q-6-13 0-13T9-4L12 14Z" fill={body} /><path d="M-3-12.500H3L4 14H-4Z" fill="#fff" opacity=".8" /><path d="M-13 10H13V15H-13Z" fill={dark} />
    <circle cy="-13" r="5" fill="#ffd36a" stroke="#1b2230" strokeWidth=".8" /><path d="M-4.5-13.500H4.500V-11H-4.500Z" fill="#1b2230" /><path d="M-19-10V1M19-10V1" stroke={dark} strokeWidth="2.6" /><rect x="-21" y="-13" width="42" height="6" rx="1.5" fill={body} stroke="#fff" strokeWidth=".7" /><circle cy="11" r="1.8" fill="#ff3b4e" />
  </g>
  return <g>
    <rect width="160" height="44" fill="#7cc7f7" /><circle cx="28" cy="14" r="7" fill={f('gold')} /><g fill="#fff" opacity=".85"><ellipse cx="66" cy="12" rx="13" ry="3.5" /><ellipse cx="60" cy="9" rx="6" ry="3.6" /></g><path d="M0 40Q24 24 52 36T104 32 160 36V48H0Z" fill="#6f93b8" />
    <rect y="40" width="160" height="50" fill="#38a052" /><g fill="#fff" opacity=".07"><rect y="46" width="160" height="6" /><rect y="62" width="160" height="10" /></g>
    <g fill="#1f6b3c">{[[10, 46, 1], [24, 43, 0.7], [146, 50, 1.2], [40, 42, 0.5]].map(([x, y, k]) => <path key={x} d="M0-22L9-6H4L11 4H-11L-4-6H-9Z" transform={`translate(${x} ${y}) scale(${k})`} />)}</g>
    <path d="M-14 90Q58 58 104 42L118 41Q120 60 176 90Z" fill="#434b58" /><path d="M-14 90Q58 58 104 42" stroke="#fff" strokeWidth="5" fill="none" /><path d="M-14 90Q58 58 104 42" stroke="#e23a3a" strokeWidth="5" strokeDasharray="8 8" fill="none" /><path d="M176 90Q120 60 118 41" stroke="#fff" strokeWidth="5" fill="none" /><path d="M176 90Q120 60 118 41" stroke="#e23a3a" strokeWidth="5" strokeDasharray="8 8" fill="none" />
    <g><rect x="124" y="17" width="2.4" height="26" fill="#5b6577" /><rect x="126" y="12" width="28" height="16" rx="1.5" fill="#fff" />{Array.from({ length: 28 }, (_, i) => ((i % 7) + Math.floor(i / 7)) % 2 ? <rect key={i} x={126 + (i % 7) * 4} y={12 + Math.floor(i / 7) * 4} width="4" height="4" fill="#1b2230" /> : null)}</g>
    {racer(106, 47, 0.38, '#5fdba6', '#12704c')}{racer(118, 62, 0.72, '#a78bfa', '#4c2f9e')}<g stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity=".55"><path d="M22 60l14-6M12 72l12-5M108 84l14-2" /></g>{racer(80, 71, 1.05, '#ff5168', '#8a1530')}
  </g>
}

export const MORE_COVERS: Record<string, Cover> = {
  reversi, 'mini-golf': miniGolf, 'neon-type': neonType, 'air-hockey': airHockey, 'slide-puzzle': slidePuzzle, archery,
  'switch-off': switchOff, bridges, 'kite-fight': kiteFight, tambola, 'penalty-shootout': penalty, 'daily-trivia': trivia,
  'slap-pile': slapPile, 'marble-maze': marbleMaze, 'maze-runner': mazeRunner, 'neon-circuit': neonCircuit, cricket, 'apex-sprint': apexSprint,
}
