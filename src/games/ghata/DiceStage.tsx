import { useEffect, useRef, useState } from 'react'
import { playSound } from '../../lib/sound'

type Props = {
  /** The two faces to show: 1, 2, 3 or 6 (a blank face). Null before anything has been rolled. */
  dice: readonly [number, number] | null
  /** Changes with every roll; the dice appear and tumble each time it does (the first value is ignored, so opening a game shows nothing). */
  id: string | number
  /** While true the dice are shown tumbling, for a roll that is about to be drawn. */
  rolling?: boolean
  /** Who rolled, for the little tag under the dice. */
  label?: string
}

const SHOW_MS = 1500

/**
 * Two big dice that tumble across the middle of the board and settle on the roll, then fade. Decorative (aria-hidden): the roll
 * is also written out in the status line. Place it inside the board; it never takes clicks.
 */
export function DiceStage({ dice, id, rolling = false, label }: Props) {
  const [visible, setVisible] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setVisible(true)
    playSound('rattle')
    const t = setTimeout(() => setVisible(false), SHOW_MS)
    return () => clearTimeout(t)
  }, [id])
  if (!dice || !(visible || rolling)) return null
  return (
    <div className="gb-stage" aria-hidden="true" data-rolling={rolling || undefined} key={rolling ? 'rolling' : String(id)}>
      <div className="gb-stage-dice">
        {dice.map((f, i) => (
          <span key={i} className="gb-stage-die" data-n={f} data-blank={f === 6 || undefined} style={{ animationDelay: `${i * 70}ms` }}>
            {f === 6 ? null : Array.from({ length: f }, (_, k) => <i key={k} />)}
          </span>
        ))}
      </div>
      {label && !rolling ? <small>{label}</small> : null}
    </div>
  )
}
