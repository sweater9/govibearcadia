import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createRandom } from '../lib/rng'
import { levelPace } from '../lib/levels'
import type { GameProps } from '../types'
import './pulse/pulse.css'

const DURATION = 30
const POINTS_PER_HIT = 100
/** The target changes colour with every hit. */
const HUES = [345, 28, 285, 48, 320]
/** Faint echoes on the radar: decoration only, and never in the target's colours. */
const BLIPS = [[12, 22], [27, 71], [38, 14], [63, 80], [74, 24], [88, 60], [18, 48], [82, 86]]

export function PulseTap({ onFinish, seed, level = 1 }: GameProps) {
  const random = useMemo(() => createRandom(seed), [seed])
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(DURATION)
  const [score, setScore] = useState(0)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const scoreRef = useRef(0)

  // The clock only ticks; it never has side effects inside the state updater.
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000)
    return () => clearInterval(timer)
  }, [playing])

  // From level 2 the signal drifts to a new spot if it is not hit in time; the window shrinks with each level.
  useEffect(() => {
    if (!playing || level < 2) return
    const timer = setInterval(() => setPos({ x: 8 + random() * 80, y: 12 + random() * 72 }), 1600 / levelPace(level))
    return () => clearInterval(timer)
  }, [playing, level, random])

  // Finishing is its own effect, so a run is reported exactly once when time reaches zero.
  useEffect(() => {
    if (!playing || time > 0) return
    setPlaying(false)
    onFinish({
      score: scoreRef.current,
      durationMs: DURATION * 1000,
      stats: { hits: scoreRef.current / POINTS_PER_HIT },
    })
  }, [playing, time, onFinish])

  const start = () => {
    scoreRef.current = 0
    setScore(0)
    setTime(DURATION)
    setPlaying(true)
    setPos({ x: 50, y: 50 })
  }

  const hit = () => {
    scoreRef.current += POINTS_PER_HIT
    setScore(scoreRef.current)
    setPos({ x: 8 + random() * 80, y: 12 + random() * 72 })
  }

  return (
    <div className="pulse-game">
      <div className="game-toolbar">
        <div>
          <small>Score</small>
          <strong>{score}</strong>
        </div>
        <div>
          <small>Time</small>
          <strong>{time}s</strong>
        </div>
      </div>
      <div className="pulse-field" data-urgent={(playing && time <= 5) || undefined}>
        <div className="pulse-sweep" aria-hidden="true" />
        {BLIPS.map(([x, y]) => <i key={x} className="pulse-blip" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }} />)}
        {playing ? (
          <button className="target" style={{ left: `${pos.x}%`, top: `${pos.y}%`, '--hue': `${HUES[(score / POINTS_PER_HIT) % HUES.length]}` } as CSSProperties} onClick={hit} aria-label="Tap target">
            <span />
          </button>
        ) : (
          <div className="pulse-start">
            <div className="target preview">
              <span />
            </div>
            <h2>{time === 0 ? 'Run complete' : 'Ready to pulse?'}</h2>
            <p>{time === 0 ? `You scored ${score}.` : 'Hit as many signals as you can in 30 seconds.'}</p>
            <button className="primary-btn" onClick={start}>
              {time === 0 ? 'Play again' : 'Start run'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
