# Cricket (original game, first version)

An original solo batting game. You chase a target against a computer bowler. It uses no real teams, players, logos or competitions.

## Rules
- One innings: **12 balls and 3 wickets**. Reach the target to win.
- Each ball has a **line** (left, straight or right of the stumps), a **length** (full, good, short, yorker) and a **pace** (fast, medium, spin). The game shows all three as text while the ball is on its way.
- A ball needs a set number of ticks (40 ms each) to reach the bat: fast 20, medium 28, spin 36. Pressing a shot **on that tick** is perfect; within 1 tick is also perfect, 3 good, 6 okay, further is a miss.
- Shots: **drive** (along the ground, A S D), **loft** (in the air, Q W E), **block** (Space). Aim on the same side as the ball: on the line is best, one lane away is worse, the wrong side is worst.
- Timing grade plus aim gives a quality from 0 to 5. A perfect drive scores 4; a perfect loft scores 6. A short ball cannot be kept down (a drive earns at most 2), and a yorker cannot be hit for six (at most 4).
- Missing the timing window altogether, or not playing, is **bowled**. A mistimed loft is **caught**. A middling loft or a badly aimed drive is a gamble decided by a seeded roll for that ball.
- A block never scores and is only dangerous when badly timed.
- The **target** is a share of the best possible total for that seed (42%, 52% or 62% at Club, County, International), so every seed can be won by perfect play. The level also sets how many fast balls are bowled.
- Score: 10 per run, plus 100 and 10 per ball to spare for a win.

## Build
- Pure rules and tests: `src/games/cricket/rules.ts`, `rules.test.ts`. Seeded (`?seed=`), no `Math.random`; the same seed deals the same twelve balls and the same inputs give the same result.
- Time is counted in ticks, not milliseconds, so the end-to-end test can hit exact timings with a paused clock.
- Component `src/games/Cricket.tsx` with StrictMode test (`onFinish` once per run); styles in `src/games/cricket/cricket.css`.
- Keyboard and touch buttons; the field and buttons fit at 1366x650, 1280x720 and 375x667 (checked in `e2e/cricket.spec.ts` and `e2e/layout.spec.ts`).

## Not in this version
- Bowling and fielding, a two-innings match, wides and no-balls, run-outs, and online play.
- Not in the daily challenge pool; no friend challenge.
- Not tested by real people: whether the timing windows feel fair, and whether the three levels are well tuned. That needs playtesting.
- English only.
