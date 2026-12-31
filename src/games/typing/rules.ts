/** Neon Type: words fall toward the city; type one to zap it before it lands. Pure rules. */
import { createRandom, type Random } from '../../lib/rng'
import { WORDS } from './words'

export const LIVES = 3
export type Word = { id: number; text: string; x: number; y: number; speed: number }
export type Zap = { id: number; text: string; x: number; y: number; at: number }
export type TState = {
  status: 'ready' | 'playing' | 'over'
  t: number
  words: Word[]
  typed: string
  target: number | null
  lives: number
  points: number
  zapped: number
  letters: number
  misses: number
  combo: number
  bestCombo: number
  nextId: number
  nextSpawn: number
  zaps: Zap[]
  lost: { x: number; at: number }[]
  random: Random
}

export function newGame(seed: string): TState {
  return { status: 'ready', t: 0, words: [], typed: '', target: null, lives: LIVES, points: 0, zapped: 0, letters: 0, misses: 0, combo: 0, bestCombo: 0, nextId: 1, nextSpawn: 0, zaps: [], lost: [], random: createRandom(`neon-type:${seed}`) }
}

export const start = (s: TState): TState => (s.status === 'ready' ? { ...s, status: 'playing' } : s)

/** How hard the game is after `t` ms: words get longer, faster and more frequent. */
export const stage = (t: number) => Math.min(10, 1 + Math.floor(t / 15000))

function spawn(s: TState): TState {
  const st = stage(s.t)
  const lengths = Object.keys(WORDS).map(Number).filter((n) => n <= 3 + Math.ceil(st / 2) && n >= Math.min(5, 2 + Math.floor(st / 3)))
  const used = new Set(s.words.map((w) => w.text[0]))
  let text = ''
  for (let k = 0; k < 12; k++) {
    const pool = WORDS[lengths[Math.floor(s.random() * lengths.length)]]
    text = pool[Math.floor(s.random() * pool.length)]
    // A new word should not start with the same letter as one on screen, so typing always picks one target.
    if (!used.has(text[0])) break
  }
  const x = 0.1 + s.random() * 0.8
  const speed = (0.045 + st * 0.009) * (0.85 + s.random() * 0.3)
  const gap = Math.max(900, 2600 - st * 180)
  return { ...s, words: [...s.words, { id: s.nextId, text, x, y: -0.04, speed }], nextId: s.nextId + 1, nextSpawn: s.t + gap }
}

/** Moves time on by `dt` ms. Heights run from 0 (top) to 1 (the ground). */
export function step(s: TState, dt: number): TState {
  if (s.status !== 'playing') return s
  let next: TState = { ...s, t: s.t + dt }
  if (next.t >= next.nextSpawn) next = spawn(next)
  const landed: Word[] = []
  const words = next.words
    .map((w) => ({ ...w, y: w.y + (w.speed * dt) / 1000 }))
    .filter((w) => {
      if (w.y < 1) return true
      landed.push(w)
      return false
    })
  let { lives, target, typed, combo } = next
  if (landed.length) {
    lives = Math.max(0, lives - landed.length)
    if (landed.some((w) => w.id === target)) {
      target = null
      typed = ''
    }
    combo = 0
  }
  const zaps = next.zaps.filter((z) => next.t - z.at < 500)
  const lost = [...next.lost.filter((l) => next.t - l.at < 700), ...landed.map((w) => ({ x: w.x, at: next.t }))]
  return { ...next, words, lives, target, typed, combo, zaps, lost, status: lives <= 0 ? 'over' : 'playing' }
}

/** One key typed. It locks onto the lowest word starting with what has been typed so far. */
export function type(s: TState, key: string): TState {
  if (s.status !== 'playing' || key.length !== 1) return s
  const ch = key.toLowerCase()
  const typed = s.typed + ch
  const locked = s.target === null ? null : s.words.find((w) => w.id === s.target) ?? null
  const word = locked && locked.text.startsWith(typed) ? locked : s.target === null ? [...s.words].sort((a, b) => b.y - a.y).find((w) => w.text.startsWith(typed)) ?? null : null
  if (!word) return { ...s, misses: s.misses + 1, combo: 0 }
  if (typed !== word.text) return { ...s, typed, target: word.id, letters: s.letters + 1 }
  const combo = s.combo + 1
  const gain = word.text.length * 10 * (1 + Math.min(4, Math.floor(combo / 5))) + Math.round((1 - word.y) * 20)
  return {
    ...s,
    typed: '',
    target: null,
    letters: s.letters + 1,
    words: s.words.filter((w) => w.id !== word.id),
    points: s.points + gain,
    zapped: s.zapped + 1,
    combo,
    bestCombo: Math.max(s.bestCombo, combo),
    zaps: [...s.zaps, { id: word.id, text: word.text, x: word.x, y: word.y, at: s.t }],
  }
}

/** Backspace drops the last letter; with nothing typed it lets go of the target. */
export const backspace = (s: TState): TState => {
  const typed = s.typed.slice(0, -1)
  return { ...s, typed, target: typed ? s.target : null }
}

export const multiplier = (combo: number) => 1 + Math.min(4, Math.floor(combo / 5))
/** Words per minute from letters typed (five letters to a word). */
export const wpm = (s: TState) => (s.t > 3000 ? Math.round(s.letters / 5 / (s.t / 60000)) : 0)
