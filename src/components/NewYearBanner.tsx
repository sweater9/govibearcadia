import { useEffect, useState } from 'react'
import { isNewYear2027 } from '../lib/newYear'

const BURSTS = [[42, 34, 24, '#ffd36a'], [98, 24, 15, '#6fd3ff'], [142, 46, 17, '#ff7fa8']] as const

function Fireworks() {
  return (
    <svg viewBox="0 0 180 72" aria-hidden="true">
      {BURSTS.map(([x, y, r, colour]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="ny-burst" stroke={colour} fill={colour} strokeWidth="2" strokeLinecap="round">
            {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 ${-r * 0.35}V${-r * 0.75}`} /><circle cy={-r} r="1.6" stroke="none" /></g>)}
          </g>
        </g>
      ))}
    </svg>
  )
}

/** A one-day greeting on the home page. It appears and leaves by itself at midnight, even if the page stays open. */
export function NewYearBanner() {
  const [show, setShow] = useState(() => isNewYear2027(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setShow(isNewYear2027(new Date())), 15_000)
    return () => clearInterval(timer)
  }, [])
  if (!show) return null
  return (
    <div className="ny-banner" role="note" lang="en">
      <Fireworks />
      <p>Happy New Year <b>2027</b></p>
      <Fireworks />
    </div>
  )
}
