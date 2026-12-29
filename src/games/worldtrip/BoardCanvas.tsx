import { useEffect, useRef } from 'react'
import { BOARD, CELLS, GROUP_COLOURS, type Space } from './board'
import { PLAYER_COLOURS } from './colours'
import { ALLOWANCE, feeAt, type State } from './rules'

/**
 * The board, painted on a canvas: a classic-style travel board with a green playing surface, coloured property
 * bars, bold corner squares, pawns, ivory dice and the two card decks in the centre. It is decoration only: the
 * real, keyboard-reachable buttons sit on top of it (see Board in WorldTrip.tsx), so rules, focus and screen
 * readers are untouched. All drawing uses a 1000 x 1000 space that is scaled to the canvas.
 */

const W = 1000
const U = W / 12 // a side square is 1 unit wide, a corner 1.5
const C = U * 1.5
const track = (k: number) => (k === 0 ? 0 : k === 10 ? W - C : C + (k - 1) * U)
const span = (k: number) => (k === 0 || k === 10 ? C : U)

const INK = '#16251b'
const PAPER = '#f4efd9'

type Side = 'bottom' | 'left' | 'top' | 'right' | 'corner'
const ROT: Record<Side, number> = { bottom: 0, left: Math.PI / 2, top: Math.PI, right: -Math.PI / 2, corner: 0 }

function geometry(i: number) {
  const [row, col] = CELLS[i]
  const x = track(col), y = track(row), w = span(col), h = span(row)
  const side: Side = i % 10 === 0 ? 'corner' : row === 10 ? 'bottom' : col === 0 ? 'left' : row === 0 ? 'top' : 'right'
  return { x, y, w, h, side }
}

export type BoardModel = {
  state: State
  selected: number
  current: number
  codes: string[]
  /** Landmark pictures by track index (80x48 SVG), as image elements once loaded. */
  pictures: (HTMLImageElement | null)[]
  fonts: { body: string; display: string }
  names: boolean
  /** Seconds since the dice last changed (drives the roll animation), and the clock for idle motion. */
  rollAge: number
  time: number
  still: boolean
}

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

function coin(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r)
  g.addColorStop(0, '#fff6b8')
  g.addColorStop(0.45, '#ffd23f')
  g.addColorStop(1, '#c98a0a')
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fillStyle = g
  c.fill()
  c.lineWidth = Math.max(1, r * 0.16)
  c.strokeStyle = '#9a6606'
  c.stroke()
  c.beginPath()
  c.arc(x, y, r * 0.62, 0, Math.PI * 2)
  c.strokeStyle = '#ffe58a'
  c.lineWidth = Math.max(0.8, r * 0.1)
  c.stroke()
}

function star(c: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) {
  c.beginPath()
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5
    const rr = k % 2 ? r * 0.45 : r
    c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr)
  }
  c.closePath()
  c.fillStyle = fill
  c.fill()
}

function plane(c: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.beginPath()
  c.moveTo(0, -1)
  c.quadraticCurveTo(0.14, -0.8, 0.14, -0.4)
  c.lineTo(1, 0.15)
  c.lineTo(1, 0.4)
  c.lineTo(0.14, 0.12)
  c.lineTo(0.1, 0.7)
  c.lineTo(0.42, 0.92)
  c.lineTo(0.42, 1)
  c.lineTo(0, 0.92)
  c.lineTo(-0.42, 1)
  c.lineTo(-0.42, 0.92)
  c.lineTo(-0.1, 0.7)
  c.lineTo(-0.14, 0.12)
  c.lineTo(-1, 0.4)
  c.lineTo(-1, 0.15)
  c.lineTo(-0.14, -0.4)
  c.quadraticCurveTo(-0.14, -0.8, 0, -1)
  c.fillStyle = fill
  c.fill()
  c.restore()
}

function train(c: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) {
  c.fillStyle = fill
  roundRect(c, x - s, y - s * 0.7, s * 2, s * 1.2, s * 0.3)
  c.fill()
  c.fillStyle = PAPER
  c.fillRect(x - s * 0.72, y - s * 0.46, s * 0.62, s * 0.5)
  c.fillRect(x + s * 0.1, y - s * 0.46, s * 0.62, s * 0.5)
  c.fillStyle = fill
  c.beginPath()
  c.arc(x - s * 0.5, y + s * 0.62, s * 0.2, 0, Math.PI * 2)
  c.arc(x + s * 0.5, y + s * 0.62, s * 0.2, 0, Math.PI * 2)
  c.fill()
}

