import { ArrowRight, Dices } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ONLINE_GAME_LIST } from '../lib/online'
import { pickGame, type Company, type Minutes, type Suggestion } from '../lib/pickGame'
import type { GameId, GameMeta, PlayRecord } from '../types'
import './playnow.css'

const TIMES: { value: Minutes; label: string }[] = [
  { value: 2, label: '2 min' },
  { value: 5, label: '5 min' },
  { value: 15, label: '15 min' },
  { value: 30, label: 'A while' },
]
const KEY = 'govibearcadia.playnow'
const ONLINE_IDS = ONLINE_GAME_LIST.map((g) => g.id) as string[]

function saved(): { minutes: Minutes; company: Company } {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return { minutes: TIMES.some((t) => t.value === v.minutes) ? v.minutes : 5, company: v.company === 'friends' ? 'friends' : 'solo' }
  } catch {
    return { minutes: 5, company: 'solo' }
  }
}

/** One tap to a game that fits the time someone has. The choice is remembered on this device. */
export function PlayNow({ games, history, favorites }: { games: readonly GameMeta[]; history: readonly PlayRecord[]; favorites: readonly GameId[] }) {
  const [want, setWant] = useState(saved)
  const [skipped, setSkipped] = useState<GameId[]>([])
  const [pick, setPick] = useState<Suggestion | null | undefined>(undefined)

  const choose = (next: { minutes: Minutes; company: Company }) => {
    setWant(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* remembering is a nicety */
    }
    setSkipped([])
    setPick(undefined)
  }
  const roll = (skip: GameId[]) => {
    let result = pickGame(games, history, favorites, want, ONLINE_IDS, Math.random, skip)
    if (!result && skip.length) {
      skip = [] // everything that fits has been shown: start the list again
      result = pickGame(games, history, favorites, want, ONLINE_IDS, Math.random, skip)
    }
    setSkipped(result ? [...skip, result.gameId] : skip)
    setPick(result)
  }
  const game = pick ? games.find((g) => g.id === pick.gameId) : undefined
  const friends = want.company === 'friends'

  return (
    <section className="play-now" aria-label="Play something now">
      <div className="pn-head">
        <h2>Play something now</h2>
        <p>Tell us how long you have, and we will pick.</p>
      </div>
      <div className="pn-choices">
        <div role="group" aria-label="How long do you have?" className="pn-seg">
          {TIMES.map((t) => (
            <button key={t.value} type="button" aria-pressed={want.minutes === t.value} onClick={() => choose({ ...want, minutes: t.value })}>
              {t.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Who is playing?" className="pn-seg">
          <button type="button" aria-pressed={!friends} onClick={() => choose({ ...want, company: 'solo' })}>Just me</button>
          <button type="button" aria-pressed={friends} onClick={() => choose({ ...want, company: 'friends' })}>With a friend online</button>
        </div>
      </div>
      {pick === undefined ? (
        <button type="button" className="primary-btn" onClick={() => roll([])}>
          <Dices size={20} strokeWidth={1.5} /> Pick a game for me
        </button>
      ) : game && pick ? (
        <div className="pn-result" role="status">
          <div>
            <strong>{game.title}</strong>
            <small>
              {game.estimated} · {pick.reason}
            </small>
          </div>
          <div className="pn-actions">
            <Link className="primary-btn" to={friends ? `/online?g=${game.id}` : `/play/${game.id}`}>
              {friends ? 'Make a room' : 'Play'} <ArrowRight size={20} strokeWidth={1.5} />
            </Link>
            <button type="button" className="secondary-btn" onClick={() => roll(skipped)}>
              Try another
            </button>
          </div>
        </div>
      ) : (
        <p role="status">Nothing fits that yet. Try a different time.</p>
      )}
    </section>
  )
}
