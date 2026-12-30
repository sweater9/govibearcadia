import { memo } from 'react'

// Cars seen from above, driving up the screen. 60 x 100, so they stay the length the rules use.

const Wheels = () => <g fill="#0a0d12"><rect x="3" y="16" width="8" height="18" rx="3" /><rect x="49" y="16" width="8" height="18" rx="3" /><rect x="3" y="66" width="8" height="18" rx="3" /><rect x="49" y="66" width="8" height="18" rx="3" /></g>
const Lights = ({ back = 95 }: { back?: number }) => <g><rect x="11" y="3" width="10" height="5" rx="2" fill="#fff6cf" /><rect x="39" y="3" width="10" height="5" rx="2" fill="#fff6cf" /><rect x="10" y={back - 4} width="12" height="5" rx="2" fill="#ff3b4e" /><rect x="38" y={back - 4} width="12" height="5" rx="2" fill="#ff3b4e" /></g>
const Shade = () => <path d="M10 14Q10 3 22 3h4v94h-6Q9 97 9 88Z" fill="#fff" opacity=".22" />
const GLASS = '#10202f'

/** kind 0 saloon, 1 taxi, 2 van, 3 pick-up. */
export const TrafficCar = memo(function TrafficCar({ kind, tint }: { kind: number; tint: string }) {
  if (kind === 2) return (
    <svg viewBox="0 0 60 100" className="tr-art" aria-hidden="true"><Wheels />
      <rect x="7" y="2" width="46" height="96" rx="9" fill={tint} /><Shade />
      <path d="M12 14h36l-3 12H15Z" fill={GLASS} />
      <rect x="12" y="32" width="36" height="58" rx="4" fill="#fff" opacity=".88" /><path d="M12 46h36M12 60h36M12 74h36" stroke="#0002" strokeWidth="2" /><Lights back={97} />
    </svg>)
  if (kind === 3) return (
    <svg viewBox="0 0 60 100" className="tr-art" aria-hidden="true"><Wheels />
      <rect x="7" y="3" width="46" height="94" rx="11" fill={tint} /><Shade />
      <path d="M13 26h34l-4 10H17Z" fill={GLASS} /><rect x="16" y="37" width="28" height="13" rx="3" fill={tint} /><rect x="16" y="37" width="28" height="13" rx="3" fill="#0003" />
      <rect x="13" y="55" width="34" height="34" rx="3" fill="#1a1f28" /><path d="M19 57v30M26 57v30M34 57v30M41 57v30" stroke="#333c4a" strokeWidth="2" /><Lights />
    </svg>)
  const body = kind === 1 ? '#ffc62e' : tint
  return (
    <svg viewBox="0 0 60 100" className="tr-art" aria-hidden="true"><Wheels />
      <rect x="7" y="3" width="46" height="94" rx="15" fill={body} /><Shade />
      <path d="M13 30Q30 22 47 30l-4 11H17Z" fill={GLASS} /><path d="M17 72h26l4 9Q30 87 13 81Z" fill={GLASS} />
      <path d="M12 38l3 5v24l-3 6ZM48 38l-3 5v24l3 6Z" fill={GLASS} />
      {kind === 1 ? <><path d="M16 46h28v5H16Z" fill="#111" /><path d="M20 46h4v5h-4ZM28 46h4v5h-4ZM36 46h4v5h-4Z" fill="#fff" /><rect x="20" y="55" width="20" height="10" rx="2" fill="#111" /><text x="30" y="63" textAnchor="middle" fontSize="8" fontWeight="800" fill="#ffc62e">TAXI</text></> : null}
      <Lights />
    </svg>)
})

