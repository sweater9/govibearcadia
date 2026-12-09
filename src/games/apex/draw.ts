import { ROAD, type CircuitId, type Track } from './rules'
import { HORIZON_Y, SEG, VIEW_H, VIEW_W, place, project, rivalLat, type Slice } from './view'

/**
 * Canvas drawing for the behind-the-car view. All the cars, the kit and the scenery are original shapes
 * drawn here with paths; nothing is loaded from the network.
 */

type Palette = { skyTop: string; skyLow: string; sun: string; hill: string; hillFar: string; grassA: string; grassB: string; tree: string; trunk: string; sea?: string }
const PALETTES: Record<CircuitId, Palette> = {
  harbour: { skyTop: '#2f7fd1', skyLow: '#bfe6ff', sun: '#fff3b0', hillFar: '#6e9fc4', hill: '#3f8a73', grassA: '#2f9b52', grassB: '#2a8f4a', tree: '#1c6b3a', trunk: '#5b3b22', sea: '#2b7fb8' },
  ridge: { skyTop: '#3a2b6e', skyLow: '#ff9a62', sun: '#ffd37a', hillFar: '#7b4b7a', hill: '#4c3560', grassA: '#8a7a34', grassB: '#7d6f2e', tree: '#4d5b24', trunk: '#4a2f1e' },
  peak: { skyTop: '#0e1b36', skyLow: '#5d7fb0', sun: '#e8f1ff', hillFar: '#8fa7c8', hill: '#d6e2f0', grassA: '#cfd9e4', grassB: '#c3cfdb', tree: '#2c5b4b', trunk: '#3b2c24' },
}

export const RIVAL_COLOURS = [
  { body: '#ffb347', trim: '#7a3d00', mark: 'L' },
  { body: '#7bd88f', trim: '#0f4a24', mark: 'V' },
  { body: '#c792ff', trim: '#3d1d6e', mark: 'O' },
] as const

const hash = (n: number) => {
  let x = Math.imul(n | 0, 0x9e3779b1) ^ 0x85ebca6b
  x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d)
  return ((x ^ (x >>> 12)) >>> 0) / 4294967296
}

export type Frame = {
  /** Interpolated distance along the lap and sideways offset of the player's car. */
  s: number
  lat: number
  speed: number
  /** Steering this instant: -1, 0 or 1. */
  steer: number
  boosting: boolean
  sliding: boolean
  rivals: { s: number; name: string }[]
  /** Seconds, drives only the small animations. */
  time: number
  circuit: CircuitId
}

function quad(ctx: CanvasRenderingContext2D, x1: number, y1: number, w1: number, x2: number, y2: number, w2: number, fill: string) {
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.moveTo(x1 - w1, y1)
  ctx.lineTo(x1 + w1, y1)
  ctx.lineTo(x2 + w2, y2)
  ctx.lineTo(x2 - w2, y2)
  ctx.closePath()
  ctx.fill()
}

