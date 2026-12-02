import { useEffect, useState } from 'react'

/** Tells the truth about offline play: ready once the service worker has saved the games to this device. */
export function OfflineStatus() {
  const [ready, setReady] = useState<boolean | null>(null)
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return void setReady(false)
    let live = true
    const sw = navigator.serviceWorker
    // A new worker takes control of the page a moment after it is ready, so listen for that as well as checking now.
    const onControl = () => live && setReady(true)
    sw.addEventListener('controllerchange', onControl)
    void sw.ready.then(() => live && setReady(!!sw.controller)).catch(() => live && setReady(false))
    return () => {
      live = false
      sw.removeEventListener('controllerchange', onControl)
    }
  }, [])
  return (
    <p role="status" className="offline-status">
      {ready === null ? 'Checking offline support…' : ready ? 'Ready for offline play: the games are saved on this device.' : 'Not saved for offline play yet. Stay connected a moment, or reload once, and the games will be saved.'}
    </p>
  )
}
