import { useCallback, useMemo, useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import './bundled/bundled.css'

/**
 * A finished 3D game supplied as a built page (public/games/<id>), shown in a frame rather than rebuilt. It keeps its
 * own progress on this device and has no hook for reporting a result, so these games never call onFinish.
 */
export function BundledGame({ id, name, kind }: { id: string; name: string; kind: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [loaded, setLoaded] = useState(false)
  // Say so plainly if this browser cannot draw 3D, rather than showing a blank frame.
  const webgl = useMemo(() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  }, [])
  // Keys only reach the game while its frame has focus.
  const focusGame = useCallback(() => frame.current?.contentWindow?.focus(), [])
  const fullscreen = useCallback(() => {
    void wrap.current?.requestFullscreen?.().then(focusGame, () => undefined)
  }, [focusGame])

  return (
    <div className="bg-embed">
      <div className="bg-wrap" ref={wrap} onPointerDown={focusGame}>
        <iframe
          ref={frame}
          className="bg-frame"
          title={`${name}, ${kind}`}
          src={`/games/${id}/index.html`}
          allow="autoplay; fullscreen"
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => {
            setLoaded(true)
            focusGame()
          }}
        />
        {!loaded || !webgl ? <div className="bg-loading" role="status">{webgl ? `Loading ${name}…` : `${name} needs WebGL, which this browser has turned off or does not support. Try another browser or device.`}</div> : null}
      </div>
      <button type="button" className="btn btn-ghost bg-full" onClick={fullscreen}>
        <Maximize2 size={16} aria-hidden="true" /> Full screen
      </button>
    </div>
  )
}