function sky(ctx: CanvasRenderingContext2D, p: Palette, steerX: number, time: number) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON_Y)
  g.addColorStop(0, p.skyTop)
  g.addColorStop(1, p.skyLow)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, VIEW_W, HORIZON_Y + 2)
  ctx.fillStyle = p.sun
  ctx.beginPath()
  ctx.arc(VIEW_W * 0.74 - steerX * 0.05, HORIZON_Y - 70, 34, 0, Math.PI * 2)
  ctx.fill()
  // Soft clouds drifting slowly, sliding a little with the bend of the road.
  ctx.fillStyle = '#ffffff40'
  for (let n = 0; n < 5; n++) {
    const cx = ((n * 211 + time * (4 + n) - steerX * (0.1 + n * 0.02)) % (VIEW_W + 240)) - 120
    const cy = 30 + ((n * 47) % 90)
    for (const [dx, dy, r] of [[0, 0, 26], [28, 6, 20], [-26, 8, 18], [8, -10, 18]] as const) {
      ctx.beginPath()
      ctx.ellipse(cx + dx, cy + dy, r * 1.5, r * 0.62, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  // Two ridges of hills that slide with the bend of the road.
  const ridge = (colour: string, amp: number, lift: number, shift: number, seedA: number) => {
    ctx.fillStyle = colour
    ctx.beginPath()
    ctx.moveTo(0, HORIZON_Y + 2)
    for (let x = 0; x <= VIEW_W; x += 20) {
      const u = (x + shift) / 140
      const y = HORIZON_Y - lift - amp * (0.55 * Math.sin(u + seedA) + 0.3 * Math.sin(u * 2.3 + seedA * 2) + 0.15 * Math.sin(u * 5.1))
      ctx.lineTo(x, y)
    }
    ctx.lineTo(VIEW_W, HORIZON_Y + 2)
    ctx.closePath()
    ctx.fill()
  }
  ridge(p.hillFar, 34, 40, steerX * 0.15, 1.3)
  ridge(p.hill, 24, 16, steerX * 0.35, 4.1)
}

type Sprite = { z: number; draw: () => void }

function tree(ctx: CanvasRenderingContext2D, p: Palette, x: number, y: number, scale: number, big: number) {
  const h = (2.6 + big * 2.2) * scale
  const w = h * 0.42
  ctx.fillStyle = p.trunk
  ctx.fillRect(x - w * 0.09, y - h * 0.22, w * 0.18, h * 0.22)
  ctx.fillStyle = p.tree
  ctx.beginPath()
  ctx.moveTo(x, y - h)
  ctx.lineTo(x + w * 0.5, y - h * 0.28)
  ctx.lineTo(x - w * 0.5, y - h * 0.28)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(x, y - h * 0.78)
  ctx.lineTo(x + w * 0.62, y - h * 0.16)
  ctx.lineTo(x - w * 0.62, y - h * 0.16)
  ctx.closePath()
  ctx.fill()
}

function lamp(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, side: number) {
  const h = 5.2 * scale
  ctx.fillStyle = '#2b323d'
  ctx.fillRect(x - 0.12 * scale, y - h, 0.24 * scale, h)
  ctx.fillRect(x - (side > 0 ? 1.1 : 0) * scale, y - h, 1.1 * scale, 0.22 * scale)
  const hx = x - side * 0.95 * scale
  ctx.fillStyle = '#fff6c8'
  ctx.beginPath()
  ctx.arc(hx, y - h + 0.3 * scale, 0.3 * scale, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#fff6c833'
  ctx.beginPath()
  ctx.arc(hx, y - h + 0.3 * scale, 0.9 * scale, 0, Math.PI * 2)
  ctx.fill()
}

function gantry(ctx: CanvasRenderingContext2D, x: number, y: number, w: number) {
  const reach = w * 1.28
  const h = w * 1.25
  ctx.fillStyle = '#20262f'
  ctx.fillRect(x - reach - w * 0.05, y - h, w * 0.1, h)
  ctx.fillRect(x + reach - w * 0.05, y - h, w * 0.1, h)
  const bh = w * 0.34
  const cells = 24
  for (let c = 0; c < cells; c++) {
    ctx.fillStyle = c % 2 ? '#10141c' : '#ffffff'
    ctx.fillRect(x - reach + (c * 2 * reach) / cells, y - h, (2 * reach) / cells + 1, bh / 2)
    ctx.fillStyle = c % 2 ? '#ffffff' : '#10141c'
    ctx.fillRect(x - reach + (c * 2 * reach) / cells, y - h + bh / 2, (2 * reach) / cells + 1, bh / 2)
  }
}

function board(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, hue: number) {
  const w = 3.4 * scale
  const h = 1.5 * scale
  ctx.fillStyle = '#20262f'
  ctx.fillRect(x - w * 0.04, y - h * 1.9, w * 0.08, h * 1.9)
  ctx.fillStyle = `hsl(${hue} 70% 55%)`
  ctx.fillRect(x - w / 2, y - h * 2.6, w, h)
  ctx.fillStyle = '#ffffffcc'
  ctx.fillRect(x - w / 2, y - h * 1.9, w, h * 0.12)
}

/** A car seen from behind. `w` is its width on the screen in pixels; `y` is where its tyres touch the road. */
export function drawCar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, body: string, trim: string, o: { steer?: number; boosting?: boolean; braking?: boolean; mark?: string; you?: boolean } = {}) {
  const u = w / 100
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate((o.steer ?? 0) * 0.035)
  // Shadow.
  ctx.fillStyle = '#00000055'
  ctx.beginPath()
  ctx.ellipse(0, 2 * u, 54 * u, 7 * u, 0, 0, Math.PI * 2)
  ctx.fill()
  // Boost flames.
  if (o.boosting) {
    for (const sx of [-1, 1]) {
      const g = ctx.createLinearGradient(0, -22 * u, 0, 8 * u)
      g.addColorStop(0, '#fff6c8')
      g.addColorStop(0.5, '#6fd3ff')
      g.addColorStop(1, '#6fd3ff00')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(sx * 9 * u, -22 * u)
      ctx.lineTo(sx * 15 * u, -22 * u)
      ctx.lineTo(sx * 12 * u, 6 * u)
      ctx.closePath()
      ctx.fill()
    }
  }
  // Rear tyres.
  ctx.fillStyle = '#0d1016'
  for (const sx of [-1, 1]) {
    ctx.beginPath()
    ctx.roundRect(sx > 0 ? 26 * u : -46 * u, -36 * u, 20 * u, 36 * u, 5 * u)
    ctx.fill()
  }
  ctx.fillStyle = '#2b3240'
  for (const sx of [-1, 1]) ctx.fillRect(sx > 0 ? 30 * u : -42 * u, -33 * u, 12 * u, 3 * u)
  // Body: a wide floor tapering up to the airbox.
  ctx.fillStyle = body
  ctx.beginPath()
  ctx.moveTo(-28 * u, -4 * u)
  ctx.lineTo(28 * u, -4 * u)
  ctx.lineTo(20 * u, -34 * u)
  ctx.lineTo(8 * u, -52 * u)
  ctx.lineTo(-8 * u, -52 * u)
  ctx.lineTo(-20 * u, -34 * u)
  ctx.closePath()
  ctx.fill()
  // A highlight down the top of the body so it reads as a rounded, glossy shell.
  const gloss = ctx.createLinearGradient(0, -52 * u, 0, -4 * u)
  gloss.addColorStop(0, '#ffffff66')
  gloss.addColorStop(0.5, '#ffffff10')
  gloss.addColorStop(1, '#00000040')
  ctx.fillStyle = gloss
  ctx.beginPath()
  ctx.moveTo(-28 * u, -4 * u)
  ctx.lineTo(28 * u, -4 * u)
  ctx.lineTo(20 * u, -34 * u)
  ctx.lineTo(8 * u, -52 * u)
  ctx.lineTo(-8 * u, -52 * u)
  ctx.lineTo(-20 * u, -34 * u)
  ctx.closePath()
  ctx.fill()
  // Side pods.
  ctx.fillStyle = trim
  ctx.beginPath()
  ctx.moveTo(-30 * u, -6 * u)
  ctx.lineTo(-18 * u, -6 * u)
  ctx.lineTo(-14 * u, -30 * u)
  ctx.lineTo(-24 * u, -30 * u)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(30 * u, -6 * u)
  ctx.lineTo(18 * u, -6 * u)
  ctx.lineTo(14 * u, -30 * u)
  ctx.lineTo(24 * u, -30 * u)
  ctx.closePath()
  ctx.fill()
  // Engine cover stripe and driver's helmet.
  ctx.fillStyle = '#ffffffcc'
  ctx.fillRect(-2.5 * u, -50 * u, 5 * u, 40 * u)
  ctx.fillStyle = o.you ? '#ff4f6d' : '#f1f4f8'
  ctx.beginPath()
  ctx.arc(0, -52 * u, 8 * u, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#10141c'
  ctx.fillRect(-5 * u, -54 * u, 10 * u, 3 * u)
  // Rear wing.
  ctx.fillStyle = trim
  ctx.fillRect(-46 * u, -66 * u, 92 * u, 9 * u)
  ctx.fillStyle = body
  ctx.fillRect(-46 * u, -66 * u, 92 * u, 3 * u)
  ctx.fillStyle = '#1b212c'
  ctx.fillRect(-4 * u, -58 * u, 8 * u, 12 * u)
  // Rear light, bright while braking.
  ctx.fillStyle = o.braking ? '#ff3b3b' : '#a12a3a'
  ctx.fillRect(-4 * u, -26 * u, 8 * u, 6 * u)
  if (o.braking) {
    ctx.fillStyle = '#ff3b3b55'
    ctx.beginPath()
    ctx.arc(0, -23 * u, 16 * u, 0, Math.PI * 2)
    ctx.fill()
  }
  // A short letter so every rival can be told apart without colour.
  if (o.mark) {
    ctx.fillStyle = '#10141c'
    ctx.font = `800 ${Math.max(6, 14 * u)}px system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.fillText(o.mark, 0, -12 * u)
  }
  ctx.restore()
}

export function drawFrame(ctx: CanvasRenderingContext2D, track: Track, f: Frame) {
  const p = PALETTES[f.circuit]
  const slices: Slice[] = project(track, f.s, f.lat)
  const horizonShift = slices[Math.min(60, slices.length - 1)].x - VIEW_W / 2

  ctx.clearRect(0, 0, VIEW_W, VIEW_H)
  sky(ctx, p, horizonShift, f.time)
  ctx.fillStyle = p.grassA
  ctx.fillRect(0, HORIZON_Y, VIEW_W, VIEW_H - HORIZON_Y)

  const abs = (i: number) => Math.round(slices[i].s / SEG)
  const length = track.length
  for (let i = slices.length - 2; i >= 0; i--) {
    const a = slices[i]
    const b = slices[i + 1]
    const k = abs(i)
    const band = Math.floor(k / 4) % 2 === 0
    // Grass bands, then the road with kerbs on both sides.
    ctx.fillStyle = band ? p.grassA : p.grassB
    ctx.fillRect(0, b.y, VIEW_W, Math.max(1, a.y - b.y) + 1)
    const kerbA = band ? '#d8352f' : '#f1f1f1'
    quad(ctx, b.x, b.y, b.w * 1.16, a.x, a.y + 1, a.w * 1.16, kerbA)
    quad(ctx, b.x, b.y, b.w, a.x, a.y + 1, a.w, band ? '#3b4351' : '#373f4c')
    // Solid white edge lines inside the kerbs, and a darker band where tyres polish the racing line.
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#ffffffb0'
      ctx.beginPath()
      ctx.moveTo(b.x + side * b.w * 0.93, b.y)
      ctx.lineTo(b.x + side * b.w * 0.98, b.y)
      ctx.lineTo(a.x + side * a.w * 0.98, a.y + 1)
      ctx.lineTo(a.x + side * a.w * 0.93, a.y + 1)
      ctx.closePath()
      ctx.fill()
    }
    quad(ctx, b.x, b.y, b.w * 0.36, a.x, a.y + 1, a.w * 0.36, '#00000018')
    // Racing line: faint darker strip where tyres wear the surface, and dashes down the middle.
    if (Math.floor(k / 3) % 2 === 0) quad(ctx, b.x, b.y, b.w * 0.022, a.x, a.y + 1, a.w * 0.022, '#ffffffaa')
    // Distance haze: far slices melt into the colour of the sky.
    const haze = Math.pow(i / (slices.length - 1), 2) * 0.75
    if (haze > 0.02) {
      ctx.globalAlpha = haze
      ctx.fillStyle = p.skyLow
      ctx.fillRect(0, b.y, VIEW_W, Math.max(1, a.y - b.y) + 1)
      ctx.globalAlpha = 1
    }
    // Start/finish line.
    const sOnLap = ((slices[i].s % length) + length) % length
    if (sOnLap < SEG * 1.2 || sOnLap > length - SEG * 0.2) {
      const cells = 10
      for (let c = 0; c < cells; c++) {
        const t0 = -1 + (2 * c) / cells
        const t1 = -1 + (2 * (c + 1)) / cells
        const fill = c % 2 === 0 ? '#ffffff' : '#10141c'
        ctx.fillStyle = fill
        ctx.beginPath()
        ctx.moveTo(b.x + t0 * b.w, b.y)
        ctx.lineTo(b.x + t1 * b.w, b.y)
        ctx.lineTo(a.x + t1 * a.w, a.y + 1)
        ctx.lineTo(a.x + t0 * a.w, a.y + 1)
        ctx.closePath()
        ctx.fill()
      }
    }
  }

  // Everything standing beside or on the road, drawn far to near.
  const sprites: Sprite[] = []
  for (let i = 1; i < slices.length - 1; i++) {
    const k = abs(i)
    if (k % 5 !== 0) continue
    const sl = slices[i]
    const side = hash(k) < 0.5 ? -1 : 1
    const far = 1.55 + hash(k + 7) * 2.6
    const x = sl.x + side * far * ROAD * sl.scale
    const kind = hash(k + 13)
    sprites.push({
      z: i,
      draw: () => {
        if (kind < 0.7) tree(ctx, p, x, sl.y, sl.scale, hash(k + 3))
        else if (kind < 0.85) lamp(ctx, x - side * 0.4 * ROAD * sl.scale, sl.y, sl.scale, side)
        else board(ctx, x - side * 0.5 * ROAD * sl.scale, sl.y, sl.scale, Math.floor(hash(k + 5) * 360))
      },
    })
  }
  // The start gantry straddling the road at the line, when it is in view.
  for (let i = 1; i < slices.length - 1; i++) {
    const on = ((slices[i].s % length) + length) % length
    if (on < SEG * 1.2 || on > length - SEG * 0.2) {
      const sl = slices[i]
      sprites.push({ z: i, draw: () => gantry(ctx, sl.x, sl.y, sl.w) })
      break
    }
  }
  f.rivals.forEach((r, idx) => {
    // The shortest way round the lap, so a rival just behind or just ahead is placed correctly.
    let rel = (((r.s - f.s) % length) + length) % length
    if (rel > length / 2) rel -= length
    const pos = place(slices, f.s + rel, rivalLat(idx))
    if (!pos) return
    const c = RIVAL_COLOURS[idx % RIVAL_COLOURS.length]
    const z = (rel / SEG) + 0.5
    sprites.push({
      z,
      draw: () => drawCar(ctx, pos.x, pos.y, 0.62 * ROAD * pos.scale * 2.2, c.body, c.trim, { mark: c.mark }),
    })
  })
  sprites.sort((a, b) => b.z - a.z)
  for (const s of sprites) s.draw()

  // Speed streaks at the edges while boosting.
  if (f.boosting) {
    ctx.strokeStyle = '#d8f4ff88'
    ctx.lineWidth = 2
    for (let n = 0; n < 16; n++) {
      const a = (hash(n + 99) * 2 - 1) * Math.PI
      const phase = ((f.time * 2.4 + hash(n)) % 1)
      const r0 = 180 + phase * 360
      const r1 = r0 + 60 + phase * 90
      const cx = VIEW_W / 2
      const cy = HORIZON_Y + 40
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.7)
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.7)
      ctx.stroke()
    }
  }

  // The player's car, a little below the middle of the bottom edge.
  const bob = f.speed > 1 ? Math.sin(f.time * 38) * 1.2 : 0
  drawCar(ctx, VIEW_W / 2, VIEW_H - 18 + bob, 210, '#ff4f6d', '#6b1020', { steer: f.steer, boosting: f.boosting, braking: false, you: true })
  if (f.sliding) {
    // Tyre smoke: puffs that rise and fade, restarting every half second.
    for (const sx of [-1, 1]) {
      for (let n = 0; n < 5; n++) {
        const t = ((f.time * 2 + n / 5 + (sx > 0 ? 0.1 : 0)) % 1)
        ctx.fillStyle = `rgba(232,232,232,${0.45 * (1 - t)})`
        ctx.beginPath()
        ctx.arc(VIEW_W / 2 + sx * (80 + t * 26), VIEW_H - 22 - t * 34, 12 + t * 22, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }
  // The faster you go, the more the edges of the picture darken and the world rushes past.
  const rush = Math.min(1, Math.max(0, f.speed / 18))
  if (rush > 0.35) {
    const v = ctx.createRadialGradient(VIEW_W / 2, VIEW_H * 0.55, VIEW_H * 0.35, VIEW_W / 2, VIEW_H * 0.55, VIEW_W * 0.62)
    v.addColorStop(0, '#00000000')
    v.addColorStop(1, `rgba(0,0,0,${0.5 * (rush - 0.3)})`)
    ctx.fillStyle = v
    ctx.fillRect(0, 0, VIEW_W, VIEW_H)
  }

  drawMap(ctx, track, f)
}

/** Small map of the whole lap in the top-right corner, with a dot per car. */
function drawMap(ctx: CanvasRenderingContext2D, track: Track, f: Frame) {
  const w = 150
  const h = 90
  const x0 = VIEW_W - w - 14
  const y0 = 14
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 0; i < track.x.length; i++) {
    minX = Math.min(minX, track.x[i])
    maxX = Math.max(maxX, track.x[i])
    minY = Math.min(minY, track.y[i])
    maxY = Math.max(maxY, track.y[i])
  }
  const sc = Math.min((w - 16) / (maxX - minX), (h - 16) / (maxY - minY))
  const ox = x0 + w / 2 - ((minX + maxX) / 2) * sc
  const oy = y0 + h / 2 - ((minY + maxY) / 2) * sc
  ctx.fillStyle = '#0b1220bb'
  ctx.beginPath()
  ctx.roundRect(x0, y0, w, h, 10)
  ctx.fill()
  ctx.strokeStyle = '#dbe3f0'
  ctx.lineWidth = 4
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let i = 0; i < track.x.length; i++) {
    const px = ox + track.x[i] * sc
    const py = oy + track.y[i] * sc
    if (i) ctx.lineTo(px, py)
    else ctx.moveTo(px, py)
  }
  ctx.closePath()
  ctx.stroke()
  const at = (s: number) => {
    const i = Math.floor((((s % track.length) + track.length) % track.length / track.length) * track.x.length) % track.x.length
    return { x: ox + track.x[i] * sc, y: oy + track.y[i] * sc }
  }
  f.rivals.forEach((r, idx) => {
    const q = at(r.s)
    ctx.fillStyle = RIVAL_COLOURS[idx % RIVAL_COLOURS.length].body
    ctx.beginPath()
    ctx.arc(q.x, q.y, 3.6, 0, Math.PI * 2)
    ctx.fill()
  })
  const me = at(f.s)
  ctx.fillStyle = '#ff4f6d'
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(me.x, me.y, 4.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
}
