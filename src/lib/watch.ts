/** Games whose rooms can be watched. Both players see the whole board in these, so a watcher is sent exactly what the first player sees. Battleship (hidden fleets) and the dice games are left out on purpose. */
export const WATCHABLE_GAMES: readonly string[] = ['connect-four', 'tic-tac-toe', 'checkers', 'nine-mens-morris']
/** At most this many watchers per room. */
export const MAX_WATCHERS = 10
