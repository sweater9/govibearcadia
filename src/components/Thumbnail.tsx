import { useId, type ReactNode } from 'react'
import { COVERS } from './covers'
import { Defs } from './covers/parts'

/**
 * 160x90 stand-ins for screenshots, one per game. Drawn with currentColor (the category colour), amber for one highlight
 * and off-white for neutrals; a handful of shapes each, no gradients. Decorative: the card carries the game's name.
 */
const H = '#FFB547'
const N = '#EEF1F8'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const grid = (cols: number, rows: number, x: number, y: number, s: number, gap: number) =>
  Array.from({ length: cols * rows }, (_, i) => ({ x: x + (i % cols) * (s + gap), y: y + Math.floor(i / cols) * (s + gap), i }))

const ART: Record<string, ReactNode> = {
  'neon-merge': <>{grid(2, 2, 46, 12, 32, 4).map((t) => <rect key={t.i} x={t.x} y={t.y} width="32" height="32" rx="6" {...(t.i === 3 ? { fill: H } : { ...stroke })} />)}</>,
  'memory-grid': <>{grid(3, 2, 30, 14, 28, 8).map((t) => <rect key={t.i} x={t.x} y={t.y} width="28" height="28" rx="6" {...(t.i === 1 ? { fill: H } : t.i === 4 ? { fill: 'currentColor' } : { ...stroke })} />)}</>,
  'pulse-tap': <><circle cx="80" cy="45" r="36" {...stroke} /><circle cx="80" cy="45" r="22" {...stroke} /><circle cx="80" cy="45" r="8" fill={H} /></>,
  minesweeper: <>{grid(5, 3, 34, 14, 17, 5).map((t) => <rect key={t.i} x={t.x} y={t.y} width="17" height="17" rx="3" {...(t.i === 6 ? { fill: 'currentColor' } : { ...stroke, strokeWidth: 1.5 })} />)}<path d="M96 56 v-10 l8 4 z" fill={H} /><circle cx="52" cy="53" r="4" fill={N} /></>,
  'neon-snake': <><path d="M26 66 H70 V34 H112 V58" {...stroke} strokeWidth="8" /><circle cx="112" cy="58" r="7" fill={H} /><circle cx="132" cy="28" r="5" fill={N} /></>,
  'color-sort': <>{[40, 70, 100].map((x, i) => <g key={x}><rect x={x} y="12" width="20" height="66" rx="10" {...stroke} /><rect x={x + 4} y="52" width="12" height="14" rx="3" fill={i === 1 ? H : 'currentColor'} /><rect x={x + 4} y={i === 2 ? 54 : 38} width="12" height="12" rx="3" fill={i === 0 ? N : 'currentColor'} /></g>)}</>,
  'connect-four': <>{grid(5, 4, 34, 11, 14, 8).map((t) => <circle key={t.i} cx={t.x + 7} cy={t.y + 7} r="7" {...([14, 15, 16, 17].includes(t.i) ? { fill: t.i === 16 ? H : 'currentColor' } : { ...stroke, strokeWidth: 1.5 })} />)}</>,
  'tic-tac-toe': <><path d="M62 14 V76 M98 14 V76 M40 34 H120 M40 56 H120" stroke={N} strokeWidth="2.5" strokeLinecap="round" /><path d="M44 16 l12 12 m0 -12 l-12 12" {...stroke} /><circle cx="80" cy="45" r="7" fill="none" stroke={H} strokeWidth="2.5" /><circle cx="116" cy="66" r="7" {...stroke} /></>,
  go: <>{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${48 + i * 16} 10 V74 M48 ${10 + i * 16} H112`} {...stroke} strokeWidth="1.2" opacity=".6" /></g>)}<circle cx="64" cy="26" r="6.5" fill={N} /><circle cx="80" cy="42" r="6.5" fill={H} /><circle cx="96" cy="26" r="6.5" fill={H} /><circle cx="64" cy="58" r="6.5" fill={H} /></>,
  checkers: <>{grid(4, 4, 50, 8, 15, 0).map((t) => ((t.i % 4) + Math.floor(t.i / 4)) % 2 ? <rect key={t.i} x={t.x} y={t.y} width="15" height="15" fill="currentColor" opacity=".35" /> : null)}<rect x="50" y="8" width="60" height="60" {...stroke} strokeWidth="1.5" /><circle cx="73" cy="30" r="5.5" fill={H} /><circle cx="88" cy="45" r="5.5" fill={N} /></>,
  'nine-mens-morris': <><rect x="46" y="8" width="68" height="68" {...stroke} strokeWidth="1.5" /><rect x="58" y="20" width="44" height="44" {...stroke} strokeWidth="1.5" /><rect x="70" y="32" width="20" height="20" {...stroke} strokeWidth="1.5" /><path d="M80 8 V32 M80 52 V76 M46 42 H70 M90 42 H114" {...stroke} strokeWidth="1.5" /><circle cx="46" cy="8" r="5" fill={H} /><circle cx="80" cy="8" r="5" fill={H} /><circle cx="114" cy="8" r="5" fill={H} /><circle cx="58" cy="64" r="5" fill={N} /><circle cx="80" cy="52" r="5" fill={N} /></>,
  'chinese-checkers': <>{[[80,10],[72,24],[88,24],[64,38],[80,38],[96,38],[56,52],[72,52],[88,52],[104,52]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4.5" fill={i<3?H:'none'} stroke={i<3?'none':'currentColor'} strokeWidth="1.5" opacity={i<3?1:.7} />)}<circle cx="80" cy="68" r="4.5" fill={N} /><circle cx="68" cy="68" r="4.5" fill={N} /><circle cx="92" cy="68" r="4.5" fill={N} /></>,
  quoridor: <>{grid(5, 4, 40, 10, 14, 4).map((t) => <rect key={t.i} x={t.x} y={t.y} width="14" height="14" rx="2" {...stroke} strokeWidth="1.2" opacity=".6" />)}<path d="M42 44 H72 M94 10 V40" stroke={H} strokeWidth="4" strokeLinecap="round" /><circle cx="68" cy="68" r="5" fill={H} /><circle cx="82" cy="17" r="5" fill={N} /></>,
  'rhythm-master': <>{[0, 1, 2, 3].map((i) => <rect key={i} x={46 + i * 18} y="8" width="16" height="68" rx="2" {...stroke} strokeWidth="1.2" />)}<rect x="50" y="18" width="8" height="6" rx="3" fill={N} /><rect x="86" y="34" width="8" height="6" rx="3" fill={H} /><rect x="68" y="50" width="8" height="6" rx="3" fill={N} /><path d="M44 62 H118" stroke="currentColor" strokeWidth="2" /></>,
  shogi: <><rect x="44" y="8" width="72" height="68" rx="3" {...stroke} strokeWidth="1.5" />{[1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${44 + i * 8} 8 V76 M44 ${8 + i * 7.55} H116`} stroke="currentColor" strokeWidth=".7" opacity=".4" />)}<path d="M80 17 L86 21 L87 33 H73 L74 21Z" fill={H} /><path d="M62 49 L68 53 L69 65 H55 L56 53Z" fill={N} /></>,
  battleship: <>{grid(6, 4, 32, 14, 12, 8).map((t) => <circle key={t.i} cx={t.x + 6} cy={t.y + 6} r="2" fill={N} opacity=".5" />)}<rect x="48" y="42" width="52" height="12" rx="6" {...stroke} /><circle cx="86" cy="48" r="5" fill={H} /></>,
  'daily-word': <>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 25} y="30" width="21" height="28" rx="4" {...(i === 1 ? { fill: H } : i === 3 ? { fill: 'currentColor' } : { ...stroke })} />)}</>,
  'brick-breaker': <>{grid(5, 3, 30, 12, 20, 4).map((t) => <rect key={t.i} x={t.x} y={t.y} width="20" height="9" rx="2" fill={t.i === 7 ? H : 'currentColor'} opacity={t.i === 7 ? 1 : 0.9 - Math.floor(t.i / 5) * 0.2} />)}<circle cx="94" cy="60" r="4" fill={N} /><rect x="60" y="76" width="42" height="6" rx="3" fill={N} /></>,
  'neon-pong': <><path d="M80 8 V82" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" /><rect x="22" y="28" width="6" height="30" rx="3" fill={N} /><rect x="132" y="38" width="6" height="30" rx="3" fill={N} /><circle cx="98" cy="48" r="5" fill={H} /></>,
  'sudoku-master': <><rect x="40" y="6" width="80" height="78" rx="4" {...stroke} /><path d="M66.7 6 V84 M93.3 6 V84 M40 32 H120 M40 58 H120" stroke="currentColor" strokeWidth="1.5" /><rect x="46" y="12" width="8" height="8" fill={N} /><rect x="100" y="38" width="8" height="8" fill={H} /><rect x="72" y="64" width="8" height="8" fill={N} /></>,
  'maze-runner': <><path d="M24 12h112v58H24zM24 38h60M84 38v-26M84 38v24M110 70V30M110 30h26M50 62h34" {...stroke} strokeWidth="2" /><circle cx="38" cy="26" r="5" fill={N} /><rect x="120" y="52" width="10" height="10" fill={H} /></>,
  'shade-spark': <><rect x="20" y="18" width="22" height="22" {...stroke} strokeWidth="2.5" /><circle cx="96" cy="46" r="8" fill={N} /><path d="M96 46L124 30L124 62Z" {...stroke} strokeWidth="2" /><circle cx="60" cy="56" r="5" {...stroke} strokeWidth="2.5" /></>,
  'solaris-rush': <><path d="M14 58C34 40 52 52 70 34S104 18 118 22" {...stroke} strokeWidth="2.5" /><circle cx="96" cy="20" r="6" fill={N} /><path d="M26 62h26l8-12H34z" {...stroke} strokeWidth="2.5" /></>,
  'apex-sprint': <><path d="M20 52C14 32 30 14 52 16S96 10 106 28 94 58 70 56 26 66 20 52Z" {...stroke} strokeWidth="2.5" /><circle cx="98" cy="22" r="6" fill={N} /><circle cx="76" cy="14" r="5" {...stroke} strokeWidth="2.5" /></>,
  cricket: <><rect x="62" y="10" width="36" height="60" rx="3" {...stroke} strokeWidth="2" /><ellipse cx="80" cy="54" rx="14" ry="6" {...stroke} strokeWidth="2" strokeDasharray="4 3" /><path d="M74 60v10M80 60v10M86 60v10" {...stroke} strokeWidth="2" /><circle cx="84" cy="30" r="6" fill={N} /></>,
  'neon-circuit': <><path d="M24 20H62L84 40H136M24 40H62M24 60H62L84 40M62 60H84L136 60M84 40L106 20H136" {...stroke} strokeWidth="2" /><circle cx="30" cy="20" r="6" fill={N} /><rect x="128" y="34" width="12" height="12" rx="2" fill="#04060b" stroke="currentColor" strokeWidth="2" /><path d="M132 14l6 12h-12z" fill={N} /></>,
  'marble-maze': <><rect x="30" y="12" width="100" height="58" rx="4" {...stroke} strokeWidth="2" /><path d="M30 40h50M80 40v-18M80 40v22M105 12v30" {...stroke} strokeWidth="2" /><circle cx="55" cy="26" r="7" fill="#04060b" /><circle cx="58" cy="54" r="6" fill={N} /></>,
  'asteroid-assault': <><circle cx="50" cy="26" r="14" {...stroke} strokeWidth="2" /><circle cx="112" cy="58" r="9" {...stroke} strokeWidth="2" /><path d="M78 58 l8 -22 l8 22 l-8 -5 z" fill={N} /><circle cx="86" cy="22" r="2.5" fill={H} /></>,
  'pixel-run': <><rect x="20" y="58" width="120" height="10" fill={N} /><rect x="36" y="38" width="12" height="20" fill={H} /><circle cx="78" cy="34" r="6" {...stroke} strokeWidth="2" /><path d="M108 58 l6 -14 l6 14" {...stroke} strokeWidth="2" /><path d="M136 58 V28 l14 5 l-14 5" {...stroke} strokeWidth="2" /></>,
  'space-defender': <><path d="M80 52 l12 24 h-24 z" fill={N} />{[44, 66, 88, 110].map((x) => <rect key={x} x={x} y="14" width="12" height="9" rx="2" fill="currentColor" />)}<path d="M80 44 V30" stroke={H} strokeWidth="3" strokeLinecap="round" /></>,
  'gravity-flip': <><path d="M26 18 H134 M26 72 H134" {...stroke} /><rect x="50" y="52" width="16" height="16" rx="3" fill={N} /><path d="M104 56 V34 m-8 8 l8 -8 l8 8" fill="none" stroke={H} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
  vibeline: <><path d="M32 62 L62 28 L96 60 L128 26" fill="none" stroke={N} strokeWidth="2" strokeLinejoin="round" /><circle cx="32" cy="62" r="7" fill="currentColor" /><circle cx="62" cy="28" r="7" fill={H} /><circle cx="96" cy="60" r="7" fill="currentColor" /><circle cx="128" cy="26" r="7" fill="currentColor" /></>,
  twofold: <><path d="M50 10 H110 V80 H50 z" {...stroke} /><path d="M50 10 L110 80 H50 z" fill="currentColor" opacity=".5" /><path d="M50 10 L110 80" stroke={H} strokeWidth="3" strokeLinecap="round" /></>,
  carve: <><rect x="40" y="16" width="80" height="58" rx="4" {...stroke} /><path d="M40 52 H84 V16" fill="none" stroke={H} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><rect x="44" y="20" width="36" height="28" fill="currentColor" opacity=".45" /></>,
  'ghata-bara': <><rect x="40" y="8" width="74" height="74" rx="4" {...stroke} /><path d="M40 8 L114 82 M114 8 L40 82" stroke={N} strokeWidth="1.5" opacity=".5" /><rect x="68" y="36" width="18" height="18" fill="none" stroke={N} strokeWidth="2" /><circle cx="77" cy="18" r="5" fill={H} /><circle cx="50" cy="45" r="5" fill="currentColor" /><circle cx="104" cy="45" r="5" fill="currentColor" /><circle cx="77" cy="72" r="5" fill="currentColor" /></>,
  'aadu-puli-attam': <><path d="M80 8 L28 78 H132 Z M80 8 L50 78 M80 8 L70 78 M80 8 L90 78 M80 8 L110 78 M48 34 H112 M38 55 H122" {...stroke} strokeWidth="1.8" /><circle cx="80" cy="8" r="5" fill={H} /><circle cx="75" cy="34" r="5" fill={H} /><circle cx="85" cy="34" r="5" fill={H} /><circle cx="48" cy="55" r="3.5" fill={N} /><circle cx="70" cy="55" r="3.5" fill={N} /><circle cx="100" cy="55" r="3.5" fill={N} /></>,
  pallanguzhi: <>{grid(7, 2, 22, 24, 14, 6).map((t) => <g key={t.i}><circle cx={t.x + 7} cy={t.y + 7} r="8" {...stroke} strokeWidth="1.8" /><circle cx={t.x + 7} cy={t.y + 7} r="3" fill={t.i === 4 ? H : 'currentColor'} /></g>)}</>,
  carrom: <><rect x="50" y="6" width="78" height="78" rx="4" {...stroke} /><circle cx="89" cy="45" r="8" fill={H} /><circle cx="89" cy="27" r="6" fill="currentColor" /><circle cx="107" cy="45" r="6" {...stroke} /><circle cx="71" cy="45" r="6" fill="currentColor" /><circle cx="89" cy="63" r="6" {...stroke} /><circle cx="54" cy="10" r="5" fill={N} /><circle cx="124" cy="80" r="5" fill={N} /><circle cx="54" cy="80" r="5" fill={N} /><circle cx="124" cy="10" r="5" fill={N} /></>,
  'indian-rummy': <><rect x="38" y="20" width="34" height="48" rx="4" transform="rotate(-14 55 44)" {...stroke} /><rect x="60" y="16" width="34" height="48" rx="4" {...stroke} /><rect x="84" y="20" width="34" height="48" rx="4" transform="rotate(14 101 44)" {...stroke} /><circle cx="77" cy="40" r="7" fill={H} /><path d="M46 36h10M110 36h-10" stroke={N} strokeWidth="2" /></>,
  klondike: <><rect x="30" y="46" width="26" height="36" rx="3" {...stroke} opacity=".5" /><rect x="46" y="38" width="26" height="36" rx="3" {...stroke} opacity=".75" /><rect x="62" y="30" width="26" height="36" rx="3" {...stroke} /><text x="68" y="52" fontSize="18" fontWeight="700" fill={N}>K</text><rect x="104" y="18" width="26" height="36" rx="3" fill="none" stroke={H} strokeWidth="3" strokeDasharray="4 3" /></>,
  nonogram: <><rect x="44" y="24" width="60" height="60" rx="3" {...stroke} /><path d="M64 24v60M84 24v60M44 44h60M44 64h60" {...stroke} opacity=".5" /><rect x="46" y="46" width="16" height="16" fill={H} /><rect x="66" y="66" width="16" height="16" fill={H} /><rect x="86" y="46" width="16" height="16" fill={H} /></>,
  pinball: <><rect x="48" y="6" width="64" height="72" rx="6" {...stroke} strokeWidth="1.5" /><circle cx="68" cy="28" r="7" fill={H} /><circle cx="92" cy="28" r="7" fill={H} /><circle cx="80" cy="44" r="7" fill={N} opacity=".6" /><path d="M64 68 L76 63 M96 68 L84 63" {...stroke} /><circle cx="100" cy="54" r="3" fill={N} /></>,
  'tower-defense': <><path d="M0 26 H110 V46 H40 V66 H160" {...stroke} strokeWidth="10" opacity=".4" /><circle cx="30" cy="14" r="8" fill={H} /><circle cx="80" cy="38" r="8" fill={N} opacity=".7" /><circle cx="120" cy="56" r="8" fill={H} /><circle cx="60" cy="26" r="4" fill={N} /></>,
  'lane-hopper': <><path d="M10 30h140M10 58h140" {...stroke} opacity=".35" /><rect x="20" y="36" width="26" height="16" rx="4" {...stroke} /><rect x="100" y="64" width="26" height="16" rx="4" {...stroke} /><circle cx="80" cy="14" r="8" fill={H} /></>,
  'mole-mash': <><circle cx="36" cy="26" r="12" {...stroke} /><circle cx="80" cy="26" r="12" fill={H} /><circle cx="124" cy="26" r="12" {...stroke} /><circle cx="36" cy="64" r="12" {...stroke} /><circle cx="80" cy="64" r="12" {...stroke} /><circle cx="124" cy="64" r="12" {...stroke} /></>,
  'traffic-dodger': <><path d="M52 6v78M80 6v78M108 6v78" {...stroke} opacity=".35" strokeDasharray="6 6" /><rect x="58" y="14" width="16" height="26" rx="4" {...stroke} /><rect x="86" y="30" width="16" height="26" rx="4" {...stroke} /><rect x="58" y="56" width="16" height="26" rx="4" fill={H} /></>,
  'call-break': <><rect x="30" y="30" width="26" height="36" rx="3" {...stroke} transform="rotate(-14 43 48)" /><rect x="50" y="26" width="26" height="36" rx="3" {...stroke} transform="rotate(-4 63 44)" /><rect x="70" y="26" width="26" height="36" rx="3" {...stroke} transform="rotate(6 83 44)" /><path d="M112 58c0-8 8-12 8-20 0-4-3-6-8-6s-8 2-8 6c0 8 8 12 8 20z" fill={H} /></>,
  chess: <><path d="M44 8h72v72H44z" {...stroke} /><path d="M44 26h72M44 44h72M44 62h72M62 8v72M80 8v72M98 8v72" {...stroke} opacity=".35" /><path d="M80 24c-8 0-12 8-8 14l-4 18h24l-4-18c4-6 0-14-8-14zM66 60h28v8H66z" fill={H} /></>,
  'stack-tower': <><rect x="50" y="64" width="60" height="12" rx="2" {...stroke} /><rect x="56" y="50" width="52" height="12" rx="2" {...stroke} /><rect x="60" y="36" width="44" height="12" rx="2" {...stroke} /><rect x="68" y="22" width="40" height="12" rx="2" fill={H} /></>,
  cribbage: <><rect x="34" y="12" width="92" height="20" rx="4" {...stroke} strokeWidth="1.5" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={44 + i * 10.5} cy="22" r="2" fill={N} opacity=".6" />)}<circle cx="96" cy="22" r="4" fill={H} /><rect x="46" y="40" width="28" height="36" rx="4" transform="rotate(-8 60 58)" {...stroke} /><rect x="84" y="40" width="28" height="36" rx="4" transform="rotate(8 98 58)" {...stroke} /></>,
  'dots-and-boxes': <><path d="M40 20h40v40H40z" stroke="currentColor" strokeWidth="2" opacity=".3" fill="none" /><path d="M40 20h40M40 20v40M80 20v40" {...stroke} /><rect x="42" y="22" width="36" height="36" fill={H} opacity=".5" />{[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <circle key={i + '-' + j} cx={40 + i * 20} cy={20 + j * 20} r="2.6" fill="currentColor" />))}</>,
  hangman: <><circle cx="68" cy="64" r="14" {...stroke} /><circle cx="68" cy="39" r="10" {...stroke} /><path d="M56 29h24M61 28V16h14v12" {...stroke} /><path d="M68 39l10 2-10 2Z" fill={H} />{[0, 1, 2, 3].map((i) => <rect key={i} x={108 + i * 11} y="64" width="8" height="3" rx="1" fill="currentColor" />)}</>,
  'crazy-eights': <><rect x="34" y="26" width="26" height="36" rx="4" transform="rotate(-12 47 44)" {...stroke} /><rect x="58" y="22" width="26" height="36" rx="4" transform="rotate(-4 71 40)" {...stroke} /><rect x="84" y="22" width="26" height="36" rx="4" transform="rotate(6 97 40)" fill={H} /><text x="97" y="48" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1b2230" transform="rotate(6 97 40)">8</text><rect x="112" y="30" width="22" height="32" rx="4" transform="rotate(14 123 46)" {...stroke} strokeWidth="1.5" /></>,
  durak: <><rect x="34" y="44" width="26" height="36" rx="4" transform="rotate(-10 47 62)" {...stroke} /><rect x="68" y="12" width="28" height="38" rx="4" {...stroke} /><rect x="76" y="20" width="28" height="38" rx="4" fill={H} opacity=".9" /><rect x="108" y="28" width="22" height="32" rx="4" {...stroke} strokeWidth="1.5" /></>,
  scopa: <><rect x="36" y="24" width="26" height="38" rx="4" transform="rotate(-8 49 43)" {...stroke} /><rect x="68" y="22" width="26" height="38" rx="4" {...stroke} /><rect x="100" y="24" width="26" height="38" rx="4" transform="rotate(8 113 43)" {...stroke} /><circle cx="81" cy="41" r="7" fill={H} /><circle cx="49" cy="43" r="5" fill={N} opacity=".6" /></>,
  'slap-pile': <><rect x="40" y="20" width="34" height="48" rx="4" transform="rotate(-8 57 44)" {...stroke} /><rect x="70" y="20" width="34" height="48" rx="4" transform="rotate(8 87 44)" fill={H} opacity=".9" /><path d="M112 66c-4-10-4-20 0-26l6 2-2 8 8-2 2 6-6 4 4 8z" {...stroke} /></>,
  blackjack: <><rect x="40" y="22" width="34" height="48" rx="4" transform="rotate(-8 57 46)" {...stroke} /><rect x="76" y="20" width="34" height="48" rx="4" transform="rotate(8 93 44)" {...stroke} /><text x="48" y="48" fontSize="18" fontWeight="700" fill={H}>A</text><text x="86" y="46" fontSize="18" fontWeight="700" fill={N}>K</text></>,
  poker: <><rect x="34" y="40" width="26" height="36" rx="3" transform="rotate(-10 47 58)" {...stroke} /><rect x="58" y="40" width="26" height="36" rx="3" transform="rotate(8 71 58)" {...stroke} /><circle cx="108" cy="30" r="12" fill="none" stroke={H} strokeWidth="3" strokeDasharray="4 3" /><circle cx="122" cy="52" r="9" fill="none" stroke={N} strokeWidth="3" strokeDasharray="3 3" /><path d="M36 22h60" {...stroke} opacity=".5" /></>,
  'world-trip': <><rect x="46" y="18" width="68" height="54" rx="4" {...stroke} /><rect x="60" y="32" width="40" height="26" rx="2" {...stroke} /><circle cx="46" cy="72" r="5" fill={H} /><circle cx="114" cy="18" r="5" fill={N} /><path d="M72 46 L88 40 L82 52 Z" fill={H} /></>,
  ludo: <><path d="M62 6h20v22H62zM82 28h22v20H82zM62 48h20v26H62zM40 28h22v20H40z" {...stroke} /><rect x="66" y="34" width="12" height="12" rx="2" fill={H} /><circle cx="72" cy="14" r="5" fill={N} /><circle cx="94" cy="38" r="5" fill={H} /><circle cx="72" cy="62" r="5" fill={N} /><circle cx="50" cy="38" r="5" fill={H} /></>,
  'taiwanese-mahjong': <><rect x="52" y="22" width="24" height="34" rx="4" {...stroke} /><rect x="80" y="22" width="24" height="34" rx="4" fill={H} /><rect x="108" y="22" width="24" height="34" rx="4" {...stroke} /><circle cx="64" cy="39" r="5" fill="currentColor" /><path d="M88 32h8M88 39h8M88 46h8" stroke="currentColor" strokeWidth="2.5" /><path d="M120 32l-6 14h12z" fill="currentColor" /><rect x="66" y="62" width="24" height="16" rx="4" {...stroke} /><rect x="94" y="62" width="24" height="16" rx="4" {...stroke} /></>,
}