function house(c: CanvasRenderingContext2D, x: number, y: number, s: number) {
  c.fillStyle = '#d4202a'
  c.fillRect(x - s * 0.5, y - s * 0.1, s, s * 0.65)
  c.beginPath()
  c.moveTo(x - s * 0.62, y - s * 0.05)
  c.lineTo(x, y - s * 0.6)
  c.lineTo(x + s * 0.62, y - s * 0.05)
  c.closePath()
  c.fillStyle = '#8f1219'
  c.fill()
}

function fitText(c: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, px: number, weight: number, font: string, fill: string, align: CanvasTextAlign = 'center') {
  let size = px
  c.font = `${weight} ${size}px ${font}`
  const w = c.measureText(text).width
  if (w > maxW) { size = (size * maxW) / w; c.font = `${weight} ${size}px ${font}` }
  c.textAlign = align
  c.textBaseline = 'middle'
  c.fillStyle = fill
  c.fillText(text, x, y)
}

function pawn(c: CanvasRenderingContext2D, x: number, y: number, s: number, colour: string, active: boolean) {
  c.save()
  c.fillStyle = '#00000040'
  c.beginPath()
  c.ellipse(x, y + s * 0.02, s * 0.5, s * 0.15, 0, 0, Math.PI * 2)
  c.fill()
  const body = c.createLinearGradient(x - s * 0.45, y, x + s * 0.45, y)
  body.addColorStop(0, colour)
  body.addColorStop(0.35, '#ffffff66')
  body.addColorStop(0.5, colour)
  body.addColorStop(1, '#00000077')
  c.beginPath()
  c.moveTo(x - s * 0.46, y)
  c.quadraticCurveTo(x - s * 0.2, y - s * 0.5, x - s * 0.1, y - s * 0.7)
  c.lineTo(x + s * 0.1, y - s * 0.7)
  c.quadraticCurveTo(x + s * 0.2, y - s * 0.5, x + s * 0.46, y)
  c.closePath()
  c.fillStyle = colour
  c.fill()
  c.fillStyle = body
  c.fill()
  c.lineWidth = Math.max(1, s * 0.06)
  c.strokeStyle = '#0b130d'
  c.stroke()
  const head = c.createRadialGradient(x - s * 0.1, y - s * 0.95, s * 0.03, x, y - s * 0.86, s * 0.3)
  head.addColorStop(0, '#ffffffcc')
  head.addColorStop(0.35, colour)
  head.addColorStop(1, '#000000aa')
  c.beginPath()
  c.arc(x, y - s * 0.86, s * 0.28, 0, Math.PI * 2)
  c.fillStyle = head
  c.fill()
  c.stroke()
  if (active) {
    c.beginPath()
    c.arc(x, y - s * 0.86, s * 0.4, 0, Math.PI * 2)
    c.strokeStyle = '#ffd23f'
    c.lineWidth = Math.max(1.5, s * 0.08)
    c.stroke()
  }
  c.restore()
}

