import { Pause, Play } from 'lucide-react'
import { Panel } from './Panel'
import './kit.css'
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

/** The same card as a panel of its own, for games that use the shared `Panel`. */
export function PausedPanel({ onResume }: { onResume: () => void }) {
  return (
    <Panel title="Paused" className="kit-paused">
      <span>Your run is waiting for you.</span>
      <button type="button" className="primary-btn" autoFocus onClick={onResume}>Carry on</button>
    </Panel>
  )
}
