# Neon Circuit (original game, first version)

An original arcade puzzle for one player. It is the first of the three flagships in the roadmap. The concept below is my proposal (the roadmap gives only the name), so it is open to change.

## The idea
Coloured sparks enter a circuit board on the left and must reach the port of their own colour on the right. Between them sit rows of switches. A switch either lets a spark carry straight on, or shifts it one lane up or down. Tap a switch to flip it. Sparks move one step every beat, so you are always flipping switches a few beats ahead of the sparks.

## Rules
- The board has 5 lanes and 5 columns of switches. Sparks start in a lane on the left, one beat apart at the earliest, and move one column right per beat.
- Each switch has a fixed shift direction (up or down, chosen from the seed). Flipped on, it moves a spark that way; off, the spark goes straight on. A switch on the edge that would shift off the board cannot be flipped.
- The ports on the right each have a colour. Every colour appears at least once.
- A spark that reaches its own colour scores 100, plus 10 for each correct delivery in a row (up to 50 extra). A spark that reaches the wrong colour costs a life and resets the streak. You have 3 lives.
- The run ends when all sparks have been delivered (a win, with 50 for each life left) or the lives run out.
- Every spark can always be delivered correctly: the layout is only used if every start lane can reach every colour. Because sparks leave one at a time, no two sparks are ever on the same column in the same beat, so a switch never needs two states at once.

## Not by colour alone
Each colour also has a shape (circle, square, triangle) on the spark and on its port. A spark that is not on course to its port wears a dashed ring with a "!" mark, so you do not need to read colours to see the problem.

## Levels
| Level | Beat | Sparks | Chance of a spark each beat |
|-------|------|--------|-----------------------------|
| Calm | 1.1 s | 24 | 55% |
| Steady | 0.8 s | 30 | 70% |
| Frantic | 0.55 s | 36 | 85% |

## Controls
Tap or click a switch. Keyboard: arrow keys move the cursor over the switches, Space or Enter flips it, P pauses. Press Start, or flip any switch, to begin.

## Code
Pure rules in `src/games/circuit/rules.ts` (no React, seeded with `createRandom`, so a server could replay it); an autopilot in `solver.ts` that always wins, used to prove every seed is solvable; the component is `src/games/NeonCircuit.tsx`.

## Not built yet (ideas for later versions)
Daily challenge (kept out of the daily pool for now so the existing daily picks do not change), online race on the same seed, more board sizes, crossing wires, sounds, and a ghost of your best run.