function drawTile(c: CanvasRenderingContext2D, m: BoardModel, i: number) {
  const space: Space = BOARD[i]
  const { x, y, w, h, side } = geometry(i)
  const hold = m.state.holdings[i]
  const fonts = m.fonts
  c.save()
  c.translate(x + w / 2, y + h / 2)
  c.rotate(ROT[side])
  // Local frame: the board centre is "up"; lw is the width along the edge, lh the depth.
  const lw = side === 'left' || side === 'right' ? h : w
  const lh = side === 'left' || side === 'right' ? w : h
  c.translate(-lw / 2, -lh / 2)

  if (space.kind === 'corner') {
    const flavour: Record<string, [string, string, string]> = {
      'Departure Gate': ['#e3262a', '#8f1219', 'DEPARTURE'],
      'Hotel Stopover': ['#f59e0b', '#b45309', 'HOTEL'],
      'World Festival': ['#22a35a', '#0f6a37', 'WORLD'],
      'Scenic Stopover': ['#2f86d6', '#1b4f8f', 'SCENIC'],
    }
    const [a, b, top] = flavour[space.name] ?? ['#888', '#444', space.name]
    const g = c.createLinearGradient(0, 0, lw, lh)
    g.addColorStop(0, a)
    g.addColorStop(1, b)
    c.fillStyle = g
    c.fillRect(0, 0, lw, lh)
    c.fillStyle = '#ffffff22'
    c.beginPath()
    c.arc(lw * 0.5, lh * 0.5, lw * 0.46, 0, Math.PI * 2)
    c.fill()
    const rest = space.name === 'Departure Gate' ? 'GATE' : space.name === 'Hotel Stopover' ? 'STOPOVER' : space.name === 'World Festival' ? 'FESTIVAL' : 'STOPOVER'
    if (space.name === 'Departure Gate') {
      fitText(c, `COLLECT ${ALLOWANCE}`, lw / 2, lh * 0.93, lw * 0.86, lw * 0.12, 800, fonts.body, '#fff6d6')
    } else if (space.name === 'Hotel Stopover') {
      c.fillStyle = '#fff'
      roundRect(c, lw * 0.3, lh * 0.14, lw * 0.4, lh * 0.34, 5)
      c.fill()
      c.fillStyle = b
      for (let k = 0; k < 4; k++) c.fillRect(lw * (0.35 + k * 0.08), lh * 0.18, lw * 0.03, lh * 0.26)
    } else if (space.name === 'World Festival') {
      star(c, lw * 0.5, lh * 0.3, lw * 0.17, '#fff3b0')
    } else {
      c.strokeStyle = '#fff'
      c.lineWidth = lw * 0.04
      c.beginPath()
      c.moveTo(lw * 0.3, lh * 0.42)
      c.lineTo(lw * 0.45, lh * 0.2)
      c.lineTo(lw * 0.55, lh * 0.34)
      c.lineTo(lw * 0.64, lh * 0.18)
      c.lineTo(lw * 0.76, lh * 0.42)
      c.stroke()
    }
    fitText(c, top, lw / 2, lh * (space.name === 'Departure Gate' ? 0.64 : 0.58), lw * 0.86, lw * 0.17, 900, fonts.display, '#fff')
    fitText(c, rest, lw / 2, lh * (space.name === 'Departure Gate' ? 0.8 : 0.76), lw * 0.86, lw * 0.17, 900, fonts.display, '#fff')
    c.restore()
    return
  }

  c.fillStyle = PAPER
  c.fillRect(0, 0, lw, lh)

  if (space.kind === 'city') {
    const band = lh * 0.22
    const g = c.createLinearGradient(0, 0, 0, band)
    g.addColorStop(0, GROUP_COLOURS[space.group])
    g.addColorStop(1, GROUP_COLOURS[space.group] + 'cc')
    c.fillStyle = g
    c.fillRect(0, 0, lw, band)
    c.fillStyle = INK
    c.fillRect(0, band, lw, 2)
    if (hold?.centre) {
      house(c, lw * 0.5, band * 0.55, band * 0.62)
    }
    const label = m.names ? space.name.toUpperCase() : m.codes[i]
    fitText(c, label, lw / 2, band + lh * 0.12, lw * 0.92, lw * 0.2, 900, fonts.display, INK)
    const pic = m.pictures[i]
    const pw = lw * 0.84, ph = pw * 0.6
    if (pic?.complete && pic.naturalWidth) c.drawImage(pic, (lw - pw) / 2, band + lh * 0.22, pw, ph)
    const priceY = lh * 0.9
    c.save()
    coin(c, lw * 0.22, priceY, lw * 0.1)
    fitText(c, String(hold ? feeAt(m.state, i) : space.price), lw * 0.62, priceY, lw * 0.5, lw * 0.22, 800, fonts.body, INK)
    c.restore()
  } else if (space.kind === 'airport' || space.kind === 'service') {
    c.fillStyle = '#e4ead8'
    c.fillRect(0, 0, lw, lh)
    if (space.kind === 'airport') plane(c, lw / 2, lh * 0.33, lw * 0.27, '#1b2a3a')
    else train(c, lw / 2, lh * 0.33, lw * 0.27, '#1b2a3a')
    fitText(c, space.kind === 'airport' ? 'AIRPORT' : 'RAIL', lw / 2, lh * 0.62, lw * 0.9, lw * 0.17, 800, fonts.body, INK)
    coin(c, lw * 0.22, lh * 0.9, lw * 0.1)
    fitText(c, String(hold ? feeAt(m.state, i) : space.price), lw * 0.62, lh * 0.9, lw * 0.5, lw * 0.22, 800, fonts.body, INK)
  } else if (space.kind === 'card') {
    const fortune = space.deck === 'fortune'
    const g = c.createLinearGradient(0, 0, lw, lh)
    g.addColorStop(0, fortune ? '#ffb340' : '#4cc2d6')
    g.addColorStop(1, fortune ? '#e0780f' : '#1d86a3')
    c.fillStyle = g
    c.fillRect(0, 0, lw, lh)
    if (fortune) star(c, lw / 2, lh * 0.4, lw * 0.3, '#fff3b0')
    else {
      c.fillStyle = '#fff'
      c.font = `900 ${lw * 0.7}px ${fonts.display}`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText('?', lw / 2, lh * 0.42)
    }
    fitText(c, fortune ? 'FORTUNE' : 'TRAVEL', lw / 2, lh * 0.82, lw * 0.92, lw * 0.18, 900, fonts.display, '#fff')
  } else if (space.kind === 'fee') {
    c.fillStyle = '#e8d9c3'
    c.fillRect(0, 0, lw, lh)
    coin(c, lw / 2, lh * 0.36, lw * 0.26)
    fitText(c, 'PAY', lw / 2, lh * 0.7, lw * 0.9, lw * 0.18, 900, fonts.display, INK)
    fitText(c, String(space.amount), lw / 2, lh * 0.88, lw * 0.9, lw * 0.22, 800, fonts.body, INK)
  }

  if (hold) {
    // The owner's colour runs along the outer edge, with their number.
    c.fillStyle = PLAYER_COLOURS[hold.owner]
    c.fillRect(0, lh - lh * 0.07, lw, lh * 0.07)
    if (hold.mortgaged) {
      c.fillStyle = '#44444488'
      c.fillRect(0, 0, lw, lh)
    }
    c.beginPath()
    c.arc(lw * 0.82, lh * 0.9 - lh * 0.07, lw * 0.14, 0, Math.PI * 2)
    c.fillStyle = PLAYER_COLOURS[hold.owner]
    c.fill()
    c.lineWidth = 2
    c.strokeStyle = '#fff'
    c.stroke()
    fitText(c, String(hold.owner + 1), lw * 0.82, lh * 0.9 - lh * 0.07 + 1, lw * 0.2, lw * 0.18, 900, fonts.body, '#fff')
  }
  c.restore()
}

