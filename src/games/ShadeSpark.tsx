import { useCallback, useRef, type ComponentType } from 'react'
import { Maximize2 } from 'lucide-react'
import type { GameProps } from '../types'
import './shade/shade.css'

/**
 * Shade & Spark ships as a self-contained page (public/games/shade-spark), so it is embedded rather than rebuilt.
 * It makes no network requests and keeps its own best sector and Studio map on this device. It has no hook for
 * reporting a result, so it never calls onFinish.
 */
export const ShadeSpark: ComponentType<GameProps> = () => {
  const wrap = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)

  // Keys only reach the game while its frame has focus.
  const focusGame = useCallback(() => frame.current?.contentWindow?.focus(), [])
  const fullscreen = useCallback(() => {
    void wrap.current?.requestFullscreen?.().then(focusGame, () => undefined)
  }, [focusGame])

  return (
    <div className="ss-embed">
      <div className="ss-wrap" ref={wrap} onPointerDown={focusGame}>
        <iframe
          ref={frame}
          className="ss-frame"
          title="Shade & Spark, a neon stealth game"
          src="/games/shade-spark/index.html"
          allow="autoplay; fullscreen"
          sandbox="allow-scripts allow-same-origin"
          onLoad={focusGame}
        />
      </div>
      <button type="button" className="btn btn-ghost ss-full" onClick={fullscreen}>
        <Maximize2 size={16} aria-hidden="true" /> Full screen
      </button>
    </div>
  )
}
