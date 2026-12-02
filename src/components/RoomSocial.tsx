import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ONLINE_GAME_LIST, createRoom } from '../lib/online'
import { REACTIONS, REACTION_LABELS } from '../lib/reactions'
import './roomsocial.css'

export type Bubble = { key: number; emoji: string; mine: boolean }
export type NextOffer = { code: string; game: string }

/** Six preset reactions. Pressing one sends its index; a bubble for it floats up here and on the other screen. */
export function ReactionBar({ onSend }: { onSend: (id: number) => void }) {
  return (
    <div className="rx-bar" role="group" aria-label="Send a reaction">
      {REACTIONS.map((emoji, id) => (
        <button key={id} type="button" aria-label={REACTION_LABELS[id]} onClick={() => onSend(id)}>
          {emoji}
        </button>
      ))}
    </div>
  )
}

/** Bubbles that float up for a couple of seconds, announced politely for screen readers. */
export function ReactionBubbles({ bubbles }: { bubbles: readonly Bubble[] }) {
  return (
    <div className="rx-float" role="status" aria-live="polite">
      {bubbles.map((b) => (
        <span key={b.key} className="rx-bubble" data-mine={b.mine || undefined}>
          <span aria-hidden="true">{b.emoji}</span>
          <span className="sr-only">{b.mine ? 'You reacted' : 'Your friend reacted'}: {b.emoji}</span>
        </span>
      ))}
    </div>
  )
}

/** Keeps the live bubbles; each one clears itself after 2.5 seconds. */
export function useBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const add = (id: number, mine: boolean) => {
    const key = Date.now() + Math.random()
    setBubbles((b) => [...b.slice(-5), { key, emoji: REACTIONS[id], mine }])
    setTimeout(() => setBubbles((b) => b.filter((x) => x.key !== key)), 2500)
  }
  return { bubbles, add }
}

/** After a match: pick another online game, open a new room for it, and tell the friend where to find it. */
export function PlayElse({ current, onOffer }: { current: string; onOffer: (code: string, game: string) => void }) {
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const go = async (game: string) => {
    setBusy(game)
    setError('')
    const code = await createRoom()
    if (!code) {
      setBusy('')
      return setError('Could not open a new room right now.')
    }
    onOffer(code, game)
    // Give the offer a moment to leave before this screen moves on to the new room.
    setTimeout(() => location.assign(`/room/${code}?g=${game}`), 250)
  }
  return (
    <details className="rx-else">
      <summary>Play a different game together</summary>
      <p>Your friend gets an invite to the new room.</p>
      <div className="rx-games">
        {ONLINE_GAME_LIST.filter((g) => g.id !== current).map((g) => (
          <button key={g.id} type="button" className="secondary-btn" disabled={!!busy} onClick={() => void go(g.id)}>
            {busy === g.id ? 'Opening…' : g.title}
          </button>
        ))}
      </div>
      {error ? <p role="alert">{error}</p> : null}
    </details>
  )
}

/** What your friend sent: a link into the new room. */
export function NextInvite({ offer, onDismiss }: { offer: NextOffer; onDismiss: () => void }) {
  const title = ONLINE_GAME_LIST.find((g) => g.id === offer.game)?.title ?? 'a game'
  return (
    <div className="rx-invite" role="status">
      <span>Your friend wants to play {title}.</span>
      <Link className="primary-btn" to={`/room/${offer.code}?g=${offer.game}`} onClick={onDismiss}>
        Join
      </Link>
      <button type="button" className="secondary-btn" onClick={onDismiss}>
        Not now
      </button>
    </div>
  )
}
