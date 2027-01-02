/** Daily Trivia: ten questions a day, the same ten for everyone with the same seed. Pure rules. */
import { createRandom, shuffle } from '../../lib/rng'
import { QUESTIONS, type Question } from './questions'

export const ROUND = 10
export const SECONDS = 15
export const PASS = 6

export type Card = { q: string; topic: string; options: string[]; answer: number }
export type Answer = { pick: number | null; ms: number }
export type QState = { cards: Card[]; answers: Answer[] }

/** Takes ten from `pool` in order, at most `cap` from one topic, loosening the cap only if the pool runs short. */
function takeTen(pool: readonly Question[]): Question[] {
  for (const cap of [2, 3, ROUND]) {
    const picked: Question[] = []
    const topics = new Map<string, number>()
    for (const q of pool) {
      if ((topics.get(q.topic) ?? 0) >= cap) continue
      topics.set(q.topic, (topics.get(q.topic) ?? 0) + 1)
      picked.push(q)
      if (picked.length === ROUND) return picked
    }
  }
  return pool.slice(0, ROUND)
}

const DAY_MS = 86_400_000
const isDayKey = (seed: string) => /^\d{4}-\d{2}-\d{2}$/.test(seed)

/**
 * The questions for a calendar day. The bank is split into two fixed halves that take turns, and a half is reshuffled
 * each time its turn comes. Within a turn each day takes ten that no earlier day of it used, so a question never comes
 * back sooner than one whole turn of the other half (8 days with 171 questions).
 */
function dayQuestions(day: string, bank: readonly Question[]): Question[] {
  const index = Math.floor(Date.parse(`${day}T00:00:00Z`) / DAY_MS)
  const mixed = shuffle(bank, createRandom('trivia:halves'))
  const middle = Math.ceil(mixed.length / 2)
  const days = Math.max(1, Math.floor((mixed.length - middle) / ROUND))
  const turn = Math.floor(index / days)
  let pool = shuffle(turn % 2 ? mixed.slice(middle) : mixed.slice(0, middle), createRandom(`trivia:turn:${turn}`))
  for (let d = 0; d < index - turn * days; d++) {
    const used = new Set(takeTen(pool))
    pool = pool.filter((q) => !used.has(q))
  }
  return takeTen(pool)
}

/**
 * Picks the set of ten. A calendar day (a `dailySeed`) gets that day's unrepeated set; any other seed, such as a
 * challenge, gets a seeded shuffle of the whole bank. Either way the same seed always gives the same set, every set
 * mixes topics, and the answer order is shuffled too.
 */
export function dealQuiz(seed: string, bank: readonly Question[] = QUESTIONS): Card[] {
  const random = createRandom(`trivia:${seed}`)
  const picked = isDayKey(seed) ? dayQuestions(seed, bank) : takeTen(shuffle(bank, random))
  return picked.map((q) => {
    const options = shuffle([q.a, ...q.wrong], random)
    return { q: q.q, topic: q.topic, options, answer: options.indexOf(q.a) }
  })
}

export const newQuiz = (seed: string): QState => ({ cards: dealQuiz(seed), answers: [] })
export const current = (s: QState) => s.answers.length
export const finished = (s: QState) => s.answers.length >= s.cards.length

/** Answers the current question (`pick` null when time ran out), `ms` after it was shown. */
export function answer(s: QState, pick: number | null, ms: number): QState {
  if (finished(s)) return s
  return { ...s, answers: [...s.answers, { pick, ms: Math.max(0, Math.min(SECONDS * 1000, ms)) }] }
}

export const isRight = (s: QState, i: number) => s.answers[i]?.pick === s.cards[i].answer
export const correct = (s: QState) => s.answers.filter((_, i) => isRight(s, i)).length

/** 100 for each right answer plus up to 50 for answering fast. */
export const pointsFor = (s: QState, i: number) => (isRight(s, i) ? 100 + Math.round(50 * (1 - s.answers[i].ms / (SECONDS * 1000))) : 0)
export const scoreFor = (s: QState) => s.answers.reduce((t, _, i) => t + pointsFor(s, i), 0)

/** The day after a UTC day key, as a key. */
const nextDay = (day: string) => new Date(Date.parse(`${day}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10)

export type Streak = { last: string | null; streak: number; best: number }

/** The streak after playing `day`'s set: kept going from yesterday, unchanged on a repeat, otherwise back to 1. */
export function nextStreak(prev: Streak, day: string): Streak {
  if (prev.last === day) return prev
  const streak = prev.last && nextDay(prev.last) === day ? prev.streak + 1 : 1
  return { last: day, streak, best: Math.max(prev.best, streak) }
}

/** The streak as it stands today: it lapses once a whole day was missed. */
export const liveStreak = (s: Streak, today: string) => (s.last === today || (s.last && nextDay(s.last) === today) ? s.streak : 0)
