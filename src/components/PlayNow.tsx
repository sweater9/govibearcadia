import { ArrowRight, Dices } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ONLINE_GAME_LIST } from '../lib/online'
import { useT } from '../i18n'
import { pickGame, type Company, type Minutes, type Suggestion } from '../lib/pickGame'
import type { GameId, GameMeta, PlayRecord } from '../types'
import './playnow.css'

const TIMES: { value: Minutes; key: 'pn.t2' | 'pn.t5' | 'pn.t15' | 'pn.t30' }[] = [
  { value: 2, key: 'pn.t2' },
  { value: 5, key: 'pn.t5' },
  { value: 15, key: 'pn.t15' },
  { value: 30, key: 'pn.t30' },
]
const KEY = 'govibearcadia.playnow'
const ONLINE_IDS = ONLINE_GAME_LIST.map((g) => g.id) as string[]

function saved(): { minutes: Minutes; company: Company } {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return { minutes: TIMES.some((x) => x.value === v.minutes) ? v.minutes : 5, company: v.company === 'friends' ? 'friends' : 'solo' }
  } catch {
    return { minutes: 5, company: 'solo' }
  }
}

/** One tap to a game that fits the time someone has. The choice is remembered on this device. */
export function PlayNow({ games, history, favorites }: { games: readonly GameMeta[]; history: readonly PlayRecord[]; favorites: readonly GameId[] }) {
  const { t } = useT()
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
    <section className="play-now" aria-label={t('pn.title')}>
      <div className="pn-head">
        <h2>{t('pn.title')}</h2>
        <p>{t('pn.sub')}</p>
      </div>
      <div className="pn-choices">
        <div role="group" aria-label={t('pn.q.time')} className="pn-seg">
          {TIMES.map((tm) => (
            <button key={tm.value} type="button" aria-pressed={want.minutes === tm.value} onClick={() => choose({ ...want, minutes: tm.value })}>
              {t(tm.key)}
            </button>
          ))}
        </div>
        <div role="group" aria-label={t('pn.q.who')} className="pn-seg">
          <button type="button" aria-pressed={!friends} onClick={() => choose({ ...want, company: 'solo' })}>{t('pn.solo')}</button>
          <button type="button" aria-pressed={friends} onClick={() => choose({ ...want, company: 'friends' })}>{t('pn.friend')}</button>
        </div>
      </div>
      {pick === undefined ? (
        <button type="button" className="primary-btn" onClick={() => roll([])}>
          <Dices size={20} strokeWidth={1.5} /> {t('pn.pick')}
        </button>
      ) : game && pick ? (
        <div className="pn-result" role="status">
          <div>
            <strong>{game.title}</strong>
            <small>
              {game.estimated} · {t(`pn.why.${pick.reason}` as const)}
            </small>
          </div>
          <div className="pn-actions">
            <Link className="primary-btn" to={friends ? `/online?g=${game.id}` : `/play/${game.id}`}>
              {friends ? t('pn.room') : t('pn.play')} <ArrowRight size={20} strokeWidth={1.5} />
            </Link>
            <button type="button" className="secondary-btn" onClick={() => roll(skipped)}>
              {t('pn.another')}
            </button>
          </div>
        </div>
      ) : (
        <p role="status">{t('pn.none')}</p>
      )}
    </section>
  )
}
