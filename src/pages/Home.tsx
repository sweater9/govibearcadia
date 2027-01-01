import { ArrowRight, Ban, CloudOff, Flame, Gift, ShieldCheck } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GameCard } from '../components/GameCard'
import { GameRow } from '../components/GameRow'
import { SHELVES, shelfGames } from '../lib/rows'
import { categories, games } from '../data/games'
import { db, toggleFavorite } from '../lib/db'
import { useT } from '../i18n'
import { PlayNow } from '../components/PlayNow'
import { ONLINE_GAME_LIST } from '../lib/online'
import { dailyChallenge, hoursLeftToday, streakBonus, summarise, today } from '../lib/passport'
import { usePageMeta } from '../lib/pageMeta'
import { InstallPrompt } from '../components/InstallPrompt'
import { recommend } from '../lib/recommend'
import { NewYearBanner } from '../components/NewYearBanner'
import { Thumbnail } from '../components/Thumbnail'
import type { GameId, GameProgress, PlayRecord } from '../types'

const HERO_TILES = [
  { id: 'neon-merge', cat: '#8FA8FF', bg: '#3d2a1e' },
  { id: 'connect-four', cat: '#6FD3E8', bg: '#3c291e' },
  { id: 'pulse-tap', cat: '#d4707c', bg: '#2B1620' },
  { id: 'neon-snake', cat: '#C9A6FF', bg: '#3c2a1e' },
] as const

/** "A, B, C or D." built from the games that really have online rooms, so the sentence cannot go stale. */
const onlineNames = (() => {
  const names = ONLINE_GAME_LIST.map((g) => g.title)
  return `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}.`
})()