function drawDie(c: CanvasRenderingContext2D, x: number, y: number, size: number, n: number, angle: number, lift: number, ghost: boolean) {
  c.save()
  c.translate(x, y - lift)
  c.rotate(angle)
  c.globalAlpha = ghost ? 0.28 : 1
  c.fillStyle = '#0000003a'
  roundRect(c, -size / 2 + 5, -size / 2 + 12 + lift, size, size, size * 0.2)
  c.fill()
  const g = c.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2)
  g.addColorStop(0, '#fffef8')
  g.addColorStop(1, '#e5dcc0')
  c.fillStyle = g
  roundRect(c, -size / 2, -size / 2, size, size, size * 0.2)
  c.fill()
  c.lineWidth = 3
  c.strokeStyle = '#b9ae8c'
  c.stroke()
  const p = size * 0.26
  const pips: Record<number, [number, number][]> = {
    1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]],
  }
  for (const [px, py] of pips[n] ?? pips[1]) {
    c.beginPath()
    c.arc(px * p, py * p, size * 0.075, 0, Math.PI * 2)
    c.fillStyle = n === 1 ? '#d4202a' : '#14171c'
    c.fill()
  }
  c.restore()
}

function card(c: CanvasRenderingContext2D, x: number, y: number, angle: number, fortune: boolean, fonts: BoardModel['fonts']) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(0.85, 0.85)
  for (let k = 3; k >= 0; k--) {
    c.fillStyle = '#00000022'
    roundRect(c, -92 + k * 2 + 4, -58 - k * 2 + 6, 184, 116, 12)
    c.fill()
    c.fillStyle = k === 0 ? (fortune ? '#ffb340' : '#4cc2d6') : '#f4efd9'
    roundRect(c, -92 + k * 2, -58 - k * 2, 184, 116, 12)
    c.fill()
    c.lineWidth = 3
    c.strokeStyle = INK
    c.stroke()
  }
  if (fortune) star(c, 0, -14, 26, '#fff3b0')
  else {
    c.fillStyle = '#fff'
    c.font = `900 60px ${fonts.display}`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText('?', 0, -14)
  }
  fitText(c, fortune ? 'FORTUNE CARD' : 'TRAVEL CARD', 0, 34, 150, 20, 900, fonts.display, '#fff')
  c.restore()
}

