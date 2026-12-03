import { ArrowLeft, Trophy } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ShareButton } from '../components/ShareButton'
import { ONLINE_GAME_LIST, getNick, tournamentSocketUrl, tournamentsEnabled } from '../lib/online'
import { nickName, type Nick } from '../lib/leaderboard'
import { isRoomCode } from '../lib/roomcode'
import { currentMatch, roundName, ready, type Bracket, type Match } from '../lib/tournament'
import { WATCHABLE_GAMES } from '../lib/watch'
import { usePageMeta } from '../lib/pageMeta'
import './tournament.css'

type View = {
  type: 'state'
  game: string
  status: 'lobby' | 'running' | 'done'
  you: number | null
  host: boolean
  min: number
  max: number
  players: { nick: Nick; gone: boolean }[]
  bracket: Bracket | null
  champion: number | null
}

const isView = (v: unknown): v is View => typeof v === 'object' && v !== null && (v as View).type === 'state' && Array.isArray((v as View).players)
const MESSAGES: Record<string, string> = {
  'already-started': 'This tournament has already started.',
  full: 'This tournament is full.',
  'too-few': 'You need at least three players to start.',
  'not-host': 'Only the person who made the tournament can do that.',
  'slow-down': 'Slow down a little.',
}

export function TournamentPage() {
  const { code = '' } = useParams()
  const [params] = useSearchParams()
  const valid = isRoomCode(code)
  const first = useRef(params.get('c') === '1')
  const gameParam = params.get('g')
  const [state, setState] = useState<View | null>(null)
  const [status, setStatus] = useState<'connecting' | 'open' | 'failed' | 'off'>('connecting')
  const [notice, setNotice] = useState('')
  const [confirmLeave, setConfirmLeave] = useState(false)
  const socket = useRef<WebSocket | null>(null)
  usePageMeta('Tournament', 'A knockout tournament for friends.', `/tournament/${code}`)

  useEffect(() => {
    if (!valid) return
    let closed = false
    let retries = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const open = () => {
      const ws = new WebSocket(tournamentSocketUrl(code, gameParam, first.current))
      socket.current = ws
      let everOpen = false
      ws.onopen = () => {
        everOpen = true
        retries = 0
        first.current = false
        setStatus('open')
      }
      ws.onmessage = (e) => {
        try {
          const msg: unknown = JSON.parse(String(e.data))
          if (isView(msg)) setState(msg)
          else if (typeof msg === 'object' && msg !== null && (msg as { type?: string }).type === 'error') setNotice(MESSAGES[(msg as { code?: string }).code ?? ''] ?? 'Something went wrong.')
        } catch {
          /* ignore */
        }
      }
      ws.onclose = () => {
        if (closed) return
        if (!everOpen && retries === 0) {
          void tournamentsEnabled().then((on) => !closed && setStatus(on ? 'failed' : 'off'))
          return
        }
        if (retries++ < 5) timer = setTimeout(open, 1500)
        else setStatus('failed')
      }
    }
    open()
    return () => {
      closed = true
      clearTimeout(timer)
      socket.current?.close()
    }
  }, [code, valid, gameParam])

  const send = useCallback((message: object) => {
    setNotice('')
    if (socket.current?.readyState === WebSocket.OPEN) socket.current.send(JSON.stringify(message))
  }, [])

  const title = ONLINE_GAME_LIST.find((g) => g.id === (state?.game ?? gameParam))?.title ?? 'Tournament'
  const name = (i: number | null) => (i === null || !state?.players[i] ? 'To be decided' : `${nickName(state.players[i].nick)}${state.you === i ? ' (you)' : ''}`)
  const link = `${location.origin}/tournament/${code}`
  const game = state?.game ?? ''

  if (!valid) {
    return (
      <main id="main" className="play-page tournament">
        <p>That tournament code is not valid. Codes have 6 letters and numbers.</p>
        <Link to="/online">Back to online play</Link>
      </main>
    )
  }

  const mine = state?.bracket && state.you !== null ? currentMatch(state.bracket, state.you) : null
  const roomLink = (m: Match, watch: boolean) => `/room/${m.room}?g=${game}&tour=${code}${watch ? '&w=1' : ''}`

  return (
    <main id="main" className="play-page tournament">
      <div className="play-head">
        <Link to="/online" className="back">
          <ArrowLeft />
          Online play
        </Link>
      </div>
      <p className="eyebrow">Tournament</p>
      <h1>{title} tournament</h1>
      <p className="tour-code">
        Code <strong>{code}</strong> <ShareButton text={link} label="Copy invite link" />
      </p>
      <p role="alert" className="online-error">{notice}</p>

      {status === 'connecting' ? <p role="status">Connecting…</p> : null}
      {status === 'off' ? <p>Tournaments are switched off right now. Private rooms still work.</p> : null}
      {status === 'failed' ? (
        <p>
          This tournament does not exist or has expired. <Link to="/online">Start a new one</Link>.
        </p>
      ) : null}

      {state && status !== 'failed' && status !== 'off' ? (
        <>
          {state.status === 'lobby' ? (
            <section aria-label="Players">
              <h2>Players ({state.players.length} of {state.max})</h2>
              <ul className="tour-players">
                {state.players.map((p, i) => <li key={i}>{name(i)}</li>)}
                {state.players.length === 0 ? <li>Nobody has joined yet.</li> : null}
              </ul>
              <div className="online-actions">
                {state.you === null ? (
                  <button className="primary-btn" onClick={() => send({ type: 'join', nick: getNick() })} disabled={state.players.length >= state.max}>Join the tournament</button>
                ) : (
                  <button className="secondary-btn" onClick={() => send({ type: 'leave' })}>Leave</button>
                )}
                {state.host ? (
                  <button className="primary-btn" onClick={() => send({ type: 'start' })} disabled={state.players.length < state.min}>Start the tournament</button>
                ) : null}
              </div>
              <p className="text-white/70">
                {state.host
                  ? state.players.length < state.min
                    ? `Share the link. You need ${state.min - state.players.length} more ${state.min - state.players.length === 1 ? 'player' : 'players'} to start.`
                    : 'Start when everyone is in. Missing places become byes.'
                  : 'The person who made this tournament will start it.'}
              </p>
            </section>
          ) : (
            <>
              {state.champion !== null ? (
                <p className="tour-champion" role="status">
                  <Trophy aria-hidden="true" /> {state.you === state.champion ? 'You won the tournament!' : `${name(state.champion)} won the tournament.`}
                </p>
              ) : null}
              {mine ? (
                <p className="tour-mine">
                  {mine.room ? <Link className="primary-btn" to={roomLink(mine, false)}>Play your match</Link> : <span role="status">Setting up your match…</span>}
                </p>
              ) : state.you !== null && state.status === 'running' && !state.players[state.you].gone ? (
                <p className="text-white/70" role="status">Waiting for your next match.</p>
              ) : null}
              <Rounds bracket={state.bracket!} name={name} you={state.you} host={state.host} watchable={WATCHABLE_GAMES.includes(game)} roomLink={roomLink} onWalkover={(match, winner) => send({ type: 'walkover', match, winner })} />
              {state.you !== null && state.status === 'running' && !state.players[state.you].gone ? (
                confirmLeave ? (
                  <p>
                    Withdraw and give up your matches? <button className="secondary-btn" onClick={() => { send({ type: 'leave' }); setConfirmLeave(false) }}>Yes, withdraw</button>{' '}
                    <button className="secondary-btn" onClick={() => setConfirmLeave(false)}>Stay in</button>
                  </p>
                ) : (
                  <button className="secondary-btn" onClick={() => setConfirmLeave(true)}>Withdraw</button>
                )
              ) : null}
            </>
          )}
        </>
      ) : null}
    </main>
  )
}

