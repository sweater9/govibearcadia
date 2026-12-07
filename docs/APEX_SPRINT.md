# Apex Sprint (original game, first version)

An original solo open-wheel racing game: three laps against three computer cars on one of three invented circuits. It uses no real series, teams, drivers, circuits or logos, and it is not called after any.

## How it plays
- The car drives forward by itself. You **steer** across the road (hold Left or Right), **brake** (hold) and spend up to **three boosts** (tap).
- Each corner has a speed limit that depends on how sharp it is. The **inside line** covers less road but its limit is a little lower; the outside is longer but faster. Arriving over the limit is a **slide**: the car ends up slower than the corner allows and the tyres wear. Worn tyres grip less (down to 80%) and lower the top speed a little.
- A boost lasts 1.2 seconds, adds 30% top speed and accelerates harder, but does not raise any corner limit.
- Finishing place gives 500, 300, 180 or 100 points, plus 2 per tyre percent left and 20 per unused boost. Winning means finishing first.
- Circuits: Harbour Loop (easiest rivals), Ridge Run, Peak Circuit (fastest rivals). All three turn both ways.

## Build
- Pure rules: `src/games/apex/rules.ts`. Track geometry is generated from a closed curve and sampled at equal arc length, so a lap is exactly the same on every device. Time is counted in 50 ms ticks, never in wall-clock time. Seeded (`?seed=`) with `createRandom`: the seed chooses the grid slot and each rival's pace; it never changes a track.
- Rivals follow a fixed pace (a share of the reference driver's lap time) with a small wobble. They do not collide with you or react to you: cars pass through each other. There is no contact, no slipstream, no pit stops.
- `src/games/apex/autopilot.ts` is a reference driver used only by tests. It drives every seed on every circuit with its tyres intact, and it sets the rivals' pace. Its lap times are stored in `REFERENCE_LAP` and a test keeps them honest.
- Winnable on every seed: the reference driver finishes first on all of them in the unit tests (40 seeds per circuit), and in a measured run of 80 seeds per circuit its worst margin over the fastest rival was 1.44 s on Peak Circuit, 1.56 s on Ridge Run and 2.82 s on Harbour Loop (figures re-measured for the final circuit shapes).
- Doing nothing: on Harbour Loop a car that never touches a control still wins about 4 races in 10 (the easiest rivals are slow enough), about 1 in 20 on Ridge Run, and none on Peak Circuit, in the same 80-seed run. Its tyres are ruined.
- Component `src/games/ApexSprint.tsx` (hold keys or buttons; a tap shorter than one tick still counts for one tick), styles `src/games/apex/apex.css`.
- Rivals are told apart by shape and letter as well as colour (circle L, square V, diamond O), and the order is also listed as text.

## Not in this version
- Online or head-to-head racing, collisions and overtaking, weather, pit stops, a qualifying lap, ghost laps, a time-trial mode, more than three circuits.
- Not in the daily challenge pool.
- Not tested by real people: how hard the corners feel, whether the rivals' pace is fair at each level, and whether the controls feel good on a real phone. The numbers above come from the reference driver, not from players.
- English only.
