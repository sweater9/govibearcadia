import { Pause, Play } from 'lucide-react'
import './pause.css'

export function PauseButton({ paused, disabled, onToggle }: { paused: boolean; disabled: boolean; onToggle: () => void }) {
  return (
    <button type="button" className="kit-pause" aria-label={paused ? 'Resume' : 'Pause'} disabled={disabled} onClick={onToggle}>
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  )
}

/** What the card over the board says while a game is paused. */
export function PausedCard({ onResume }: { onResume: () => void }) {
  return (
    <>
      <strong>Paused</strong>
      <span>Your run is waiting for you.</span>
      <button type="button" className="primary-btn" autoFocus onClick={onResume}>Carry on</button>
    </>
  )
}