/** A few stable twinkles per game, from its id, so each cover has its own sky without any randomness at render time. */
function sparkles(id: string) {
  let h = 7
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const next = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296)
  return Array.from({ length: 7 }, () => ({ x: 6 + next() * 148, y: 5 + next() * 80, r: 0.6 + next() * 1.3, o: 0.25 + next() * 0.5 }))
}

/** The cover: a lit scene (gradient, glow, floor light, twinkles) behind the game's own drawing, which gets depth from a soft shadow. */
export function Thumbnail({ id }: { id: string }) {
  const uid = useId().replace(/:/g, '')
  const cover = COVERS[id]
  if (cover) {
    const paint = (name: string) => `url(#${uid}-${name})`
    return (
      <svg className="thumb-art thumb-cover" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
        <Defs u={uid} />
        <rect width="160" height="90" fill={`url(#${uid}-bg)`} />
        {cover(uid, paint)}
        <rect width="160" height="90" fill={`url(#${uid}-vig)`} />
      </svg>
    )
  }
  return (
    <svg className="thumb-art" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${uid}g`} cx="50%" cy="38%" r="70%">
          <stop offset="0" stopColor="currentColor" stopOpacity=".34" />
          <stop offset=".6" stopColor="currentColor" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".25" />
        </radialGradient>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill={`url(#${uid}g)`} />
      <rect y="58" width="160" height="32" fill={`url(#${uid}f)`} />
      {sparkles(id).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity={p.o} />)}
      <ellipse cx="80" cy="80" rx="44" ry="5" fill="#000" opacity=".28" />
      <g className="thumb-fg" transform="translate(80 45) scale(1.08) translate(-80 -45)">
        {ART[id] ?? <circle cx="80" cy="45" r="20" {...stroke} />}
      </g>
      <rect width="160" height="90" fill={`url(#${uid}s)`} />
    </svg>
  )
}

export const THUMBNAIL_IDS = Object.keys(ART)
