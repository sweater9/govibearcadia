import { useEffect, useRef, type RefObject } from 'react'
import { createRandom } from '../../lib/rng'
import { changes } from './fx'
import { COLS, enemyPos, ENEMY_H, ENEMY_W, BULLET_H, BULLET_W, H, SHIP_H, SHIP_Y, SHOT_W, W, type DefenderState } from './rules'

/**
 * Paints Space Defender: drifting stars, drawn invaders and ship, glowing shots, sparks, score pops and shake.
 * Decoration only. It reads the game state and never writes it; the plain elements in SpaceDefender.tsx still
 * hold every position. The sky fills the whole panel while the fight keeps its own 320 x 420 field, so the
 * wider picture does not make the game easier or harder.
 */

const ROW_COLOURS = ['#ff5c9a', '#ffa24c', '#4ee39a', '#3fb37f']
const CYAN = '#5ee7ff'
const PINK = '#ff5c9a'
/** The sprites are drawn at about twice field size. */
const SPRITE = 0.56

type Spark = { x: number; y: number; vx: number; vy: number; life: number; colour: string; r: number }
type Pop = { x: number; y: number; text: string; life: number }
type Star = { x: number; y: number; layer: 0 | 1 | 2; twinkle: number }

const darker = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(c * (1 - k))).join(',')})`
}

/** Soft round glows, drawn once per colour: canvas shadows on every sprite are too slow on phones. */
const glows = new Map<string, HTMLCanvasElement>()
function glow(c: CanvasRenderingContext2D, colour: string, x: number, y: number, r: number, alpha: number) {
  let g = glows.get(colour)
  if (!g) {
    g = document.createElement('canvas')
    g.width = g.height = 64
    const gc = g.getContext('2d')!
    const fill = gc.createRadialGradient(32, 32, 0, 32, 32, 32)
    fill.addColorStop(0, colour)
    fill.addColorStop(1, `${colour}00`)
    gc.fillStyle = fill
    gc.fillRect(0, 0, 64, 64)
    glows.set(colour, g)
  }
  c.globalAlpha = alpha
  c.drawImage(g, x - r, y - r, r * 2, r * 2)
  c.globalAlpha = 1
}

function alien(c: CanvasRenderingContext2D, x: number, y: number, row: number, i: number, t: number, shipX: number) {
  const colour = ROW_COLOURS[row]
  const phase = i * 1.7
  const leg = Math.sin(t * 10 + phase) * 3
  glow(c, colour, x, y, 19, 0.45)
  c.save()
  c.translate(x, y + Math.sin(t * 4 + phase) * 0.8)
  c.scale(SPRITE, SPRITE)
  const body = c.createLinearGradient(0, -14, 0, 14)
  body.addColorStop(0, '#ffffff')
  body.addColorStop(0.25, colour)
  body.addColorStop(1, darker(colour, 0.45))
  c.fillStyle = body
  c.strokeStyle = colour
  c.lineCap = 'round'
  c.lineWidth = 2.4
  c.beginPath()
  if (row === 0) {
    // Crab: claws up, legs out.
    c.moveTo(-14, 4); c.lineTo(-21, 10 + leg)
    c.moveTo(14, 4); c.lineTo(21, 10 - leg)
    c.moveTo(-14, -4); c.quadraticCurveTo(-24, -10, -19, -15)
    c.moveTo(14, -4); c.quadraticCurveTo(24, -10, 19, -15)
    c.stroke()
    c.beginPath(); c.ellipse(0, 0, 16, 11, 0, 0, Math.PI * 2); c.fill()
  } else if (row === 1) {
    // Squid: a dome with tentacles.
    c.lineWidth = 3
    for (let k = -2; k <= 2; k++) { c.moveTo(k * 5, 3); c.quadraticCurveTo(k * 5 + leg, 10, k * 6, 15) }
    c.stroke()
    c.beginPath(); c.moveTo(-14, 5); c.quadraticCurveTo(-15, -14, 0, -14); c.quadraticCurveTo(15, -14, 14, 5); c.closePath(); c.fill()
  } else {
    // Beetle: a split shell and four legs.
    for (const s of [-1, 1]) { c.moveTo(s * 12, -2); c.lineTo(s * 20, -6 + leg * s); c.moveTo(s * 12, 5); c.lineTo(s * 20, 9 - leg * s) }
    c.stroke()
    c.beginPath(); c.ellipse(0, 0, 15, 12, 0, 0, Math.PI * 2); c.fill()
    c.strokeStyle = darker(colour, 0.5)
    c.lineWidth = 2
    c.beginPath(); c.moveTo(0, 3); c.lineTo(0, 11); c.stroke()
  }
  // The eyes follow the ship.
  const look = Math.max(-1.5, Math.min(1.5, (shipX - x) / 40))
  const ey = row === 1 ? -4 : -2
  for (const s of [-1, 1]) {
    c.fillStyle = '#fff'
    c.beginPath(); c.arc(s * 6, ey, 4, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#120a2a'
    c.beginPath(); c.arc(s * 6 + look, ey + 1.2, 2, 0, Math.PI * 2); c.fill()
  }
  c.restore()
}

function ship(c: CanvasRenderingContext2D, x: number, tilt: number, flame: number, faded: boolean) {
  const y = SHIP_Y + SHIP_H / 2 + 1
  c.save()
  if (faded) c.globalAlpha = 0.4
  else glow(c, CYAN, x, y, 24, 0.4)
  c.translate(x, y)
  c.rotate(tilt * 0.25)
  c.scale(SPRITE, SPRITE)
  const fire = c.createLinearGradient(0, 11, 0, 12 + 24 * flame)
  fire.addColorStop(0, '#fffffff2')
  fire.addColorStop(0.3, '#5ee7ffe6')
  fire.addColorStop(1, '#5ee7ff00')
  c.fillStyle = fire
  c.beginPath(); c.moveTo(-6, 11); c.lineTo(0, 12 + 24 * flame); c.lineTo(6, 11); c.fill()
  const hull = c.createLinearGradient(-22, 0, 22, 0)
  hull.addColorStop(0, '#2a7fb0')
  hull.addColorStop(0.5, '#e6fbff')
  hull.addColorStop(1, '#2a7fb0')
  c.fillStyle = hull
  c.beginPath()
  const half: [number, number][] = [[7, -6], [24, 8], [24, 13], [8, 9], [5, 13]]
  c.moveTo(0, -22)
  half.forEach(([px, py]) => c.lineTo(px, py))
  ;[...half].reverse().forEach(([px, py]) => c.lineTo(-px, py))
  c.closePath()
  c.fill()
  c.fillStyle = PINK
  c.fillRect(-25, 4, 3, 10)
  c.fillRect(22, 4, 3, 10)
  const glass = c.createLinearGradient(0, -12, 0, 2)
  glass.addColorStop(0, '#c8f6ff')
  glass.addColorStop(1, '#1b3f8a')
  c.fillStyle = glass
  c.beginPath(); c.ellipse(0, -5, 3.5, 7, 0, 0, Math.PI * 2); c.fill()
  c.restore()
}

export function DefenderCanvas({ state, frozen, field }: { state: RefObject<DefenderState>; frozen: boolean; field: RefObject<HTMLElement> }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const still = useRef(frozen)
  useEffect(() => { still.current = frozen }, [frozen])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || /jsdom/i.test(navigator.userAgent)) return
    const c = canvas.getContext('2d', { alpha: false })
    if (!c) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    // Decoration has its own random stream, so it can never shift what a seeded game deals.
    const rnd = createRandom('space-defender-fx')
    const stars: Star[] = Array.from({ length: 200 }, (_, i) => ({ x: rnd(), y: rnd(), layer: (i % 4 === 0 ? 0 : i % 2 ? 2 : 1) as Star['layer'], twinkle: rnd() * 6 }))
    const font = getComputedStyle(canvas).fontFamily || 'system-ui, sans-serif'
    const sky = document.createElement('canvas')
    let sparks: Spark[] = []
    let pops: Pop[] = []
    let shake = 0
    let tilt = 0
    let t = 0
    let prev = state.current!
    let last = -1
    let raf = 0

    // Measured only when the size changes: reading the layout on every frame is slow.
    let box = canvas.getBoundingClientRect()
    let area = field.current?.getBoundingClientRect()
    const sizes = new ResizeObserver(() => {
      box = canvas.getBoundingClientRect()
      area = field.current?.getBoundingClientRect()
    })
    sizes.observe(canvas)
    if (field.current) sizes.observe(field.current)

    const burst = (x: number, y: number, colour: string, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = rnd() * Math.PI * 2
        const v = 25 + rnd() * 110
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.35 + rnd() * 0.45, colour, r: 0.7 + rnd() * 1.3 })
      }
    }

    const paint = (now: number) => {
      raf = requestAnimationFrame(paint)
      const real = last < 0 ? 0 : Math.min(0.05, (now - last) / 1000)
      last = now
      const dt = still.current ? 0 : real
      t += dt
      const s = state.current!

      // Effects come from what changed since the last picture.
      const { kills, hit } = changes(prev, s)
      for (const k of kills) {
        if (!reduced) burst(k.x, k.y, ROW_COLOURS[k.row], 16)
        pops.push({ x: k.x, y: k.y, text: `+${k.points}`, life: 0.8 })
      }
      if (hit && !reduced) { shake = 0.35; burst(s.shipX, SHIP_Y + SHIP_H / 2, CYAN, 26) }
      const vx = dt > 0 ? (s.shipX - prev.shipX) / dt : 0
      tilt += (Math.max(-1, Math.min(1, vx / 260)) - tilt) * Math.min(1, dt * 10)
      prev = s

      const drag = Math.pow(0.08, dt)
      for (const p of sparks) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= drag; p.vy *= drag; p.life -= dt }
      sparks = sparks.filter((p) => p.life > 0)
      for (const p of pops) { if (!reduced) p.y -= 20 * dt; p.life -= dt }
      pops = pops.filter((p) => p.life > 0)
      shake = Math.max(0, shake - dt)

      // Size: the canvas covers the panel at full sharpness; the field sits inside it.
      if (!area || !box.width || !area.height) return
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const pw = Math.round(box.width * dpr)
      const ph = Math.round(box.height * dpr)
      if (canvas.width !== pw) canvas.width = pw
      if (canvas.height !== ph) canvas.height = ph

      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      const vw = box.width
      const vh = box.height
      // The sky behind the stars never changes, so it is painted once per size and copied.
      if (sky.width !== pw || sky.height !== ph) {
        sky.width = pw
        sky.height = ph
        const k = sky.getContext('2d')!
        k.setTransform(dpr, 0, 0, dpr, 0, 0)
        const fill = k.createLinearGradient(0, 0, 0, vh)
        fill.addColorStop(0, '#140b33')
        fill.addColorStop(1, '#05030d')
        k.fillStyle = fill
        k.fillRect(0, 0, vw, vh)
        glow(k, PINK, vw * 0.22, vh * 0.3, Math.max(vw, vh) * 0.42, 0.17)
        glow(k, CYAN, vw * 0.8, vh * 0.62, Math.max(vw, vh) * 0.45, 0.13)
      }
      c.drawImage(sky, 0, 0, vw, vh)
      // Fewer stars on a narrow screen, so a phone's sky is not crowded.
      const shownStars = Math.min(stars.length, Math.round((vw * vh) / 2200))
      for (let i = 0; i < shownStars; i++) {
        const star = stars[i]
        const speed = reduced ? 0 : [0.045, 0.025, 0.011][star.layer]
        const y = ((star.y + t * speed) % 1) * vh
        c.globalAlpha = (reduced ? 0.8 : 0.6 + 0.4 * Math.sin(t * 2 + star.twinkle)) * [1, 0.75, 0.5][star.layer]
        c.fillStyle = star.layer ? '#cfd8ff' : '#ffffff'
        c.beginPath(); c.arc(star.x * vw, y, [1.5, 1.05, 0.7][star.layer], 0, Math.PI * 2); c.fill()
      }
      c.globalAlpha = 1

      // From here on, draw in field units.
      const scale = area.height / H
      const ox = area.left - box.left
      const oy = area.top - box.top
      c.translate(ox, oy)
      c.scale(scale, scale)
      if (ox > 8) {
        // The field's side walls, where the ship and the formation turn back.
        for (const x of [0, W]) {
          const wall = c.createLinearGradient(0, 0, 0, H)
          wall.addColorStop(0, '#5ee7ff00')
          wall.addColorStop(0.5, '#5ee7ff55')
          wall.addColorStop(1, '#5ee7ff00')
          c.fillStyle = wall
          c.fillRect(x - 0.5, 0, 1, H)
        }
      }
      if (shake > 0) { const m = shake * 14; c.translate((rnd() - 0.5) * m, (rnd() - 0.5) * m) }

      const motion = reduced ? 0 : t
      s.enemies.forEach((up, i) => {
        if (!up) return
        const p = enemyPos(s, i)
        alien(c, p.x + ENEMY_W / 2, p.y + ENEMY_H / 2, Math.floor(i / COLS), i, motion, s.shipX)
      })
      for (const b of s.bullets) {
        const x = b.x + BULLET_W / 2
        glow(c, CYAN, x, b.y + 4, 9, 0.7)
        const beam = c.createLinearGradient(0, b.y, 0, b.y + BULLET_H + 9)
        beam.addColorStop(0, '#ffffff')
        beam.addColorStop(0.3, '#5ee7ffe6')
        beam.addColorStop(1, '#5ee7ff00')
        c.fillStyle = beam
        c.fillRect(b.x, b.y, BULLET_W, BULLET_H + 9)
      }
      for (const b of s.shots) {
        const x = b.x + SHOT_W / 2
        const y = b.y + BULLET_H - 3
        glow(c, PINK, x, y, 10, 0.85)
        c.fillStyle = '#ff5c9a80'
        c.beginPath(); c.arc(x, y - 5, 1.9, 0, Math.PI * 2); c.arc(x, y - 9, 1.3, 0, Math.PI * 2); c.fill()
        c.fillStyle = '#ffd6e6'
        c.beginPath(); c.arc(x, y, 2.7, 0, Math.PI * 2); c.fill()
      }
      if (s.status !== 'lost' || s.lives > 0) {
        const flicker = reduced ? 1 : 0.85 + 0.25 * Math.sin(t * 40) * Math.sin(t * 23)
        const faded = s.invuln > 0 && (reduced || Math.floor(s.invuln * 10) % 2 === 0)
        ship(c, s.shipX, reduced ? 0 : tilt, flicker, faded)
      }

      c.globalCompositeOperation = 'lighter'
      for (const p of sparks) {
        c.globalAlpha = Math.min(1, p.life * 2)
        c.fillStyle = p.colour
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill()
      }
      c.globalCompositeOperation = 'source-over'
      c.font = `800 10px ${font}`
      c.textAlign = 'center'
      c.fillStyle = '#ffd166'
      for (const p of pops) { c.globalAlpha = Math.min(1, p.life * 1.6); c.fillText(p.text, p.x, p.y) }
      c.globalAlpha = 1
    }
    raf = requestAnimationFrame(paint)
    return () => { cancelAnimationFrame(raf); sizes.disconnect() }
  }, [state, field])

  return <canvas ref={ref} className="sd-canvas" aria-hidden="true" />
}
