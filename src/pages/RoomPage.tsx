import '../games/morris/morris.css'
import '../components/roomwatch.css'
import { ArrowLeft } from 'lucide-react'
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { NextInvite, PlayElse, ReactionBar, ReactionBubbles, useBubbles, type NextOffer } from '../components/RoomSocial'
import { QrCode } from '../components/QrCode'
import { ShareButton } from '../components/ShareButton'
import { COLS } from '../games/connect4/rules'
import type { View } from '../games/connect4/online'
import { CheckersBoard } from '../games/checkers/Board'
import { interact, legalSteps as legalStepsFor, newGame as newCheckers, type CState } from '../games/checkers/rules'
import { MorrisBoard } from '../games/morris/Board'
import { interact as morrisInteract, millPoints, newGame as newMorris, phase as morrisPhase, removable as morrisRemovable, slideTargets, type MState } from '../games/morris/rules'
import { BattleshipBoard } from '../games/battleship/Board'
import type { View as BattleshipView } from '../games/battleship/rules'
import { TicTacToeBoard } from '../games/tictactoe/Board'
import type { TState } from '../games/tictactoe/rules'
import { netWorth, type State as WorldTripState } from '../games/worldtrip/rules'
import type { WorldTripMessage } from '../games/WorldTripRoom'
import type { GhataMessage } from '../games/GhataRoom'
import { roomSettled } from '../lib/offlineStart'
import { recordPlay } from '../lib/db'
import { ARRIVE_WAIT_MS } from '../lib/matchmaking'
import { ONLINE_GAME_LIST, gameFromParam, getNick, roomSocketUrl, type OnlineGameId } from '../lib/online'
import { REACTIONS } from '../lib/reactions'
import { WATCHABLE_GAMES } from '../lib/watch'
import { isRoomCode } from '../lib/roomcode'

const WorldTripRoom = lazy(() => import('../games/WorldTripRoom'))
const GhataRoom = lazy(() => import('../games/GhataRoom'))

type Connected = boolean[]
/** Connect Four sends its board flat (cells, line, moves); the other games nest it under `board`. */
type Common = Pick<View, 'you' | 'yourColour' | 'turn' | 'winner' | 'draw' | 'round' | 'wins' | 'rematch'>
type StateMessage = Common & { watching?: boolean; watchers?: number } & Partial<Pick<View, 'cells' | 'line' | 'moves'>> & { type: 'state'; connected: Connected; board?: unknown }
type Status = 'connecting' | 'open' | 'reconnecting' | 'failed' | 'replaced' | 'expired'

const RECONNECT_MS = [500, 1000, 2000, 4000]

const movesOf = (v: StateMessage) => v.moves ?? (v.board as { moves?: number } | undefined)?.moves ?? 0

/** Wins pay more the sooner they come; a draw is worth something; a loss nothing. Same shape as each single-player score. */
function scoreOf(game: OnlineGameId, v: StateMessage): number {
  const moves = movesOf(v)
  const won = v.winner === v.you
  if (game === 'tic-tac-toe') return won ? 500 + 100 * (5 - Math.ceil(moves / 2)) : v.draw ? 200 : 0
  if (game === 'battleship') return won ? Math.max(300, 1000 - 6 * moves) : 0
  if (game === 'ghata-bara') return won ? 600 : 0
  if (game === 'world-trip') return Math.max(0, netWorth(v.board as WorldTripState, v.you).worth)
  if (game === 'nine-mens-morris') return won ? Math.max(400, 1000 - 4 * moves) : v.draw ? 300 : 0
  if (game === 'checkers') return won ? Math.max(400, 1000 - 4 * moves) : v.draw ? 300 : 0
  return won ? Math.max(100, 1000 - 30 * Math.ceil(moves / 2)) : v.draw ? 300 : 0
}

const emptyBattleship = {
  you: 0, yourColour: 1, turn: 0, winner: null, draw: false, round: 1, wins: [0, 0], rematch: [false, false],
  board: { phase: 'placing', fleet: [], incoming: [], shots: [], sunk: [], ready: { you: false, opp: false }, left: { you: 5, opp: 5 }, moves: 0, reveal: null },
}

