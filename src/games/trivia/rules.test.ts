import { describe, expect, it } from 'vitest'
import { QUESTIONS } from './questions'
import { ROUND, SECONDS, answer, correct, dealQuiz, finished, liveStreak, newQuiz, nextStreak, scoreFor } from './rules'

describe('trivia rules', () => {
  it('every question has four different answers and no duplicate', () => {
    const seen = new Set<string>()
    for (const q of QUESTIONS) {
      expect(new Set([q.a, ...q.wrong]).size, q.q).toBe(4)
      expect(seen.has(q.q), q.q).toBe(false)
      seen.add(q.q)
    }
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(150)
  })
  it('deals the same ten for the same day, mixed across topics, and a different ten the next day', () => {
    const a = dealQuiz('2027-01-05')
    expect(a).toHaveLength(ROUND)
    expect(dealQuiz('2027-01-05')).toEqual(a)
    expect(dealQuiz('2027-01-06').map((c) => c.q)).not.toEqual(a.map((c) => c.q))
    const topics = new Map<string, number>()
    for (const c of a) topics.set(c.topic, (topics.get(c.topic) ?? 0) + 1)
    expect(Math.max(...topics.values())).toBeLessThanOrEqual(2)
    for (const c of a) expect(c.options[c.answer]).toBe(QUESTIONS.find((q) => q.q === c.q)!.a)
  })
  it('a daily player never sees a question again within a week, and topics stay mixed', () => {
    const last = new Map<string, number>()
    let mixed = 0
    for (let d = 0; d < 200; d++) {
      const cards = dealQuiz(new Date(Date.UTC(2027, 0, 1 + d)).toISOString().slice(0, 10))
      expect(new Set(cards.map((c) => c.q)).size).toBe(ROUND)
      for (const c of cards) {
        if (last.has(c.q)) expect(d - last.get(c.q)!, c.q).toBeGreaterThan(7)
        last.set(c.q, d)
      }
      const topics = new Map<string, number>()
      for (const c of cards) topics.set(c.topic, (topics.get(c.topic) ?? 0) + 1)
      if (Math.max(...topics.values()) <= 3) mixed++
    }
    expect(mixed).toBeGreaterThanOrEqual(190)
    // Nearly the whole bank gets used.
    expect(last.size).toBeGreaterThanOrEqual(QUESTIONS.length - ROUND)
  })
  it('scores right answers with a speed bonus, and none for a timeout', () => {
    let s = newQuiz('x')
    s = answer(s, s.cards[0].answer, 0)
    s = answer(s, (s.cards[1].answer + 1) % 4, 1000)
    s = answer(s, null, SECONDS * 1000)
    s = answer(s, s.cards[3].answer, SECONDS * 1000)
    expect(correct(s)).toBe(2)
    expect(scoreFor(s)).toBe(150 + 100)
    for (let i = 4; i < ROUND; i++) s = answer(s, 0, 1)
    expect(finished(s)).toBe(true)
    expect(answer(s, 0, 1)).toBe(s)
  })
  it('a streak grows on consecutive days and starts again after a gap', () => {
    let st = nextStreak({ last: null, streak: 0, best: 0 }, '2027-01-30')
    st = nextStreak(st, '2027-01-31')
    st = nextStreak(st, '2027-02-01')
    expect(st).toEqual({ last: '2027-02-01', streak: 3, best: 3 })
    expect(nextStreak(st, '2027-02-01')).toBe(st)
    expect(liveStreak(st, '2027-02-02')).toBe(3)
    expect(liveStreak(st, '2027-02-03')).toBe(0)
    expect(nextStreak(st, '2027-02-04')).toEqual({ last: '2027-02-04', streak: 1, best: 3 })
  })
})
