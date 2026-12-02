# Colour-blind check

Method (2026-12-02): screenshots of 12 games (Connect Four, Checkers, Ludo, Color Sort, Chinese Checkers, Minesweeper, Nine Men's Morris, Battleship, Memory Grid, Sudoku Master, Go, Neon Snake) were run through the Machado (2009) protanopia and deuteranopia matrices and compared with the original by eye. This is a screenshot simulation only. It was not tested with people who are colour-blind, and it covered 12 of the 56 games.

| Game | Finding | Action |
|------|---------|--------|
| Color Sort | Every ball carries a shape as well as a colour. | None needed. |
| Chinese Checkers | Red against blue stays clear. | None. |
| Connect Four | Red against yellow stays clear (different brightness). | None. |
| Checkers | Red men became close to the dark squares. | Added a pale rim to the red men (`src/styles/colourblind.css`). |
| Ludo | Red and green become similar in hue. They still differ in brightness, sit in fixed corners and are named in the legend. The pawns are the same shape for every colour. | Not changed. A shape mark on each colour's pawn would help; the first try did not show on the pawn artwork and was removed. |
| Battleship, Minesweeper, Nine Men's Morris | Ship and board states were only captured at the start, so hit, miss and number colours during play were not checked. | Open. |
| Other 44 games | Not checked. | Open. |

To repeat the check, take screenshots with Playwright and apply the matrices (a short Python script with Pillow and NumPy does it).