const COLOURS: Record<OnlineGameId, [string, string]> = { 'connect-four': ['red', 'yellow'], 'tic-tac-toe': ['X', 'O'], checkers: ['red', 'white'], 'nine-mens-morris': ['red', 'blue'], battleship: ['first to shoot', 'second to shoot'], 'world-trip': ['Player 1', 'Player 2'], 'ghata-bara': ['Player 1', 'Player 2'] }

function alreadyRecorded(key: string): boolean {
  try {
    const seen = JSON.parse(localStorage.getItem('govibearcadia.rooms') ?? '[]') as string[]
    if (seen.includes(key)) return true
    localStorage.setItem('govibearcadia.rooms', JSON.stringify([...seen.slice(-50), key]))
  } catch {
    /* storage unavailable: worst case a reload records the round again */
  }
  return false
}

export function RoomPage() {
  const { code = '' } = useParams()
  const [params] = useSearchParams()
  const game = gameFromParam(params.get('g'))
  const wantsWatch = params.get('w') === '1'
  const tourParam = params.get('tour')
  const tour = tourParam && isRoomCode(tourParam) ? tourParam : null // set when this room is a tournament match
  const watching = wantsWatch && WATCHABLE_GAMES.includes(game)
  const [picked, setPicked] = useState<number | null>(null)
  const valid = isRoomCode(code)
  const [status, setStatus] = useState<Status>('connecting')
  const [state, setState] = useState<StateMessage | null>(null)
  const [notice, setNotice] = useState('')
  const socket = useRef<WebSocket | null>(null)
  const startedAt = useRef(Date.now())
  const everOpen = useRef(false)
  const { bubbles, add: addBubble } = useBubbles()
  const [offer, setOffer] = useState<NextOffer | null>(null)
  const addBubbleRef = useRef(addBubble)
  addBubbleRef.current = addBubble

  useEffect(() => {
    if (!valid) return
    if (wantsWatch && !watching) return setStatus('failed') // a watch link for a game that cannot be watched must never join as a player
    let closed = false
    let attempt = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const connect = () => {
      const ws = new WebSocket(roomSocketUrl(code, game, location.origin, watching))
      socket.current = ws
      ws.onopen = () => {
        everOpen.current = true
        attempt = 0
        setStatus('open')
        // Opted into the leaderboards on this device: tell the room which nickname to rank a win under.
        const nick = watching ? null : getNick()
        if (nick) ws.send(JSON.stringify({ type: 'nick', ...nick }))
      }
      ws.onmessage = (event) => {
        let msg: { type?: string; code?: string; id?: number; game?: string }
        try {
          msg = JSON.parse(String(event.data))
        } catch {
          return
        }
        if (msg.type === 'state') {
          setState(msg as unknown as StateMessage)
          roomSettled()
        } else if (msg.type === 'react' && typeof msg.id === 'number' && msg.id >= 0 && msg.id < REACTIONS.length) addBubbleRef.current(msg.id, false)
        else if (msg.type === 'next' && typeof msg.code === 'string' && isRoomCode(msg.code) && typeof msg.game === 'string') setOffer({ code: msg.code, game: msg.game })
        else if (msg.type === 'error') setNotice(msg.code === 'not-your-turn' ? 'Wait for your turn.' : msg.code === 'illegal-move' ? (game === 'connect-four' ? 'That column is full.' : 'That move is not allowed.') : msg.code === 'slow-down' ? 'Slow down a little.' : msg.code === 'wrong-phase' ? 'Not yet.' : '')
      }
      ws.onclose = (event) => {
        if (closed) return
        if (event.code === 4000) return setStatus('replaced')
        if (event.code === 1000 && event.reason === 'room expired') return setStatus('expired')
        roomSettled()
        if (!everOpen.current) return setStatus('failed') // never got in: full, expired or offline
        setStatus('reconnecting')
        timer = setTimeout(connect, RECONNECT_MS[Math.min(attempt++, RECONNECT_MS.length - 1)])
      }
    }
    connect()
    return () => {
      closed = true
      clearTimeout(timer)
      socket.current?.close(1000)
    }
  }, [code, valid, game, watching, wantsWatch])

  // Record each finished round once on this device.
  useEffect(() => {
    if (!state || state.turn !== null) return
    if (state.winner === null && !state.draw) return
    if ((state as { playing?: boolean }).playing === false || state.watching) return // a spectator has no result to record
    if (alreadyRecorded(`${code}:${state.round}`)) return
    void recordPlay(game, {
      score: scoreOf(game, state),
      durationMs: Date.now() - startedAt.current,
      won: state.winner === state.you,
      stats: { online: 1, moves: movesOf(state), outcome: state.winner === null ? 0 : state.winner === state.you ? 1 : -1 },
    })
    startedAt.current = Date.now()
  }, [state, code, game])

  const send = useCallback((message: object) => {
    if (socket.current?.readyState === WebSocket.OPEN) socket.current.send(JSON.stringify(message))
  }, [])

  const you = state?.you
  const opp = you === undefined ? undefined : ((1 - you) as 0 | 1)
  const oppHere = state && opp !== undefined ? (watching ? state.connected[0] && state.connected[1] : state.connected[opp]) : false
  // A quick-match room whose opponent has not arrived after 15 seconds offers to look for someone else.
  const quick = params.get('q') === '1'
  const [noShow, setNoShow] = useState(false)
  useEffect(() => {
    setNoShow(false)
    if (!quick || !state || oppHere) return
    const t = setTimeout(() => setNoShow(true), ARRIVE_WAIT_MS)
    return () => clearTimeout(t)
  }, [quick, !!state, oppHere]) // eslint-disable-line react-hooks/exhaustive-deps
  const [away, setAway] = useState(false)
  useEffect(() => {
    setAway(false)
    if (!state || oppHere) return
    const t = setTimeout(() => setAway(true), 30_000)
    return () => clearTimeout(t)
  }, [!!state, oppHere]) // eslint-disable-line react-hooks/exhaustive-deps

  const battleship = (game === 'battleship' && state?.board ? state : emptyBattleship) as unknown as BattleshipView
  const checkers = (game === 'checkers' && state?.board ? (state.board as CState) : newCheckers()) as CState
  const targets = new Set<number>()
  if (game === 'checkers' && state && !watching && state.turn === state.you) {
    const from = checkers.chain ?? picked
    if (from !== null) for (const m of legalStepsFor(checkers)) if (m.from === from) targets.add(m.to)
  }

  const morris = (game === 'nine-mens-morris' && state?.board ? (state.board as MState) : newMorris()) as MState
  const morrisYou = (state?.yourColour ?? 1) as 1 | 2
  const morrisTurn = !watching && !!state && state.turn === state.you && !state.draw
  const morrisTargets = morrisTurn ? slideTargets(morris, picked) : new Set<number>()
  const morrisTake = new Set(morrisTurn && morrisPhase(morris) === 'remove' ? morrisRemovable(morris) : [])

  if (!valid) return <Navigate to="/online" replace />

  const over = !!state && state.turn === null
  const myTurn = !watching && !!state && state.turn === state.you
  const link = `${location.origin}/room/${code}?g=${game}`
  const watchLink = `${link}&w=1`
  const colourName = (colour: number) => COLOURS[game][colour - 1]
  const seatColour = (seat: number) => (state ? (seat === state.you ? state.yourColour : 3 - state.yourColour) : 1)
  const title = ONLINE_GAME_LIST.find((g) => g.id === game)!.title

  const headline =
    status === 'failed'
      ? 'Could not join this room'
      : status === 'expired'
        ? 'This room expired'
        : status === 'replaced'
        ? 'This room was opened in another tab'
        : !state
          ? 'Connecting…'
          : watching && over
            ? state.draw
              ? 'Draw'
              : `${colourName(seatColour(state.winner ?? 0))} wins`
          : watching
            ? !oppHere
              ? 'Waiting for the players…'
              : `${colourName(seatColour(state.turn ?? 0))} to move`
          : over
            ? state.draw
              ? 'Draw'
              : state.winner === state.you
                ? 'You win!'
                : 'You lose'
            : !oppHere
              ? 'Waiting for your friend…'
              : game === 'battleship' && battleship.board.phase === 'placing'
                ? battleship.board.ready.you
                  ? 'Waiting for your friend…'
                  : 'Place your fleet'
                : myTurn
                ? 'Your move'
                : "Friend's move"

  return (
    <main id="main" className="play-page">
      <div className="play-head">
        <Link to={tour ? `/tournament/${tour}` : '/online'} className="back">
          <ArrowLeft />
          {tour ? 'Back to the tournament' : 'Leave room'}
        </Link>
      </div>
      <div className="play-title room-title">
        <p className="eyebrow">{watching ? 'Watching a room' : tour ? 'Tournament match' : 'Private room'}</p>
        <h1 aria-label={`Room ${code}`}>{code}</h1>
        {watching || tour ? null : <ShareButton text={link} label="Copy invite link" />}
      </div>
      <section className="game-shell" aria-label={`Online ${title}`}>
        {status === 'failed' || status === 'expired' ? (
          <div className="game-over">
            <h3>{headline}</h3>
            <p>{status === 'expired' ? 'Rooms close after two hours without a move. Make a new one to keep playing.' : wantsWatch ? 'This room cannot be watched. It may not exist yet, may be a different game, or may already have ten watchers.' : 'The room may be full, may have expired, may be a different game (check you picked the same one as your friend), or online play may be unavailable.'}</p>
            <Link className="primary-btn" to="/online">
              Back to rooms
            </Link>
          </div>
        ) : (
          game === 'ghata-bara' ? (
            <Suspense fallback={<p>Loading the room…</p>}><GhataRoom state={state as unknown as GhataMessage | null} reconnecting={status === 'reconnecting'} notice={notice} send={send} /></Suspense>
          ) : game === 'world-trip' ? (
            <Suspense fallback={<p>Loading the room…</p>}><WorldTripRoom state={state as unknown as WorldTripMessage | null} reconnecting={status === 'reconnecting'} notice={notice} send={send} /></Suspense>
          ) : <div className={game === 'connect-four' ? 'c4' : game === 'tic-tac-toe' ? 'ttt' : game === 'battleship' ? 'bs' : game === 'nine-mens-morris' ? 'nm' : 'ck'}>
            <div className="game-toolbar c4-bar">
              <div>
                <small>Status</small>
                <strong className="c4-status" aria-live="polite">
                  {status === 'reconnecting' ? 'Reconnecting…' : headline}
                </strong>
              </div>
              {state ? (
                <div>
                  <small>Score</small>
                  <strong aria-label="Score">
                    {state.wins[state.you]} – {state.wins[1 - state.you]}
                  </strong>
                </div>
              ) : null}
            </div>
            {game === 'connect-four' ? (
              <div className="c4-board" data-over={over} data-thinking={!!state && !over && !myTurn}>
                <div className="c4-grid" aria-hidden="true">
                  {(state?.cells ?? Array(42).fill(0)).map((p, i) => (
                    <div key={i} className="c4-cell" data-r={Math.floor(i / COLS)} data-c={i % COLS} data-p={state ? (p === 0 ? 0 : p) : 0} data-win={state?.line?.includes(i) ? 'true' : undefined} />
                  ))}
                </div>
                <div className="c4-cols">
                  {Array.from({ length: COLS }, (_, c) => (
                    <button key={c} data-col={c} aria-label={`Drop in column ${c + 1}`} disabled={!myTurn || over || !oppHere} onClick={() => send({ type: 'move', col: c })} />
                  ))}
                </div>
              </div>
            ) : game === 'tic-tac-toe' ? (
              <TicTacToeBoard
                cells={(state?.board as TState | undefined)?.cells ?? Array(9).fill(0)}
                line={(state?.board as TState | undefined)?.line ?? null}
                disabled={!myTurn || over || !oppHere}
                onCell={(cell) => send({ type: 'move', cell })}
              />
            ) : game === 'battleship' ? (
              <BattleshipBoard
                view={battleship}
                canFire={myTurn && !over && oppHere && battleship.board.phase === 'battle'}
                canPlace={battleship.board.phase === 'placing' && !battleship.board.ready.you}
                onFire={(cell) => send({ type: 'move', cell })}
                onShuffle={() => send({ type: 'shuffle' })}
                onReady={() => send({ type: 'ready' })}
              />
            ) : game === 'nine-mens-morris' ? (
              <MorrisBoard
                cells={morris.cells}
                selected={morrisTurn ? picked : null}
                targets={morrisTargets}
                removable={morrisTake}
                mills={millPoints(morris.cells)}
                names={['red', 'blue']}
                disabled={!morrisTurn || over || !oppHere}
                onPoint={(p) => {
                  const r = morrisInteract(morris, morrisYou, picked, p)
                  setPicked(r.select)
                  if (r.ply) send({ type: 'move', ...(r.ply.type === 'remove' ? { at: r.ply.at } : r.ply.type === 'slide' ? { from: r.ply.from, to: r.ply.to } : { to: r.ply.to }) })
                }}
              />
            ) : (
              <CheckersBoard
                cells={checkers.cells}
                selected={myTurn ? (checkers.chain ?? picked) : null}
                targets={targets}
                flip={state?.yourColour === 2}
                disabled={!myTurn || over || !oppHere}
                onSquare={(i) => {
                  const r = interact(checkers, state?.yourColour ?? 1, myTurn ? (checkers.chain ?? picked) : null, i)
                  setPicked(r.select)
                  if (r.move) send({ type: 'move', from: r.move.from, to: r.move.to })
                }}
              />
            )}
            <p className="game-help" role="status">
              {watching ? 'You are watching. Moves appear as they are played.' : notice || (state ? `You are ${COLOURS[game][state.yourColour - 1]}.${oppHere ? '' : away ? ' Your friend has been gone a while. You can keep waiting, share the link again, or leave the room.' : ' Share the code or link so your friend can join.'}` : '')}
            </p>
            {quick && noShow && !oppHere && !over ? (
              <p>
                Your opponent has not arrived yet. <Link className="secondary-btn" to={`/online?g=${game}&find=1`}>Find another opponent</Link>
              </p>
            ) : null}
            {over && !watching ? (
              <div className="game-over">
                <h3>{headline}</h3>
                {tour && !state.draw ? (
                  <Link className="primary-btn" to={`/tournament/${tour}`}>Back to the bracket</Link>
                ) : (
                <button className="primary-btn" onClick={() => send({ type: 'rematch' })} disabled={state.rematch[state.you]}>
                  {state.rematch[state.you] ? 'Waiting for your friend…' : state.rematch[1 - state.you] ? 'Accept rematch' : tour ? 'Drawn: play it again' : 'Rematch'}
                </button>
                )}
              </div>
            ) : null}
          </div>
        )}
      </section>
      {offer ? <NextInvite offer={offer} onDismiss={() => setOffer(null)} /> : null}
      {status === 'open' && state && !watching ? (
        <>
          <ReactionBubbles bubbles={bubbles} />
          <ReactionBar
            onSend={(id) => {
              addBubble(id, true)
              send({ type: 'react', id })
            }}
          />
          {over && !tour ? <PlayElse current={game} onOffer={(c, g) => send({ type: 'next', code: c, game: g })} /> : null}
        </>
      ) : null}
      {!watching && !tour && WATCHABLE_GAMES.includes(game) ? (
        <p className="watch-invite">
          <ShareButton text={watchLink} label="Copy watch link" />
          <small>{state?.watchers ? `${state.watchers} watching.` : 'Anyone with this link can watch, but not play.'}</small>
        </p>
      ) : null}
      {watching || tour ? null : (
        <details className="qr-more">
          <summary>Show QR code</summary>
          <QrCode text={link} label={`QR code that opens room ${code}`} />
          <small>A friend nearby can point their phone camera at this to join.</small>
        </details>
      )}
    </main>
  )
}