function Rounds(props: {
  bracket: Bracket
  name: (i: number | null) => string
  you: number | null
  host: boolean
  watchable: boolean
  roomLink: (m: Match, watch: boolean) => string
  onWalkover: (match: number, winner: 'a' | 'b') => void
}) {
  const { bracket, name } = props
  return (
    <div className="tour-rounds">
      {Array.from({ length: bracket.rounds }, (_, round) => (
        <section key={round} className="tour-round" aria-label={roundName(bracket, round)}>
          <h2>{roundName(bracket, round)}</h2>
          {bracket.matches.filter((m) => m.round === round).map((m) => (
            <article key={m.id} className="tour-match" data-done={m.winner !== null ? '' : undefined} aria-label={`${roundName(bracket, round)} match ${m.slot + 1}`}>
              {(['a', 'b'] as const).map((side) => (
                <p key={side} className="tour-side" data-winner={m.winner !== null && m.winner === m[side] ? '' : undefined} data-loser={m.winner !== null && m.winner !== m[side] ? '' : undefined}>
                  {m[side] === null && m.round === 0 ? 'Bye' : name(m[side])}
                </p>
              ))}
              {m.winner !== null ? (
                <small>{m.how === 'bye' ? 'Bye' : m.how === 'walkover' ? `${name(m.winner)} goes through (walkover)` : `${name(m.winner)} won`}</small>
              ) : ready(m) ? (
                <small className="tour-actions">
                  {m.room ? (
                    <>
                      {props.you === m.a || props.you === m.b ? null : props.watchable ? <Link to={props.roomLink(m, true)}>Watch</Link> : <span>In play</span>}
                    </>
                  ) : (
                    <span>Setting up…</span>
                  )}
                  {props.host ? (
                    <>
                      <button className="secondary-btn" onClick={() => props.onWalkover(m.id, 'a')}>Give it to the first</button>
                      <button className="secondary-btn" onClick={() => props.onWalkover(m.id, 'b')}>Give it to the second</button>
                    </>
                  ) : null}
                </small>
              ) : (
                <small>Waiting for earlier matches</small>
              )}
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}
