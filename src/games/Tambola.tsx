import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { createRandom } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { Panel } from './kit/Panel'
import { PRIZES, board, call, calledSet, claim, computerClaims, lastCall, mark, newGame, scoreFor, type Prize, type TState } from './tambola/rules'
import './kit/kit.css'
import './tambola/tambola.css'

const SPEEDS = [
  { name: 'Slow', ms: 5000 },
  { name: 'Normal', ms: 3500 },
  { name: 'Fast', ms: 2200 },
]
/** How long the computer players take to notice a prize, so a quick person can beat them to it. */
const COMPUTER_DELAY = 1400

const say = (text: string) => {
  try {
    if (typeof speechSynthesis === 'undefined') return
    speechSynthesis.cancel()
    speechSynthesis.speak(new SpeechSynthesisUtterance(text))
  } catch {
    // Reading aloud is optional; some browsers have no voices.
  }
}
const spoken = (n: number) => (n < 10 ? `Single number ${n}` : `${String(n).split('').join(' ')}, ${n}`)

export function Tambola({ onFinish, seed }: GameProps) {
  const [base] = useState(() => seed ?? String(createRandom()()).slice(2))
  const [round, setRound] = useState(0)
  const [mode, setMode] = useState<'menu' | 'play' | 'caller'>('menu')
  const [game, setGameState] = useState<TState>(() => newGame(base))
  const current = useRef(game)
  const [speed, setSpeed] = useState(1)
  const [paused, setPaused] = useState(false)
  const [voice, setVoice] = useState(false)
  const [autoMark, setAutoMark] = useState(false)
  const [news, setNews] = useState<string>('')
  const run = useReport(onFinish)

  const apply = useCallback(
    (next: TState) => {
      if (next === current.current) return
      current.current = next
      setGameState(next)
      if (next.over && mode === 'play') {
        const mine = next.seats[0].points
        const top = Math.max(...next.seats.slice(1).map((p) => p.points))
        run.report({ score: scoreFor(next), won: mine > top, stats: { prizes: Object.values(next.claimed).filter((s) => s === 0).length, bogeys: next.seats[0].bogeys, called: next.called } })
      }
    },
    [mode, run],
  )

  const fresh = (m: 'play' | 'caller', r = round + 1) => {
    const g = newGame(r === 0 ? base : `${base}-${r}`)
    current.current = g
    setGameState(g)
    setRound(r)
    setPaused(m === 'caller')
    setNews('')
    setMode(m)
    run.start()
  }

  const next = useCallback(() => {
    const g = call(current.current)
    const n = lastCall(g)
    if (voice && n !== null && g !== current.current) say(spoken(n))
    if (n !== null && g !== current.current) playSound('tap')
    apply(autoMark && n !== null ? mark(g, 0, n) : g)
  }, [apply, voice, autoMark])

  // The caller.
  useEffect(() => {
    if (mode === 'menu' || paused || game.over) return
    const t = setTimeout(next, game.called === 0 ? 900 : SPEEDS[speed].ms)
    return () => clearTimeout(t)
  }, [mode, paused, game.over, game.called, speed, next])

  // Computer players claim what they have earned, after a moment.
  useEffect(() => {
    if (mode !== 'play' || game.over) return
    const t = setTimeout(() => {
      let g = current.current
      for (let seat = 1; seat < g.seats.length; seat++) {
        for (const prize of computerClaims(g, seat)) {
          const r = claim(g, seat, prize)
          if (r.ok) {
            playSound('bad')
            g = r.state
            setNews(`${g.seats[seat].name} claimed ${PRIZES.find((p) => p.id === prize)!.name}`)
          }
        }
      }
      apply(g)
    }, COMPUTER_DELAY)
    return () => clearTimeout(t)
  }, [mode, game.called, game.over, apply])

  const tryClaim = (prize: Prize) => {
    const r = claim(current.current, 0, prize)
    const name = PRIZES.find((p) => p.id === prize)!.name
    setNews(r.ok ? `You claimed ${name}!` : `Not yet: that ${name} claim was a bogey, minus 15`)
    playSound(r.ok ? 'coin' : 'bad')
    apply(r.state)
  }

  const called = calledSet(game)
  const last = lastCall(game)
  const me = game.seats[0]

  if (mode === 'menu')
    return (
      <div className="tb">
        <div className="tb-menu">
          <div className="tb-ball tb-hero" aria-hidden="true">
            <span>90</span>
          </div>
          <strong>Tambola</strong>
          <p>The housie number game. Mark the numbers on your ticket as they are called and be first to claim each prize.</p>
          <div className="kit-row">
            <button type="button" className="primary-btn" onClick={() => fresh('play', round)}>
              Play with the computer
            </button>
            <button type="button" className="secondary-btn" onClick={() => fresh('caller', round)}>
              Call for a family game
            </button>
          </div>
          <span className="tb-small">Calling for a family game turns this screen into the caller and number board, for players with their own paper tickets.</span>
        </div>
      </div>
    )

  const controls = (
    <div className="kit-tools tb-tools">
      <button type="button" onClick={() => setPaused(!paused)} disabled={game.over} aria-label={paused ? 'Resume calling' : 'Pause calling'}>
        {paused ? <Play size={15} /> : <Pause size={15} />}
        {paused ? 'Resume' : 'Pause'}
      </button>
      <select aria-label="Calling speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
        {SPEEDS.map((s, i) => (
          <option key={s.name} value={i}>
            {s.name}
          </option>
        ))}
      </select>
      <button type="button" aria-pressed={voice} onClick={() => setVoice(!voice)} aria-label={voice ? 'Stop reading numbers aloud' : 'Read numbers aloud'}>
        {voice ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </button>
    </div>
  )

  if (mode === 'caller')
    return (
      <div className="tb tb-caller">
        <div className="game-toolbar kit-toolbar">
          <div>
            <small>Called</small>
            <strong>{game.called} of 90</strong>
          </div>
          {controls}
        </div>
        <div className="tb-stage">
          <div className="tb-ball tb-big" key={last ?? 0} aria-live="assertive" data-testid="tb-last">
            <span>{last ?? '–'}</span>
          </div>
          <div className="tb-board" aria-label="Number board">
            {board(game).map((b) => (
              <span key={b.n} data-called={b.called || undefined} data-last={b.n === last || undefined}>
                {b.n}
              </span>
            ))}
          </div>
        </div>
        <div className="kit-row tb-call-row">
          <button type="button" className="primary-btn" onClick={next} disabled={game.over}>
            Call next number
          </button>
          <button type="button" className="kit-btn" onClick={() => fresh('caller')}>
            New game
          </button>
          <button type="button" className="kit-btn" onClick={() => setMode('menu')}>
            Menu
          </button>
        </div>
        {game.over ? <p className="tb-news">All 90 numbers called.</p> : null}
      </div>
    )

  return (
    <div className="tb">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Score</small>
          <strong data-testid="tb-score">{me.points}</strong>
        </div>
        <div>
          <small>Called</small>
          <strong>{game.called}</strong>
        </div>
        {controls}
      </div>
      <div className="tb-play">
        <div className="tb-top">
          <div className="tb-ball" key={last ?? 0} aria-live="polite" data-testid="tb-last">
            <span>{last ?? '–'}</span>
          </div>
          <div className="tb-recent" aria-label="Recent numbers">
            {game.draw.slice(Math.max(0, game.called - 7), Math.max(0, game.called - 1)).reverse().map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <label className="tb-auto">
            <input type="checkbox" checked={autoMark} onChange={(e) => setAutoMark(e.target.checked)} /> Auto-mark
          </label>
        </div>
        <div className="tb-ticket" role="group" aria-label="Your ticket">
          {me.ticket.map((row, r) =>
            row.map((n, c) =>
              n === null ? (
                <span key={`${r}${c}`} className="tb-blank" />
              ) : (
                <button key={`${r}${c}`} type="button" className="tb-num kit-anim" data-marked={me.marked.has(n) || undefined} data-called={called.has(n) || undefined} aria-pressed={me.marked.has(n)} aria-label={`Number ${n}`} onClick={() => apply(mark(game, 0, n))}>
                  {n}
                </button>
              ),
            ),
          )}
        </div>
        <div className="tb-claims" role="group" aria-label="Claim a prize">
          {PRIZES.map((p) => {
            const owner = game.claimed[p.id]
            return (
              <button key={p.id} type="button" className="kit-btn tb-claim" data-owner={owner === undefined ? undefined : owner === 0 ? 'you' : 'them'} disabled={owner !== undefined || game.over} onClick={() => tryClaim(p.id)}>
                <span>{p.name}</span>
                <small>{owner === undefined ? `${p.points} pts` : owner === 0 ? 'Yours' : game.seats[owner].name}</small>
              </button>
            )
          })}
        </div>
        <p className="tb-news" aria-live="polite">
          {news || 'Tap a number on your ticket when it is called, then claim a prize the moment you have it.'}
        </p>
        <ul className="tb-seats" aria-label="Players">
          {game.seats.map((p) => (
            <li key={p.name}>
              {p.name} <b>{p.points}</b>
            </li>
          ))}
        </ul>
        {game.over ? (
          <Panel title={me.points > Math.max(...game.seats.slice(1).map((p) => p.points)) ? 'You win!' : 'Game over'} result={me.points > Math.max(...game.seats.slice(1).map((p) => p.points)) ? 'win' : 'lose'}>
            <span>
              Your points: {me.points}
              {me.bogeys ? ` (${me.bogeys} bogey${me.bogeys > 1 ? 's' : ''})` : ''}
            </span>
            <div className="kit-row">
              <button type="button" className="primary-btn" onClick={() => fresh('play')}>
                Play again
              </button>
              <button type="button" className="kit-btn" onClick={() => setMode('menu')}>
                Menu
              </button>
            </div>
          </Panel>
        ) : null}
      </div>
    </div>
  )
}
