import { describe, expect, it } from 'vitest'
import { LIVES, backspace, multiplier, newGame, stage, start, step, type, type TState } from './rules'
import { WORDS } from './words'

const run = (s: TState, ms: number) => {
  for (let t = 0; t < ms; t += 20) s = step(s, 20)
  return s
}

describe('neon type rules', () => {
  it('word lists hold only lower-case words of the right length', () => {
    for (const [len, list] of Object.entries(WORDS)) {
      expect(list.length).toBeGreaterThan(10)
      for (const w of list) {
        expect(w).toMatch(/^[a-z]+$/)
        expect(w.length).toBe(Number(len))
      }
    }
  })
  it('does nothing until started, then words begin to fall', () => {
    const s = newGame('w')
    expect(step(s, 1000)).toBe(s)
    const going = run(start(s), 500)
    expect(going.words.length).toBe(1)
    expect(going.words[0].y).toBeGreaterThan(-0.04)
  })
  it('typing a word zaps it and scores; a wrong letter breaks the combo', () => {
    let s = run(start(newGame('w')), 100)
    const word = s.words[0].text
    for (const ch of word.slice(0, -1)) s = type(s, ch)
    expect(s.typed).toBe(word.slice(0, -1))
    expect(s.target).toBe(s.words[0].id)
    s = type(s, word.at(-1)!)
    expect(s.words).toHaveLength(0)
    expect(s.zapped).toBe(1)
    expect(s.points).toBeGreaterThan(0)
    expect(s.combo).toBe(1)
    s = type(s, 'q')
    expect(s.combo).toBe(0)
    expect(s.misses).toBe(1)
  })
  it('backspace lets go of a word', () => {
    let s = run(start(newGame('b')), 100)
    s = type(s, s.words[0].text[0])
    s = backspace(s)
    expect(s.typed).toBe('')
    expect(s.target).toBeNull()
  })
  it('three words landing end the run', () => {
    let s = start(newGame('land'))
    for (let i = 0; i < 4000 && s.status === 'playing'; i++) s = step(s, 40)
    expect(s.status).toBe('over')
    expect(s.lives).toBe(0)
    expect(LIVES).toBe(3)
  })
  it('gets harder over time, and the multiplier grows every five words', () => {
    expect(stage(0)).toBe(1)
    expect(stage(60_000)).toBeGreaterThan(stage(10_000))
    expect(multiplier(4)).toBe(1)
    expect(multiplier(5)).toBe(2)
    expect(multiplier(100)).toBe(5)
  })
})
