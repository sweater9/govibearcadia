import { memo } from 'react'
import type { Point } from './rules'

const FACING: Record<string, number> = { '0,-1': 0, '1,0': 90, '0,1': 180, '-1,0': 270 }

/** Draws the snake as one body along its squares, thinner towards the tail, with a head that looks where it goes. */
export const SnakeArt = memo(function SnakeArt({ snake, food, cols, rows, dead }: { snake: Point[]; food: Point | null; cols: number; rows: number; dead: boolean }) {
  const n = snake.length
  const links = snake.slice(1).map((p, i) => ({ a: snake[i], b: p, t: n > 2 ? i / (n - 2) : 0 }))
  const head = snake[0]
  const neck = snake[1]
  const angle = neck ? (FACING[`${head.x - neck.x},${head.y - neck.y}`] ?? 0) : 0
  const line = (l: (typeof links)[number]) => ({ x1: l.a.x + 0.5, y1: l.a.y + 0.5, x2: l.b.x + 0.5, y2: l.b.y + 0.5 })
  const width = (t: number) => 0.8 - t * 0.34
  return (
    <svg className="snake-art" viewBox={`0 0 ${cols} ${rows}`} aria-hidden="true" strokeLinecap="round">
      {food ? (
        <g transform={`translate(${food.x + 0.5} ${food.y + 0.5})`}>
          <circle r=".48" fill="#ff5f7e" opacity=".28" />
          <g className="snake-apple"><path d="M0-.2C-.18-.36-.42-.24-.4.05-.38.3-.18.42 0 .34.18.42.38.3.4.05.42-.24.18-.36 0-.2Z" fill="#ff3f5f" stroke="#8f0f2c" strokeWidth=".05" /><path d="M0-.2Q0-.36.08-.44" stroke="#7a4a24" strokeWidth=".08" fill="none" /><path d="M.06-.32Q.22-.5.36-.4 .26-.24.06-.32Z" fill="#7dff8a" /><ellipse cx="-.18" cy="-.05" rx=".08" ry=".12" fill="#ffd0d8" /></g>
        </g>
      ) : null}
      {[...links].reverse().map((l) => <line key={`o${l.t}`} {...line(l)} stroke="#063024" strokeWidth={width(l.t) + 0.12} />)}
      {[...links].reverse().map((l) => <line key={`b${l.t}`} {...line(l)} stroke={dead ? `hsl(200 14% ${62 - l.t * 18}%)` : `hsl(${88 + l.t * 95} 85% ${60 - l.t * 10}%)`} strokeWidth={width(l.t)} />)}
      {links.map((l) => <circle key={`s${l.t}`} cx={l.b.x + 0.5} cy={l.b.y + 0.5} r={width(l.t) * 0.2} fill="#ffffff70" />)}
      <g transform={`translate(${head.x + 0.5} ${head.y + 0.5}) rotate(${angle})`}>
        {dead ? null : <path className="snake-tongue" d="M0-.4V-.7M0-.68L-.1-.82M0-.68L.1-.82" stroke="#ff4f7a" strokeWidth=".07" fill="none" />}
        <path d="M-.46.2C-.5-.3-.28-.52 0-.52S.5-.3.46.2C.44.44.25.48 0 .48S-.44.44-.46.2Z" fill={dead ? '#a5b4bd' : '#c4f53a'} stroke="#063024" strokeWidth=".07" />
        {dead ? <path d="M-.32-.24l.18.18m0-.18l-.18.18M.14-.24l.18.18m0-.18l-.18.18" stroke="#063024" strokeWidth=".08" /> : <><circle cx="-.23" cy="-.14" r=".17" fill="#fff" /><circle cx=".23" cy="-.14" r=".17" fill="#fff" /><circle cx="-.22" cy="-.19" r=".09" fill="#10151f" /><circle cx=".22" cy="-.19" r=".09" fill="#10151f" /></>}
      </g>
    </svg>)
})