export const PlayerCar = memo(function PlayerCar() {
  return (
    <svg viewBox="0 0 60 100" className="tr-art" aria-hidden="true">
      <g className="tr-beam" fill="#fff3b8"><path d="M16 4 2-70h26Z" /><path d="M44 4 32-70h26Z" /></g>
      <Wheels />
      <path d="M8 30Q8 2 30 2t22 28v54q0 13-13 13H21Q8 97 8 84Z" fill="#22c7ff" /><path d="M12 28Q13 6 28 4v92h-7q-9 0-9-11Z" fill="#fff" opacity=".28" />
      <path d="M25 2h3v95h-3ZM32 2h3v95h-3Z" fill="#fff" opacity=".92" />
      <path d="M14 34Q30 24 46 34l-4 12H18Z" fill={GLASS} /><path d="M18 70h24l3 8Q30 84 15 78Z" fill={GLASS} />
      <path d="M13 41l3 5v20l-3 5ZM47 41l-3 5v20l3 5Z" fill={GLASS} />
      <rect x="5" y="88" width="50" height="7" rx="3" fill="#0b4f78" /><Lights back={97} />
    </svg>)
})

// One screen-high stretch of roadside; two copies are stacked and scrolled, so it never runs out.
const ROADSIDE: [kind: 'tree' | 'bush' | 'sign' | 'house' | 'rock', x: number, y: number][] = [
  ['tree', 62, 6], ['bush', 24, 14], ['tree', 30, 27], ['rock', 74, 31], ['house', 42, 44], ['tree', 78, 57], ['bush', 58, 63], ['tree', 22, 70], ['sign', 84, 78], ['tree', 54, 88], ['bush', 18, 95],
]
export const Roadside = memo(function Roadside({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 100 200" preserveAspectRatio={flip ? 'xMinYMid slice' : 'xMaxYMid slice'} aria-hidden="true">
      <rect width="100" height="200" fill="#1f5b3a" /><path d="M0 0h100v25H0ZM0 50h100v25H0ZM0 100h100v25H0ZM0 150h100v25H0Z" fill="#24673f" />
      <g transform={flip ? 'translate(100 0) scale(-1 1)' : undefined}>
        <rect x="93" width="7" height="200" fill="#c9b78a" />
        {ROADSIDE.map(([kind, x, half], i) => {
          const y = half * 2
          if (kind === 'tree') return <g key={i}><ellipse cx={x + 3} cy={y + 4} rx="13" ry="12" fill="#0004" /><circle cx={x} cy={y} r="12.5" fill="#17492f" /><circle cx={x - 1} cy={y - 2} r="10" fill="#2c8a55" /><circle cx={x - 4} cy={y - 5} r="4.5" fill="#4fb878" /></g>
          if (kind === 'bush') return <g key={i}><circle cx={x} cy={y} r="6" fill="#2c8a55" /><circle cx={x + 7} cy={y + 1} r="5" fill="#267a4b" /><circle cx={x + 2} cy={y - 2} r="1.4" fill="#ff8fb0" /><circle cx={x + 7} cy={y - 1} r="1.4" fill="#ffe08a" /></g>
          if (kind === 'rock') return <path key={i} d={`M${x - 6} ${y + 4}l2-8 7-2 5 6-2 5Z`} fill="#8d98a5" stroke="#5f6974" />
          if (kind === 'sign') return <g key={i}><rect x={x - 1} y={y - 2} width="2" height="10" fill="#cfd6de" /><path d={`M${x} ${y - 10}l7 7-7 7-7-7Z`} fill="#ffc62e" stroke="#111" /></g>
          return <g key={i}><rect x={x - 17} y={y - 12} width="37" height="28" fill="#0003" /><rect x={x - 19} y={y - 15} width="37" height="28" rx="1.5" fill="#b5533c" /><path d={`M${x - 19} ${y - 1}h37`} stroke="#7f3526" strokeWidth="2" /><path d={`M${x - 19} ${y - 8}h37M${x - 19} ${y + 6}h37`} stroke="#0002" /><rect x={x + 6} y={y - 11} width="6" height="6" fill="#6b6f78" /></g>
        })}
      </g>
    </svg>)
})
