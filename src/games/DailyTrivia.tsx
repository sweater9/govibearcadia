import { useCallback, useEffect, useRef, useState } from 'react'
import { Flame } from 'lucide-react'
import { dailySeed } from '../lib/rng'
import { playSound } from '../lib/sound'
import type { GameProps } from '../types'
import { useReport } from './kit/useReport'
import { PASS, ROUND, SECONDS, answer, correct, current, finished, isRight, liveStreak, newQuiz, nextStreak, pointsFor, scoreFor, type QState, type Streak } from './trivia/rules'
import './kit/kit.css'
import './trivia/trivia.css'

const KEY = 'gva-trivia-streak'
const readStreak = (): Streak => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Streak | null
    if (s && typeof s.streak === 'number') return s
  } catch {
    // A broken record starts a fresh streak.
  }
  return { last: null, streak: 0, best: 0 }
}
const saveStreak = (s: Streak) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // Private mode: the streak just is not kept.
  }
}
/** Today's finished set, so it can be shown again but not replayed for a better score. */
const PLAYED = 'gva-trivia-played'
type Played = { day: string; answers: QState['answers']; daily?: boolean }
const readPlayed = (day: string): Played | null => {
  try {
    const p = JSON.parse(localStorage.getItem(PLAYED) ?? 'null') as Played | null
    return p && p.day === day && Array.isArray(p.answers) && p.answers.length === ROUND ? p : null
  } catch {
    return null
  }
}
const savePlayed = (p: Played) => {
  try {
    localStorage.setItem(PLAYED, JSON.stringify(p))
  } catch {
    // Private mode: the set just is not locked.
  }
}

const LETTERS = ['A', 'B', 'C', 'D']

