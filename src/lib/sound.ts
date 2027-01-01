/**
 * Optional sound effects, generated in the browser (no files, no network). Off by default; the choice is remembered on this device.
 * `attachGameSound` listens to a game's container, so every game gets sound without its own code.
 */
const KEY = 'govibearcadia.sound'
type Tone = [freq: number, ms: number, delay?: number]

export const SOUNDS = {
  tap: [[520, 40]],
  move: [[330, 60]],
  good: [[660, 70]],
  bad: [[196, 150]],
  win: [[523, 110], [659, 110, 110], [784, 110, 220], [1047, 220, 330]],
  lose: [[330, 160], [262, 160, 150], [196, 280, 300]],
  coin: [[880, 50], [1175, 80, 50]],
  key: [[698, 60], [880, 60, 60], [1047, 90, 120]],
  hit: [[150, 140], [110, 160, 90]],
  power: [[440, 60], [554, 60, 60], [659, 60, 120], [880, 120, 180]],
  door: [[262, 70], [392, 110, 70]],
  // Board-game sounds: a low thump under a burst of filtered noise (BURSTS below) reads as wood on wood.
  clack: [[170, 70]],
  capture: [[120, 130], [90, 110, 60]],
  rattle: [],
} as const satisfies Record<string, readonly Tone[]>
export type SoundName = keyof typeof SOUNDS

/** Short bursts of band-passed noise: [centre Hz, Q, length ms, delay ms, loudness]. */
type Burst = [freq: number, q: number, ms: number, delay?: number, gain?: number]
const BURSTS: Partial<Record<SoundName, readonly Burst[]>> = {
  clack: [[1900, 3, 40, 0, 0.5]],
  capture: [[1400, 2.5, 60, 0, 0.6], [2300, 3, 40, 70, 0.35]],
  // Dice tumbling: a handful of clicks that thin out and get quieter.
  rattle: [[2600, 4, 28, 0, 0.5], [2100, 4, 28, 70, 0.45], [2800, 4, 28, 140, 0.4], [2200, 4, 28, 230, 0.32], [2700, 4, 28, 340, 0.25], [1900, 4, 40, 480, 0.4]],
}

/** Phone vibration to go with a sound, in ms. Only for the events worth feeling, never plain taps. */
const BUZZ: Partial<Record<SoundName, number | number[]>> = {
  clack: 8,
  capture: [16, 30, 22],
  rattle: [10, 50, 10, 60, 10, 70, 14],
  win: [30, 60, 30, 60, 70],
  lose: 120,
  hit: 40,
  bad: 30,
  key: 20,
  power: 20,
}

export function isSoundOn(): boolean {
  try {
    return localStorage.getItem(KEY) === 'on'
  } catch {
    return false
  }
}
export function setSoundOn(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* private mode: the choice just is not remembered */
  }
}

let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null

function playBursts(c: AudioContext, name: SoundName, t0: number) {
  const bursts = BURSTS[name]
  if (!bursts) return
  noise ??= (() => {
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.2), c.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1 // sound texture only, never game logic
    return buf
  })()
  for (const [freq, q, ms, delay = 0, level = 0.5] of bursts) {
    const src = c.createBufferSource()
    src.buffer = noise
    const filter = c.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = freq
    filter.Q.value = q
    const gain = c.createGain()
    const start = t0 + delay / 1000
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(level * 0.5, start + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + ms / 1000)
    src.connect(filter).connect(gain).connect(c.destination)
    src.start(start)
    src.stop(start + ms / 1000 + 0.02)
  }
}

function buzz(name: SoundName) {
  const pattern = BUZZ[name]
  if (pattern === undefined || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(pattern)
  } catch {
    /* haptics are a nicety */
  }
}

export function playSound(name: SoundName) {
  if (!isSoundOn()) return
  buzz(name)
  const Ctor = typeof window === 'undefined' ? undefined : (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
  if (!Ctor) return
  try {
    ctx ??= new Ctor()
    void ctx.resume()
    const t0 = ctx.currentTime
    for (const [freq, ms, delay = 0] of SOUNDS[name] as readonly Tone[]) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const start = t0 + delay / 1000
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.01)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + ms / 1000)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + ms / 1000 + 0.02)
    }
    playBursts(ctx, name, t0)
  } catch {
    /* audio is a nicety: never let it break a game */
  }
}

/** Win or lose, judged from the end-of-game panel's heading. */
export const isWinText = (text: string) => /\b(win|wins|won|perfect|cleared|solved|victory)\b/i.test(text) && !/computer wins/i.test(text)

/** Taps and keys make a soft click; an end-of-game panel plays a win or lose tune. Returns a cleanup function. */
export function attachGameSound(root: HTMLElement): () => void {
  const onTap = (e: Event) => {
    const el = e.target as HTMLElement | null
    if (el?.closest('button, [role="button"]') && !el.closest('.game-over')) playSound('tap')
  }
  const onKey = (e: KeyboardEvent) => {
    // A held key repeats many times a second; one move sound per press is enough.
    if (e.repeat) return
    if (/^(Arrow|[1-9]$| $)/.test(e.key) || e.key === ' ') playSound('move')
  }
  root.addEventListener('click', onTap)
  addEventListener('keydown', onKey)
  let announced = false
  const observer = new MutationObserver(() => {
    const panel = root.querySelector('.game-over, .win-message, [data-game-result]')
    if (!panel && announced) announced = false
    if (panel && !announced) {
      announced = true
      const result = panel.getAttribute('data-game-result')
      playSound(result ? (result === 'win' ? 'win' : 'lose') : isWinText(panel.textContent ?? '') || panel.matches('.win-message') ? 'win' : 'lose')
    }
  })
  observer.observe(root, { childList: true, subtree: true })
  return () => {
    root.removeEventListener('click', onTap)
    removeEventListener('keydown', onKey)
    observer.disconnect()
  }
}

/**
 * A continuous engine note for racing games: a low saw wave whose pitch follows speed. Only runs while sound is on;
 * `set` can be called every frame. Call `stop` when the race ends or the game unmounts.
 */
export function startEngine(): { set: (speed01: number) => void; stop: () => void } {
  const none = { set: () => {}, stop: () => {} }
  if (!isSoundOn()) return none
  const Ctor = typeof window === 'undefined' ? undefined : (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
  if (!Ctor) return none
  try {
    ctx ??= new Ctor()
    void ctx.resume()
    const c = ctx
    const osc = c.createOscillator()
    const filter = c.createBiquadFilter()
    const gain = c.createGain()
    osc.type = 'sawtooth'
    osc.frequency.value = 55
    filter.type = 'lowpass'
    filter.frequency.value = 420
    gain.gain.value = 0.0001
    osc.connect(filter).connect(gain).connect(c.destination)
    osc.start()
    return {
      set: (v) => {
        const x = Math.max(0, Math.min(1.4, v))
        const t = c.currentTime
        osc.frequency.setTargetAtTime(55 + x * 120, t, 0.05)
        filter.frequency.setTargetAtTime(380 + x * 900, t, 0.05)
        gain.gain.setTargetAtTime(0.025 + x * 0.04, t, 0.05)
      },
      stop: () => {
        try {
          gain.gain.setTargetAtTime(0.0001, c.currentTime, 0.04)
          osc.stop(c.currentTime + 0.3)
        } catch {
          /* already stopped */
        }
      },
    }
  } catch {
    return none
  }
}