function drawBoard(c: CanvasRenderingContext2D, m: BoardModel) {
  c.clearRect(0, 0, W, W)
  // Playing surface.
  const felt = c.createRadialGradient(W / 2, W / 2, 80, W / 2, W / 2, 720)
  felt.addColorStop(0, '#d9efdc')
  felt.addColorStop(1, '#b4d6ba')
  c.fillStyle = felt
  c.fillRect(0, 0, W, W)

  // Centre: compass rose, banner, decks, dice.
  c.save()
  c.translate(W / 2, W / 2)
  c.strokeStyle = '#2f7d4f33'
  c.lineWidth = 5
  for (const r of [300, 240]) { c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke() }
  c.fillStyle = '#2f7d4f22'
  for (let k = 0; k < 4; k++) {
    c.save(); c.rotate((k * Math.PI) / 2)
    c.beginPath(); c.moveTo(0, -320); c.lineTo(34, 0); c.lineTo(-34, 0); c.closePath(); c.fill()
    c.restore()
  }
  c.rotate(-0.09)
  const bw = 520, bh = 104
  c.fillStyle = '#0000002e'
  roundRect(c, -bw / 2 + 6, -bh / 2 - 190 + 10, bw, bh, 14)
  c.fill()
  const bg = c.createLinearGradient(0, -bh / 2 - 190, 0, bh / 2 - 190)
  bg.addColorStop(0, '#f0383c')
  bg.addColorStop(1, '#b3151c')
  c.fillStyle = bg
  roundRect(c, -bw / 2, -bh / 2 - 190, bw, bh, 14)
  c.fill()
  c.lineWidth = 6
  c.strokeStyle = '#fff'
  c.stroke()
  c.font = `900 70px ${m.fonts.display}`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#fff'
  c.fillText('WORLD TRIP', 0, -190 + 4)
  c.restore()

  card(c, W / 2 - 210, W / 2 - 20, -0.2, false, m.fonts)
  card(c, W / 2 + 210, W / 2 - 20, 0.2, true, m.fonts)

  // Dice, with a short tumble after each roll.
  const dice = m.state.dice
  const t = Math.min(1, m.rollAge / 0.6)
  const ease = 1 - Math.pow(1 - t, 3)
  const spin = (1 - ease) * Math.PI * 3
  const lift = Math.sin(t * Math.PI) * 60
  const faces: [number, number] = dice ?? [1, 1]
  const shown = t < 1 && dice ? [((Math.floor(m.rollAge * 18) + 2) % 6) + 1, ((Math.floor(m.rollAge * 14) + 4) % 6) + 1] : faces
  drawDie(c, W / 2 - 62, W / 2 + 40, 104, shown[0], spin * 0.35 - 0.12, lift, !dice)
  drawDie(c, W / 2 + 62, W / 2 + 50, 104, shown[1], -spin * 0.3 + 0.16, lift * 0.8, !dice)

  // Tiles.
  for (let i = 0; i < BOARD.length; i++) drawTile(c, m, i)

  // Grid lines between tiles.
  c.strokeStyle = INK
  c.lineWidth = 2.5
  for (let i = 0; i < BOARD.length; i++) {
    const { x, y, w, h } = geometry(i)
    c.strokeRect(x, y, w, h)
  }
  c.lineWidth = 4
  c.strokeRect(C, C, W - 2 * C, W - 2 * C)

  // Selected space: a bright ring; the active player's space gets a soft pulse.
  const activeSpace = m.state.players[m.current]?.position
  if (activeSpace !== undefined) {
    const g = geometry(activeSpace)
    const pulse = m.still ? 0.6 : 0.5 + 0.5 * Math.sin(m.time * 4)
    c.strokeStyle = `rgba(255, 210, 63, ${0.35 + pulse * 0.5})`
    c.lineWidth = 6
    c.strokeRect(g.x + 4, g.y + 4, g.w - 8, g.h - 8)
  }
  const s = geometry(m.selected)
  c.strokeStyle = '#e3262a'
  c.lineWidth = 8
  c.strokeRect(s.x + 4, s.y + 4, s.w - 8, s.h - 8)

  // Pawns, drawn last so they stand on top of the squares.
  const bySpace = new Map<number, number[]>()
  m.state.players.forEach((p, pi) => { if (!p.out) bySpace.set(p.position, [...(bySpace.get(p.position) ?? []), pi]) })
  for (const [pos, list] of bySpace) {
    const g = geometry(pos)
    list.forEach((pi, k) => {
      const spread = list.length > 1 ? (k - (list.length - 1) / 2) * 30 : 0
      const active = pi === m.current && m.state.phase !== 'done'
      const bob = active && !m.still ? Math.abs(Math.sin(m.time * 5)) * 7 : 0
      pawn(c, g.x + g.w / 2 + spread, g.y + g.h * (pos % 10 === 0 ? 0.5 : 0.62) - bob, 56, PLAYER_COLOURS[pi], active)
    })
  }

  // Frame.
  c.lineWidth = 10
  c.strokeStyle = INK
  c.strokeRect(0, 0, W, W)
  c.lineWidth = 3
  c.strokeStyle = '#ffd23f99'
  c.strokeRect(9, 9, W - 18, W - 18)
}