export function DailyTrivia({ onFinish, seed }: GameProps) {
  const [today] = useState(() => dailySeed())
  // With no seed this is today's set; a seed from a challenge or the daily link deals that set instead.
  const day = seed ?? today
  const isToday = day === today
  // Today's set, once finished, opens on its results: one go a day keeps the streak and the scores fair.
  // The daily challenge (the same set, opened with its seed) stays open until it is won, like every other game's, so an
  // earlier go from the home page cannot cost a player their daily streak.
  const asDaily = seed !== undefined
  const [played] = useState(() => {
    const p = isToday ? readPlayed(day) : null
    if (!p) return null
    return !asDaily || (p.daily && correct({ ...newQuiz(day), answers: p.answers }) >= PASS) ? p.answers : null
  })
  const [quiz, setQuiz] = useState<QState>(() => (played ? { ...newQuiz(day), answers: played } : newQuiz(day)))
  const [phase, setPhase] = useState<'ready' | 'ask' | 'reveal' | 'done'>(played ? 'done' : 'ready')
  const [shownAt, setShownAt] = useState(0)
  const [now, setNow] = useState(0)
  const [streak, setStreak] = useState<Streak>(() => readStreak())
  const run = useReport(onFinish)
  const quizRef = useRef(quiz)
  quizRef.current = quiz

  const i = current(quiz)
  const card = quiz.cards[Math.min(i, quiz.cards.length - 1)]
  const revealIndex = phase === 'reveal' ? i - 1 : -1

  const pick = useCallback(
    (p: number | null) => {
      if (phase !== 'ask') return
      const next = answer(quizRef.current, p, Date.now() - shownAt)
      playSound(isRight(next, next.answers.length - 1) ? 'good' : 'bad')
      setQuiz(next)
      setPhase('reveal')
    },
    [phase, shownAt],
  )

  const advance = useCallback(() => {
    const q = quizRef.current
    if (finished(q)) {
      setPhase('done')
      const right = correct(q)
      let st = streak
      if (isToday) {
        savePlayed({ day, answers: q.answers, daily: asDaily })
        st = nextStreak(readStreak(), day)
        saveStreak(st)
        setStreak(st)
      }
      run.report({ score: scoreFor(q), won: right >= PASS, stats: { correct: right, streak: isToday ? st.streak : 0 } })
      return
    }
    setShownAt(Date.now())
    setNow(Date.now())
    setPhase('ask')
  }, [streak, isToday, asDaily, day, run])

  // The clock for the current question.
  useEffect(() => {
    if (phase !== 'ask') return
    const t = setInterval(() => {
      const n = Date.now()
      setNow(n)
      if (n - shownAt >= SECONDS * 1000) pick(null)
    }, 100)
    return () => clearInterval(t)
  }, [phase, shownAt, pick])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      const n = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : ['a', 'b', 'c', 'd'].indexOf(k)
      if (phase === 'ask' && n >= 0) pick(n)
      else if ((phase === 'reveal' || phase === 'ready') && (e.key === 'Enter' || e.key === ' ')) {
        if (e.target instanceof HTMLButtonElement) return
        e.preventDefault()
        if (phase === 'ready') run.start()
        advance()
      } else return
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [phase, pick, advance, run])

  const left = phase === 'ask' ? Math.max(0, SECONDS - (now - shownAt) / 1000) : SECONDS
  const live = liveStreak(streak, today)

  if (phase === 'ready' || phase === 'done') {
    const right = correct(quiz)
    return (
      <div className="tq">
        <div className="tq-card tq-intro" data-game-result={phase === 'done' && !played ? (right >= PASS ? 'win' : 'lose') : undefined}>
          <div className="tq-streak" aria-label={`Streak ${live} days`}>
            <Flame size={20} /> <b>{live}</b> day streak{streak.best > 1 ? <small> · best {streak.best}</small> : null}
          </div>
          {phase === 'ready' ? (
            <>
              <strong>{isToday ? 'Today’s ten questions' : `Questions for ${day}`}</strong>
              <p>Ten questions, {SECONDS} seconds each. Answer fast for bonus points. Play every day to keep your streak going.</p>
              <button
                type="button"
                className="primary-btn"
                onClick={() => {
                  run.start()
                  advance()
                }}
              >
                Start
              </button>
            </>
          ) : (
            <>
              <strong>{right >= PASS ? 'Well played!' : 'Round over'}</strong>
              <span className="kit-big" data-testid="tq-score">{scoreFor(quiz)}</span>
              <p>
                {right} of {ROUND} right{!isToday ? '.' : asDaily && right < PASS ? `. You need ${PASS} to win the daily challenge; open it again for another go.` : '. Come back tomorrow for ten new questions.'}
              </p>
              <ol className="tq-review">
                {quiz.cards.map((c, k) => (
                  <li key={k} data-right={isRight(quiz, k) || undefined}>
                    <span>{c.q}</span>
                    <b>{c.options[c.answer]}</b>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    )
  }

  const shown = phase === 'reveal' ? quiz.cards[revealIndex] : card
  const given = phase === 'reveal' ? quiz.answers[revealIndex].pick : null
  return (
    <div className="tq">
      <div className="game-toolbar kit-toolbar">
        <div>
          <small>Score</small>
          <strong>{scoreFor(quiz)}</strong>
        </div>
        <div>
          <small>Question</small>
          <strong>
            {Math.min(phase === 'reveal' ? i : i + 1, ROUND)} / {ROUND}
          </strong>
        </div>
        <div>
          <small>Streak</small>
          <strong>{live}</strong>
        </div>
      </div>
      <div className="tq-card" data-phase={phase}>
        <div className="tq-time" aria-hidden="true">
          <i style={{ width: `${(left / SECONDS) * 100}%` }} data-low={left < 5 || undefined} />
        </div>
        <span className="tq-topic">{shown.topic}</span>
        <h2 className="tq-q">{shown.q}</h2>
        <div className="tq-options">
          {shown.options.map((o, k) => (
            <button
              key={k}
              type="button"
              className="tq-opt kit-anim"
              disabled={phase !== 'ask'}
              data-right={(phase === 'reveal' && k === shown.answer) || undefined}
              data-wrong={(phase === 'reveal' && k === given && k !== shown.answer) || undefined}
              onClick={() => pick(k)}
            >
              <b>{LETTERS[k]}</b>
              <span>{o}</span>
            </button>
          ))}
        </div>
        <p className="tq-feedback" aria-live="polite">
          {phase === 'reveal' ? (given === null ? 'Out of time.' : given === shown.answer ? `Right! +${pointsFor(quiz, revealIndex)}` : 'Not quite.') : `${Math.ceil(left)} s`}
        </p>
        {phase === 'reveal' ? (
          <button type="button" className="primary-btn tq-next" onClick={advance}>
            {finished(quiz) ? 'See results' : 'Next question'}
          </button>
        ) : null}
      </div>
    </div>
  )
}