export function Home() {
  const { t, tn } = useT()
  usePageMeta(null, null, '/')
  const [favorites, setFavorites] = useState<GameId[]>([])
  const [progress, setProgress] = useState<GameProgress[]>([])
  const [history, setHistory] = useState<PlayRecord[] | null>(null)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const load = useCallback(async () => {
    setFavorites((await db.favorites.toArray()).map((x) => x.gameId))
    setProgress(await db.progress.orderBy('lastPlayed').reverse().toArray())
    setHistory(await db.history.toArray())
  }, [])
  useEffect(() => {
    void load()
  }, [load])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return games.filter(
      (g) =>
        (filter === 'All' || g.category === filter) &&
        (!q || `${g.title} ${g.description} ${g.category}`.toLowerCase().includes(q)),
    )
  }, [filter, query])

  const picks = useMemo(() => (history ? recommend(games, history, favorites, new Date()) : []), [history, favorites])
  const challenge = dailyChallenge(today(), games.filter((g) => g.daily).map((g) => g.id))
  const challengeGame = games.find((g) => g.id === challenge.gameId)!
  const day = today()
  const streak = history ? summarise(history, day).streak.current : 0
  const doneToday = !!history?.some((r) => r.won && r.daily === day)
  // The latest game that still exists: a retired game must not hide this panel.
  const last = progress.find((p) => games.some((g) => g.id === p.gameId))
  const recent = last && games.find((g) => g.id === last.gameId)

  return (
    <main id="main">
      <NewYearBanner />
      <section className="hero">
        <div className="hero-copy">
          <p className="trust">{t('foot.trust')}</p>
          <h1>{t('home.h1')}</h1>
          <p className="lead">{t('home.lead', { n: games.length })}</p>
          <div className="hero-actions">
            <Link className="primary-btn" to={`/play/${recent?.id ?? games[0].id}`}>
              {recent ? t('home.continue') : t('home.start')} <ArrowRight size={20} strokeWidth={1.5} />
            </Link>
            <a className="secondary-btn" href="#library">
              {t('home.explore')}
            </a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          {HERO_TILES.map((t, i) => (
            <div key={t.id} className={`hero-tile hero-tile-${i}`} style={{ '--cat': t.cat, '--cat-bg': t.bg } as React.CSSProperties}>
              <Thumbnail id={t.id} />
            </div>
          ))}
        </div>
      </section>
      <ul className="promise" aria-label={t('promise.label')}>
        <li><Ban size={20} strokeWidth={1.5} /><span><b>{t('promise.ads.t')}</b>{t('promise.ads.d')}</span></li>
        <li><Gift size={20} strokeWidth={1.5} /><span><b>{t('promise.signup.t')}</b>{t('promise.signup.d')}</span></li>
        <li><CloudOff size={20} strokeWidth={1.5} /><span><b>{t('promise.offline.t')}</b>{t('promise.offline.d')}</span></li>
        <li><ShieldCheck size={20} strokeWidth={1.5} /><span><b>{t('promise.own.t')}</b>{t('promise.own.d')}</span></li>
      </ul>
      <div className="install-slot"><InstallPrompt /></div>
      {history ? <PlayNow games={games} history={history} favorites={favorites} /> : null}
      <div className="today">
        <section className="home-daily daily-card" aria-label={t('daily.label')}>
          <div>
            <p className="eyebrow">{t('daily.eyebrow', { day: challenge.day })}</p>
            <h2>{challengeGame.title}</h2>
            {doneToday ? (
              <p><Flame size={16} aria-hidden="true" /> {t('daily.done', { n: streak })}</p>
            ) : streak > 0 ? (
              <p><Flame size={16} aria-hidden="true" /> {t('daily.risk', { n: streak, coins: streakBonus(streak + 1), hours: tn('time.hours', hoursLeftToday()) })}</p>
            ) : (
              <p>{t('daily.fresh')}</p>
            )}
          </div>
          <Link className="primary-btn" to={`/play/${challenge.gameId}?seed=${challenge.seed}&daily=${challenge.day}`}>
            {doneToday ? t('daily.again') : t('daily.start')} <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </section>
        <section className="home-daily" aria-label={t('online.label')}>
          <div>
            <p className="eyebrow">{t('online.eyebrow')}</p>
            <h2>{t('online.h2')}</h2>
            <p>{t('online.blurb', { games: onlineNames })}</p>
          </div>
          <div className="today-links">
            <Link className="secondary-btn" to="/online">
              {t('online.play')} <ArrowRight size={20} strokeWidth={1.5} />
            </Link>
            <Link className="secondary-btn" to="/leaderboard">
              {t('online.boards')}
            </Link>
          </div>
        </section>
      </div>
      {last && recent ? (
        <section className="continue">
          <div>
            <p className="eyebrow">{t('cont.eyebrow')}</p>
            <h2>{recent.title}</h2>
            <p>
              {tn('cont.plays', last.plays)} · {t('cont.best', { score: last.highScore.toLocaleString() })}
            </p>
          </div>
          <Link className="primary-btn" to={`/play/${recent.id}`}>
            {t('cont.jump')} <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </section>
      ) : null}
      <div className="shelves">
        {progress.length ? (
          <GameRow title="Recently played" blurb="Pick up where you left off" games={progress.slice(0, 8).map((p) => games.find((g) => g.id === p.gameId)).filter((g): g is (typeof games)[number] => !!g)} />
        ) : null}
        {SHELVES.map((sh) => (
          <GameRow key={sh.id} title={sh.title} blurb={sh.blurb} games={shelfGames(sh, games)} />
        ))}
      </div>
      {history?.length && picks.length ? (
        <section className="recs" aria-label="Recommended for you">
          <p className="eyebrow">Recommended for you</p>
          <ul>
            {picks.map((p) => (
              <li key={p.gameId}>
                <Link to={`/play/${p.gameId}`}>
                  <strong>{games.find((g) => g.id === p.gameId)?.title}</strong>
                  <small>{p.reason}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section id="library" className="library">
        <div className="section-head">
          <div>
            <p className="eyebrow">{t('lib.eyebrow')}</p>
            <h2>{t('lib.h2')}</h2>
          </div>
          <div className="library-tools">
            <input
              type="search"
              aria-label={t('lib.search')}
              placeholder={t('lib.search')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search"
            />
            <div className="filters">
              {categories.map((x) => (
                <button key={x} className={filter === x ? 'active' : ''} onClick={() => setFilter(x)} aria-pressed={filter === x}>
                  {x} <span className="count">{x === 'All' ? games.length : games.filter((g) => g.category === x).length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        {visible.length ? (
          <div className="game-grid">
            {visible.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                favorite={favorites.includes(game.id)}
                onFavorite={async () => {
                  await toggleFavorite(game.id)
                  await load()
                }}
              />
            ))}
          </div>
        ) : (
          <p className="muted" role="status">
            No games match “{query}”. Try a different word or clear the category filter.
          </p>
        )}
        <p className="phase-note">
          {games.length} games · free, no account, and they work offline once loaded.
        </p>
      </section>
      <section className="versus" aria-label="How GoVibeArcade differs">
        <p className="eyebrow">Why it feels different</p>
        <h2>Built to be played, not to sell ads</h2>
        <div className="versus-grid">
          <div className="versus-us">
            <h3>GoVibeArcade</h3>
            <ul>
              <li>No ads, ever, so nothing interrupts a round</li>
              <li>No account: your scores, coins and streaks stay on your device</li>
              <li>Every game is made and tested by us, nothing reskinned</li>
              <li>Installs like an app and plays offline</li>
              <li>No trackers and no third-party requests</li>
            </ul>
          </div>
          <div className="versus-them">
            <h3>Many free game sites</h3>
            <ul>
              <li>Ads between rounds, and sometimes during play</li>
              <li>Progress sits behind a sign-in</li>
              <li>Thousands of games of uneven quality</li>
              <li>Need a connection for every game</li>
              <li>Third-party ad and analytics networks</li>
            </ul>
          </div>
        </div>
        <p className="muted"><Link to="/about">What we store and what we send</Link></p>
      </section>
    </main>
  )
}
