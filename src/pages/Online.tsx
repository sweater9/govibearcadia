import { Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useT } from '../i18n'
import { TOURNAMENT_GAMES, isTournamentGame } from '../lib/tournament'
import { QuickMatch } from '../components/QuickMatch'
import { ONLINE_GAME_LIST, createRoom, createTournament, gameFromParam, tournamentsEnabled, type OnlineGameId } from '../lib/online'
import { isMatchGame } from '../lib/matchmaking'
import { isRoomCode, normaliseRoomCode } from '../lib/roomcode'

export function Online() {
  const navigate = useNavigate()
  const { t } = useT()
  const [tournaments, setTournaments] = useState(false)
  useEffect(() => {
    void tournamentsEnabled().then(setTournaments)
  }, [])
  async function startTournament(g: string) {
    setError('')
    const made = await createTournament(g)
    if (made) navigate(`/tournament/${made}?g=${g}&c=1`)
    else setError(t('ol.err.down'))
  }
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
      {tournaments ? (
        <section className="online-tournament" aria-label="Tournament">
          <h2>Tournament</h2>
          <p className="text-white/70">Three to eight friends, knockout rounds, every match a private room. Pick a game, then share the link.</p>
          <div className="online-actions">
            <select aria-label="Play the tournament in" value={isTournamentGame(game) ? game : 'connect-four'} onChange={(e) => setGame(e.target.value as OnlineGameId)}>
              {ONLINE_GAME_LIST.filter((g) => TOURNAMENT_GAMES.includes(g.id as never)).map((g) => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
            <button className="secondary-btn" onClick={() => void startTournament(isTournamentGame(game) ? game : 'connect-four')}>Start a tournament</button>
          </div>
        </section>
      ) : null}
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
