import type { Cover } from './boards'

/** Apex Spin: a table tennis table in a dark hall, the ball curling over the net. */
const apexSpin: Cover = (u) => <g>
  <rect width="160" height="90" fill="#16122e" /><rect y="44" width="160" height="46" fill="#5b1f2b" />
  {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={4 + i * 6.8} cy={14 + ((i * 7) % 3) * 6} r="2.6" fill={['#3f6fb0', '#b0566b', '#58a08a', '#8a7ad0'][i % 4]} opacity=".7" />)}
  <rect y="34" width="160" height="11" fill="#0b0f1c" /><path d="M0 34H160M0 45H160" stroke="#ffd166" strokeWidth="1.2" />
  <path d="M30 80h6v10h-6zM124 80h6v10h-6z" fill="#0b0f1c" />
  <path d="M8 78H152V83H8Z" fill="#0c3a6b" /><path d="M46 46H114L152 78H8Z" fill="#1c69b5" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><path d="M80 46V78" stroke="#fff" strokeWidth="1" />
  <path d="M26 52H134V62H26Z" fill="#fff" opacity=".26" /><path d="M26 52H134" stroke="#fff" strokeWidth="2" /><path d="M26 50V63M134 50V63" stroke="#0b0f1c" strokeWidth="2.4" />
  <path d="M44 66Q70 14 112 28" stroke="#ffb13b" strokeWidth="7" strokeLinecap="round" opacity=".28" fill="none" /><path d="M52 54Q76 18 112 28" stroke="#ffd166" strokeWidth="3" strokeLinecap="round" opacity=".7" fill="none" />
  <circle cx="113" cy="28" r="9" fill="#ffd166" opacity=".6" filter={`url(#${u}-glow)`} /><circle cx="113" cy="28" r="5.6" fill="#fff8ec" />
  <g transform="rotate(-28 36 66)"><rect x="33" y="76" width="6.5" height="16" rx="3" fill="#c98a4b" /><circle cx="36" cy="64" r="15" fill="#8f1b26" /><circle cx="36" cy="63" r="14" fill="#e5384a" /><path d="M26 58a12 12 0 0 1 9-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".5" fill="none" /></g>
</g>

/** Solaris Court: a sunny hard court with palms, and a ball off the racket. */
const solarisCourt: Cover = (u) => <g>
  <rect width="160" height="90" fill="#8fd0f0" />
  {[14, 46, 116, 148].map((x) => <g key={x}><path d={`M${x} 32V12`} stroke="#8a5a3a" strokeWidth="2.6" /><path d={`M${x} 12q-9-5-13 2M${x} 12q9-5 13 2M${x} 12q-5-9-11-7M${x} 12q5-9 11-7`} stroke="#2c9a63" strokeWidth="3" strokeLinecap="round" fill="none" /></g>)}
  <rect y="24" width="160" height="16" fill="#244f8f" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={4 + i * 6.2} cy={28 + (i % 2) * 6} r="2" fill={['#ffd166', '#ff9c7a', '#fff', '#8ce0ff'][i % 4]} />)}
  <rect y="38" width="160" height="52" fill="#1f9a7c" /><path d="M48 42H112L150 90H10Z" fill="#2174cf" stroke="#fff" strokeWidth="2" /><path d="M58 42L30 90M102 42L130 90M50 54H110" stroke="#fff" strokeWidth="1.3" />
  <path d="M26 56H134V67H26Z" fill="#12264a" opacity=".4" /><path d="M26 56H134" stroke="#fff" strokeWidth="2.6" />
  <path d="M70 74Q92 30 118 22" stroke="#e8ff5a" strokeWidth="4" strokeLinecap="round" opacity=".55" fill="none" />
  <circle cx="120" cy="21" r="10" fill="#e8ff5a" opacity=".5" filter={`url(#${u}-glow)`} /><circle cx="120" cy="21" r="7" fill="#dcf23c" /><path d="M115 16.500q4 4.5 1 9.500M125 16.500q-4 4.5-1 9.5" stroke="#fff" strokeWidth="1.2" fill="none" />
  <g transform="rotate(32 56 62)"><path d="M56 76V98" stroke="#1b2440" strokeWidth="5" strokeLinecap="round" /><ellipse cx="56" cy="58" rx="14" ry="18" fill="#ffffff40" stroke="#ff6b4a" strokeWidth="4" /><path d="M49 44V72M56 41V75M63 44V72M44 52H68M43 59H69M45 66H67" stroke="#fff" strokeWidth=".9" /></g>
</g>

/** Crown Bowl: a rooftop lane at sunset, pins at the far end wearing a crown above them. */
const crownBowl: Cover = (u) => {
  const pin = (x: number, y: number, s: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0-20c3 0 4 2.5 4 5s-2 4-2 6.500S6-3 6 3 3 12 0 12-6 9-6 3-2-6-2-8.5-4-12.5-4-15-3-20 0-20Z" fill="#fffaf0" stroke="#5a2a4a" strokeWidth=".9" /><path d="M-2.7-10.200H2.700M-2.4-8H2.4" stroke="#e5384a" strokeWidth="1.4" /></g>
  return <g>
    <rect width="160" height="90" fill="#7a1f6b" /><rect y="26" width="160" height="26" fill="#d9605f" /><rect y="40" width="160" height="14" fill="#f2a065" /><circle cx="80" cy="38" r="30" fill="#ffb36b" />
    <path d="M0 52V22H14V34H24V16H38V52ZM122 52V18H136V30H146V12H160V52Z" fill="#35123f" />{[4, 9, 28, 33, 126, 131, 150, 155].map((x, i) => <rect key={x} x={x} y={26 + (i % 3) * 6} width="2.4" height="3" fill="#ffd166" />)}
    <rect y="50" width="160" height="40" fill="#1e1530" /><path d="M62 50H98L132 90H28Z" fill="#c98f58" /><path d="M71 50L54 90M80 50V90M89 50L106 90" stroke="#8a5a30" strokeWidth=".9" /><path d="M62 50L28 90M98 50L132 90" stroke="#5ff0e0" strokeWidth="2.2" />
    {pin(60, 44, 1.25)}{pin(100, 44, 1.25)}{pin(80, 46, 1.5)}
    <path d="M71 18L69 7L75.5 11.5L80 4L84.5 11.5L91 7L89 18Z" fill="#ffd166" stroke="#a86a10" strokeWidth="1.2" strokeLinejoin="round" />
    <ellipse cx="97" cy="86" rx="17" ry="4" fill="#000" opacity=".35" /><circle cx="96" cy="72" r="18" fill="#ff8a3d" opacity=".35" filter={`url(#${u}-glow)`} /><circle cx="96" cy="72" r="14.5" fill="#d9542b" /><circle cx="92" cy="67" r="8" fill="#ff9a5a" opacity=".55" /><circle cx="99" cy="66" r="1.9" fill="#3a1020" /><circle cx="104" cy="68" r="1.9" fill="#3a1020" /><circle cx="100" cy="72" r="1.9" fill="#3a1020" />
  </g>
}

export const SPORTS_COVERS: Record<string, Cover> = { 'apex-spin': apexSpin, 'solaris-court': solarisCourt, 'crown-bowl': crownBowl }
