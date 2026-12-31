/**
 * Tambola (housie): a caller draws the numbers 1 to 90 at random. Each ticket has 3 rows of 9 columns with 15
 * numbers, five in every row; column 1 holds 1-9, column 2 10-19 and so on up to 80-90 in column 9. Players mark
 * numbers as they are called and claim prizes. Pure rules.
 */
import { createRandom, shuffle, type Random } from '../../lib/rng'

export type Ticket = (number | null)[][]
export type Prize = 'early' | 'top' | 'middle' | 'bottom' | 'full'
export const PRIZES: { id: Prize; name: string; points: number }[] = [
  { id: 'early', name: 'Early Five', points: 20 },
  { id: 'top', name: 'Top Line', points: 30 },
  { id: 'middle', name: 'Middle Line', points: 30 },
  { id: 'bottom', name: 'Bottom Line', points: 30 },
  { id: 'full', name: 'Full House', points: 100 },
]
export const BOGEY = 15

const range = (col: number): number[] => {
  const lo = col === 0 ? 1 : col * 10
  const hi = col === 8 ? 90 : col * 10 + 9
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
}

/** A valid ticket: every column has at least one number, every row exactly five, columns ascend downward. */
export function makeTicket(random: Random): Ticket {
  for (;;) {
    // How many numbers each column gets (1 to 3, 15 in all).
    const counts = Array(9).fill(1)
    let left = 6
    while (left) {
      const c = Math.floor(random() * 9)
      if (counts[c] < 3) {
        counts[c]++
        left--
      }
    }
    // Which rows each column uses, so every row ends up with five.
    const rows: boolean[][] = [Array(9).fill(false), Array(9).fill(false), Array(9).fill(false)]
    const order = shuffle(Array.from({ length: 9 }, (_, i) => i), random).sort((a, b) => counts[b] - counts[a])
    let ok = true
    for (const c of order) {
      const free = [0, 1, 2].filter((r) => rows[r].filter(Boolean).length < 5)
      const pick = shuffle(free, random).sort((a, b) => rows[a].filter(Boolean).length - rows[b].filter(Boolean).length).slice(0, counts[c])
      if (pick.length < counts[c]) {
        ok = false
        break
      }
      for (const r of pick) rows[r][c] = true
    }
    if (!ok || rows.some((row) => row.filter(Boolean).length !== 5)) continue
    const ticket: Ticket = [Array(9).fill(null), Array(9).fill(null), Array(9).fill(null)]
    for (let c = 0; c < 9; c++) {
      const nums = shuffle(range(c), random).slice(0, counts[c]).sort((a, b) => a - b)
      let k = 0
      for (let r = 0; r < 3; r++) if (rows[r][c]) ticket[r][c] = nums[k++]
    }
    return ticket
  }
}

export const numbersOn = (t: Ticket) => t.flat().filter((n): n is number => n !== null)

/** Whether the ticket has earned a prize, counting only numbers that were called (and, for a person, marked). */
export function earned(t: Ticket, prize: Prize, marked: ReadonlySet<number>): boolean {
  const has = (n: number | null) => n !== null && marked.has(n)
  if (prize === 'early') return numbersOn(t).filter((n) => marked.has(n)).length >= 5
  if (prize === 'full') return numbersOn(t).every((n) => marked.has(n))
  const row = t[prize === 'top' ? 0 : prize === 'middle' ? 1 : 2]
  return row.filter((n) => n !== null).every(has)
}

export type Seat = { name: string; ticket: Ticket; marked: Set<number>; points: number; bogeys: number; computer: boolean }
export type TState = { draw: number[]; called: number; seats: Seat[]; claimed: Partial<Record<Prize, number>>; over: boolean }

export const COMPUTER_NAMES = ['Meera', 'Arjun', 'Kavya']

export function newGame(seed: string, rivals = 3): TState {
  const random = createRandom(`tambola:${seed}`)
  const draw = shuffle(Array.from({ length: 90 }, (_, i) => i + 1), random)
  const seats: Seat[] = [{ name: 'You', ticket: makeTicket(random), marked: new Set(), points: 0, bogeys: 0, computer: false }]
  for (let i = 0; i < rivals; i++) seats.push({ name: COMPUTER_NAMES[i], ticket: makeTicket(random), marked: new Set(), points: 0, bogeys: 0, computer: true })
  return { draw, called: 0, seats, claimed: {}, over: false }
}

export const calledSet = (s: TState) => new Set(s.draw.slice(0, s.called))
export const lastCall = (s: TState) => (s.called ? s.draw[s.called - 1] : null)

/** Calls the next number. Computer players mark it at once. */
export function call(s: TState): TState {
  if (s.over || s.called >= 90) return s
  const n = s.draw[s.called]
  const seats = s.seats.map((p) => (p.computer && numbersOn(p.ticket).includes(n) ? { ...p, marked: new Set([...p.marked, n]) } : p))
  const next = { ...s, called: s.called + 1, seats }
  return next.called >= 90 ? { ...next, over: true } : next
}

/** A person marks or unmarks a number on their ticket. Only called numbers can be marked. */
export function mark(s: TState, seat: number, n: number): TState {
  const p = s.seats[seat]
  if (s.over || !numbersOn(p.ticket).includes(n)) return s
  const marked = new Set(p.marked)
  if (marked.has(n)) marked.delete(n)
  else if (calledSet(s).has(n)) marked.add(n)
  else return s
  return { ...s, seats: s.seats.map((q, i) => (i === seat ? { ...q, marked } : q)) }
}

/** A claim. A wrong claim (a bogey) costs points; a right one wins the prize if nobody has it yet. */
export function claim(s: TState, seat: number, prize: Prize): { state: TState; ok: boolean } {
  if (s.over || s.claimed[prize] !== undefined) return { state: s, ok: false }
  const p = s.seats[seat]
  const called = calledSet(s)
  const real = new Set([...p.marked].filter((n) => called.has(n)))
  if (!earned(p.ticket, prize, real)) {
    return { state: { ...s, seats: s.seats.map((q, i) => (i === seat ? { ...q, points: q.points - BOGEY, bogeys: q.bogeys + 1 } : q)) }, ok: false }
  }
  const pts = PRIZES.find((x) => x.id === prize)!.points
  const claimed = { ...s.claimed, [prize]: seat }
  const seats = s.seats.map((q, i) => (i === seat ? { ...q, points: q.points + pts } : q))
  return { state: { ...s, claimed, seats, over: prize === 'full' }, ok: true }
}

/** Prizes a computer player can claim right now. */
export const computerClaims = (s: TState, seat: number): Prize[] => PRIZES.filter((x) => s.claimed[x.id] === undefined && earned(s.seats[seat].ticket, x.id, s.seats[seat].marked)).map((x) => x.id)

/** The board a family caller uses: which numbers have been called. */
export const board = (s: TState) => Array.from({ length: 90 }, (_, i) => ({ n: i + 1, called: calledSet(s).has(i + 1) }))

/** Your score for the run: prize points less bogeys, never below zero. */
export const scoreFor = (s: TState) => Math.max(0, s.seats[0].points)
