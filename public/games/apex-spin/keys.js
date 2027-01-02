// Added for the arcade: play with the keyboard. The game follows the pointer, so held arrow keys (or WASD) move one.
// Space serves, which the game already handles itself.
const KEYS = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }
const held = new Set()
let x = 0.5
let y = 0.6
let last = 0
let running = false
const inMenu = () => document.body.classList.contains('menu-open')
const clamp = (v) => Math.min(0.98, Math.max(0.02, v))

function tick(now) {
  if (!held.size || inMenu()) {
    running = false
    return
  }
  const dt = Math.min(50, now - last) / 1000
  last = now
  for (const code of held) {
    x = clamp(x + KEYS[code][0] * dt * 0.95)
    y = clamp(y + KEYS[code][1] * dt * 0.95)
  }
  window.dispatchEvent(new PointerEvent('pointermove', { clientX: x * innerWidth, clientY: y * innerHeight }))
  requestAnimationFrame(tick)
}
addEventListener('keydown', (e) => {
  if (!KEYS[e.code] || inMenu() || e.ctrlKey || e.metaKey || e.altKey) return
  e.preventDefault()
  held.add(e.code)
  if (running) return
  running = true
  last = performance.now()
  requestAnimationFrame(tick)
})
addEventListener('keyup', (e) => held.delete(e.code))
addEventListener('blur', () => held.clear())
// Carry on from wherever the mouse or finger left the paddle.
addEventListener('pointermove', (e) => {
  if (!e.isTrusted) return
  x = clamp(e.clientX / innerWidth)
  y = clamp(e.clientY / innerHeight)
})
