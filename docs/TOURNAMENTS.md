# Tournaments (design and first version)

Roadmap item: Phase 3, P2. The Phase 3 plan asked for a free-tier cost check first; it is in section 4.

## 1. What it is
A single-elimination bracket for 3 to 8 friends, played in private rooms with the games that already have server-checked online play. One person creates it and shares a link or code, players join, the host starts it, and each match is an ordinary room that both players are sent to. The winner moves on until there is a champion. Anyone with the link can follow the bracket, and watch the matches in the games that allow spectators.

Games: Connect Four, Checkers, Nine Men's Morris and Battleship. Tic-Tac-Toe is left out because it draws too often. A drawn game is simply replayed with the existing rematch button; only a win counts.

## 2. Rules
- 3 to 8 players. The bracket has 4 or 8 places; missing players become byes for the top seeds. The seeding order is shuffled when the host starts.
- A match is one decided game. Draws are replayed (the starter alternates, as in any room).
- The result comes from the server: the match's room reports the winner to the tournament when its own rules say the game is over. A client cannot report anything.
- Only the two players of a match can take its seats. Everyone else can watch (where the game allows) or just read the bracket.
- If a player does not turn up or leaves, the host can give the match to the other player (walkover). A player can also withdraw, which hands their current and later matches to their opponents.
- Nicknames are the existing word-list nicknames (three indices checked against the server's list). There is no free text, so nothing to moderate. Players without a saved nickname are given a random one when they join.
- Wins in tournament rooms count for the leaderboards exactly as any other online win does (same opt-in, same fair-play rules).

## 3. How it is built
- A new Durable Object class, `Tournament` (one per tournament code, hibernating WebSockets, SQLite). It holds the player list (a hash of each player's anonymous token, never the token), the bracket and the status. It never holds free text.
- `Room` gains a small tournament mode: `configure()` reserves the two seats for the two token hashes and tells the room which tournament and match it belongs to. A room in this mode refuses anyone else's seat, and when a round ends with a winner it reports to the tournament and locks rematches (a draw does not report and can be replayed).
- Pure bracket rules live in `src/lib/tournament.ts` (no React or browser APIs), shared by the Worker and the page, with unit tests.
- API: `POST /api/tournaments` (create), WebSocket `/api/tournaments/<code>/ws` (watch, join, start, withdraw, walkover), `GET /api/tournaments/status` (is it switched on). Creation is rate limited per visitor.
- Page: `/tournament/<code>` (lobby, bracket, "Play your match", watch links) and a "Start a tournament" form on the Online page.
- Kill switch: `TOURNAMENTS` in `wrangler.jsonc`, like `MATCHMAKING`. When it is `"off"` every tournament route answers 503 and the page hides the entry point.
- The new class needs a Durable Object migration (`v4`), which cannot be casually undone. Plan: deploy first with `TOURNAMENTS` set to `"off"`, check the build, then switch it to `"on"` in a second deploy.

## 4. Free-tier cost check
Cloudflare's free plan allows 100,000 Durable Object requests a day (incoming WebSocket messages count at 20 to 1), with idle hibernating sockets costing no duration.

An 8-player tournament: about 20 requests to create, connect and join, 1 to start, 7 results and 7 room set-ups (14), plus roughly 7 matches times 50 moves at 1 in 20 (about 18) for the games themselves, about 60 to 80 billable requests in all. Even at 150 to be safe, the free plan covers about 650 such tournaments a day, far above what this arcade sees now. SQLite writes are a few dozen rows per tournament against a limit of 100,000 a day. Safeguards: 3 new tournaments per visitor per hour (best effort), 8 players maximum, everything deleted 24 hours after the last activity.

Not measured: this is arithmetic, not production traffic. I cannot see Cloudflare's dashboards from here.

## 5. Not in this version
Double elimination or round-robin, more than 8 players, scheduled start times and weekly recurring events (the "community events" item), timers that auto-forfeit a no-show, a champions page, and Tic-Tac-Toe.

## 6. Rollout (needs your go-ahead)
1. Deploy this branch as it is. `TOURNAMENTS_MODE` is `"off"`, so the new `Tournament` class and migration v4 go live but every tournament route answers 503 and nobody sees the entry point. Check that the Workers Build succeeds and the arcade and online rooms still work.
2. Change `TOURNAMENTS_MODE` to `"on"` in `wrangler.jsonc` and deploy again. To switch it off later, set it back to `"off"` and deploy (running tournaments stop being reachable; nothing else changes).

## 7. What was verified
- Unit tests for the pure bracket rules (byes, advancing, walkovers, withdrawals, seeding).
- End-to-end on desktop and phone, against the real Worker with the switch on: four players play a whole tournament to a champion; the host alone can start it; a latecomer cannot join; an outsider cannot take a seat in a match room but can watch it; three players with a bye, a withdrawal and a host walkover reach a champion; a missing tournament and a bad code are handled; the switch-off message; the lobby and bracket do not overflow.
- Not tested: a drawn game being replayed inside a tournament, a room failing to report and retrying, 8 players, Checkers, Morris and Battleship tournaments (only Connect Four was played end to end), real network drops, and anything with real people.
- Known gaps: no timer, so a no-show stalls a match until the host gives it away; the tournament screens are English only; Battleship matches cannot be watched.
