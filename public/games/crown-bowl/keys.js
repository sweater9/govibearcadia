// Added for the arcade: play with the keyboard. The game reads a swipe, so the keys make one.
// Left and Right move the ball, Space rolls it; hold A or D while rolling to curve it.
const canvas = document.getElementById('game-canvas')
const held = new Set()
let x = 0.5
const inMenu = () => !!document.querySelector('.cb-overlay:not(.hidden)')
const at = (type, target, cx, cy) => target.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: cx, clientY: cy }))

addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  held.add(e.code)
  if (inMenu()) return
  const y = innerHeight * 0.8
  if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
    e.preventDefault()
    x = Math.min(0.9, Math.max(0.1, x + (e.code === 'ArrowLeft' ? -0.02 : 0.02)))
    // A press that does not travel only places the ball.
    at('pointerdown', canvas, x * innerWidth, y)
    at('pointerup', window, x * innerWidth, y)
  }
  if (e.code === 'Space' && !e.repeat) {
    e.preventDefault()
    const curve = (held.has('KeyD') ? 1 : 0) - (held.has('KeyA') ? 1 : 0)
    const to = x * innerWidth + curve * 0.06 * Math.max(200, innerWidth * 0.4)
    at('pointerdown', canvas, x * innerWidth, y)
    at('pointermove', canvas, to, y - 170)
    at('pointerup', window, to, y - 170)
  }
})
addEventListener('keyup', (e) => {
  held.delete(e.code)
  // Space must not also press the last button clicked.
  if (e.code === 'Space' && !inMenu()) e.preventDefault()
})
addEventListener('blur', () => held.clear())
addEventListener('pointerdown', (e) => {
  if (e.isTrusted && e.target === canvas) x = Math.min(0.9, Math.max(0.1, e.clientX / innerWidth))
})
