import { afterEach, describe, expect, it, vi } from 'vitest'
import { attachGameSound, isSoundOn, isWinText, playSound, setSoundOn, startEngine } from './sound'

afterEach(() => localStorage.clear())

describe('sound', () => {
  it('is off until the player turns it on, and remembers the choice', () => {
    expect(isSoundOn()).toBe(false)
    setSoundOn(true)
    expect(isSoundOn()).toBe(true)
    setSoundOn(false)
    expect(isSoundOn()).toBe(false)
  })
  it('tells wins from losses by the panel heading', () => {
    for (const t of ['You win!', 'Perfect sync! Score 5', 'Board cleared']) expect(isWinText(t)).toBe(true)
    for (const t of ['Computer wins', 'Signal lost', 'Draw', 'Boom']) expect(isWinText(t)).toBe(false)
  })
  it('never throws when there is no audio support', () => {
    const root = document.createElement('div')
    root.innerHTML = '<button>x</button>'
    const off = attachGameSound(root)
    root.querySelector('button')!.click()
    root.insertAdjacentHTML('beforeend', '<div class="game-over"><h3>You win!</h3></div>')
    off()
  })
  it('vibrates for the events worth feeling, only while sound is on, and never for a plain tap', () => {
    const vibrate = vi.fn()
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true })
    playSound('capture')
    expect(vibrate).not.toHaveBeenCalled() // sound is off
    setSoundOn(true)
    playSound('tap')
    expect(vibrate).not.toHaveBeenCalled()
    playSound('capture')
    playSound('rattle')
    expect(vibrate).toHaveBeenCalledTimes(2)
    delete (navigator as unknown as { vibrate?: unknown }).vibrate
  })
  it('plays the end tune for a game kit end card, judged by its result, and stays quiet for a start card', async () => {
    const vibrate = vi.fn()
    Object.defineProperty(navigator, 'vibrate', { value: vibrate, configurable: true })
    setSoundOn(true)
    const root = document.createElement('div')
    const off = attachGameSound(root)
    root.innerHTML = '<div class="kit-panel"><strong>Kite Fight</strong><button>Fly</button></div>'
    await new Promise((r) => setTimeout(r))
    expect(vibrate).not.toHaveBeenCalled()
    root.innerHTML = '<div class="kit-panel" data-game-result="lose"><strong>You win the shootout? Not this time</strong></div>'
    await new Promise((r) => setTimeout(r))
    expect(vibrate).toHaveBeenLastCalledWith(120)
    root.innerHTML = ''
    await new Promise((r) => setTimeout(r))
    root.innerHTML = '<div class="kit-panel" data-game-result="win"><strong>Course complete</strong></div>'
    await new Promise((r) => setTimeout(r))
    expect(vibrate).toHaveBeenLastCalledWith([30, 60, 30, 60, 70])
    off()
    setSoundOn(false)
    delete (navigator as unknown as { vibrate?: unknown }).vibrate
  })
  it('plays the new board sounds without throwing when there is no audio support', () => {
    setSoundOn(true)
    for (const n of ['clack', 'capture', 'rattle'] as const) expect(() => playSound(n)).not.toThrow()
  })
  it('the engine does nothing while sound is off, and is safe without audio support when on', () => {
    const quiet = startEngine()
    expect(() => { quiet.set(1); quiet.stop() }).not.toThrow()
    setSoundOn(true)
    const e = startEngine()
    expect(() => { e.set(0.5); e.stop() }).not.toThrow()
  })
})
