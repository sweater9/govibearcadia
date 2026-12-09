import { useEffect, useRef } from 'react'
import { createRandom } from '../lib/rng'

const COLOURS = ['#ff6b8b', '#ffc247', '#6fd3ff', '#7bd88f', '#c792ff', '#ffffff']
const COUNT = 90
const LIFE_MS = 2200

/**
 * A short burst of confetti over the nearest positioned parent when `active` turns true. Purely visual:
 * it never touches game state, is hidden from assistive tech, and does nothing when the person prefers reduced motion.
 */
export function Celebrate({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!active || !canvas) return
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rand = createRandom()
    const w = (canvas.width = canvas.clientWidth || 600)
    const h = (canvas.height = canvas.clientHeight || 360)
    const parts = Array.from({ length: COUNT }, (_, i) => {
      const a = -Math.PI / 2 + (rand() - 0.5) * 1.9
      const v = 260 + rand() * 360
      return { x: w / 2, y: h * 0.55, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 3 + rand() * 4, rot: rand() * 6, vr: (rand() - 0.5) * 12, c: COLOURS[i % COLOURS.length] }
    })
    const t0 = performance.now()
    let last = t0
    let raf = 0
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const age = now - t0
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.vy += 620 * dt
        p.vx *= 1 - 0.8 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.rot += p.vr * dt
        ctx.globalAlpha = Math.max(0, 1 - age / LIFE_MS)
        ctx.fillStyle = p.c
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r)
        ctx.restore()
      }
      if (age < LIFE_MS) raf = requestAnimationFrame(frame)
      else ctx.clearRect(0, 0, w, h)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, w, h)
    }
  }, [active])
  return <canvas ref={ref} className="celebrate" aria-hidden="true" />
}
