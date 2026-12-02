import { Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useT } from '../i18n'
import { QuickMatch } from '../components/QuickMatch'
import { ONLINE_GAME_LIST, createRoom, gameFromParam, type OnlineGameId } from '../lib/online'
import { isMatchGame } from '../lib/matchmaking'
import { isRoomCode, normaliseRoomCode } from '../lib/roomcode'

export function Online() {
  const navigate = useNavigate()
  const { t } = useT()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [params] = useSearchParams()
  const [game, setGame] = useState<OnlineGameId>(() => gameFromParam(params.get('g')))
  const autoFind = params.get('find') === '1'

  const create = async () => {
    setBusy(true)
    setError('')
    const made = await createRoom()
    setBusy(false)
    if (made) navigate(`/room/${made}?g=${game}`)
    else setError(t('ol.err.down'))
  }
  const join = () => {
    const c = normaliseRoomCode(code)
    if (!isRoomCode(c)) return setError(t('ol.err.code'))
    navigate(`/room/${c}?g=${game}`)
  }

  return (
    <main id="main" className="online">
      <p className="eyebrow">{t('ol.eyebrow')}</p>
      <h1>
        <Users size={30} /> {t('ol.h1')}
      </h1>
      <p className="text-white/70">{t('ol.lead')}</p>
      <label className="online-game">
        {t('ol.game')}
        <select aria-label={t('ol.game')} value={game} onChange={(e) => setGame(e.target.value as OnlineGameId)}>
          {ONLINE_GAME_LIST.map((g) => (
            <option key={g.id} value={g.id}>
              {g.title}
            </option>
          ))}
        </select>
      </label>
      {isMatchGame(game) ? (
        <QuickMatch key={`${game}`} game={game} onInvite={() => void create()} autoStart={autoFind} />
      ) : (
        <p className="text-white/55">{t('ol.quick')} {game === 'world-trip' ? t('ol.quick.wt') : game === 'ghata-bara' ? t('ol.quick.gb') : ''}</p>
      )}
      <div className="online-actions">
        <button className="primary-btn" onClick={() => void create()} disabled={busy}>
          {t('ol.create')}
        </button>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            join()
          }}
        >
          <input aria-label={t('ol.code')} placeholder={t('ol.code')} value={code} maxLength={9} autoCapitalize="characters" autoComplete="off" onChange={(e) => setCode(e.target.value)} />
          <button className="secondary-btn" type="submit">
            {t('ol.join')}
          </button>
        </form>
      </div>
      <p role="alert" className="online-error">
        {error}
      </p>
      <p className="text-white/70">
        {t('ol.win.a')} <Link to="/leaderboard">{t('ol.win.b')}</Link>.
      </p>
      <p className="text-white/55">{t('ol.fine')}</p>
    </main>
  )
}
