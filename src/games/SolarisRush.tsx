import { useCallback, useRef, type ComponentType } from 'react'
import { Maximize2 } from 'lucide-react'
import type { GameProps } from '../types'
import './solaris/solaris.css'

/**
 * Solaris Rush ships as a finished, self-contained bundle (public/games/solaris-rush), so it is embedded rather than
 * rebuilt. It makes no network requests and keeps its own progress on this device. Because the bundle has no
 * source here, it cannot report a result: it never calls onFinish.
 */
export const SolarisRush: ComponentType<GameProps> = () => {
  const wrap = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)

  // Keys only reach the game while its frame has focus.
  const focusGame = useCallback(() => frame.current?.contentWindow?.focus(), [])
  const fullscreen = useCallback(() => {
    void wrap.current?.requestFullscreen?.().then(focusGame, () => undefined)
  }, [focusGame])

  return (
    <div className="sr-embed">
      <div className="sr-wrap" ref={wrap} onPointerDown={focusGame}>
        <iframe
          ref={frame}
          className="sr-frame"
          title="Solaris Rush, a 3D coastal racing game"
          src="/games/solaris-rush/index.html"
          allow="autoplay; fullscreen"
          sandbox="allow-scripts allow-same-origin"
          onLoad={focusGame}
        />
      </div>
      <button type="button" className="btn btn-ghost sr-full" onClick={fullscreen}>
        <Maximize2 size={16} aria-hidden="true" /> Full screen
      </button>
    </div>
  )
}