/** Painted board; sits behind the real board buttons. */
export function BoardCanvas({ state, selected, current, codes }: { state: State; selected: number; current: number; codes: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef({ state, selected, current, codes })
  const pictures = useRef<(HTMLImageElement | null)[]>(BOARD.map(() => null))
  const roll = useRef({ key: '', at: 0 })
  latest.current = { state, selected, current, codes }

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || /jsdom/i.test(navigator.userAgent)) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const board = canvas.parentElement?.parentElement
    let alive = true
    let frame = 0
    let last = 0
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

    // The landmark pictures already exist as hidden SVGs inside the board buttons; paint them from there.
    const serializer = new XMLSerializer()
    board?.querySelectorAll('li').forEach((li, k) => {
      const i = k - 1
      const svg = i >= 0 ? li.querySelector('svg.wt-pic') : null
      if (!svg || pictures.current[i]) return
      const clone = svg.cloneNode(true) as SVGElement
      clone.setAttribute('width', '240')
      clone.setAttribute('height', '144')
      const img = new Image()
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serializer.serializeToString(clone))}`
      pictures.current[i] = img
    })

    const style = getComputedStyle(canvas)
    const fonts = {
      body: style.fontFamily || 'system-ui, sans-serif',
      display: style.getPropertyValue('--font-display').trim() || style.fontFamily || 'system-ui, sans-serif',
    }

    const paint = (ts: number) => {
      if (!alive) return
      frame = requestAnimationFrame(paint)
      if (ts - last < 33) return
      last = ts
      const dpr = Math.min(2.5, window.devicePixelRatio || 1)
      const css = canvas.clientWidth
      const px = Math.max(1, Math.round(css * dpr))
      if (canvas.width !== px) { canvas.width = px; canvas.height = px }
      const { state: s, selected: sel, current: cur, codes: cd } = latest.current
      const key = s.dice ? `${s.turn}:${s.dice[0]}${s.dice[1]}:${s.phase}` : ''
      if (key !== roll.current.key) roll.current = { key, at: ts }
      ctx.setTransform(px / W, 0, 0, px / W, 0, 0)
      drawBoard(ctx, { state: s, selected: sel, current: cur, codes: cd, pictures: pictures.current, fonts, names: css >= 560, rollAge: reduced ? 9 : (ts - roll.current.at) / 1000, time: ts / 1000, still: reduced })
    }
    frame = requestAnimationFrame(paint)
    return () => { alive = false; cancelAnimationFrame(frame) }
  }, [])

  return <canvas ref={ref} className="wt-canvas" aria-hidden="true" />
}
