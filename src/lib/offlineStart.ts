/** Opening an invite link for the first time: joining the room comes first, and saving the games for offline play waits its turn. */
const SETTLED = 'govibearcadia:room-settled'
/** Offline saving starts by then even if the room never answers. */
export const MAX_WAIT_MS = 20_000

/** The room has answered (joined, or turned us away): the connection is free again. */
export const roomSettled = () => window.dispatchEvent(new Event(SETTLED))

/** Calls `register` at once, except on a page that is about to join a room, where it waits for the room to answer. */
export function startOffline(register: () => void, path = location.pathname): void {
  if (!path.startsWith('/room/')) return register()
  const go = () => {
    clearTimeout(timer)
    window.removeEventListener(SETTLED, go)
    register()
  }
  const timer = setTimeout(go, MAX_WAIT_MS)
  window.addEventListener(SETTLED, go)
}
