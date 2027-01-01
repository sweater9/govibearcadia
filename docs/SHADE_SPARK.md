# Shade & Spark

A neon stealth game, supplied as one HTML file and served from `public/games/shade-spark/` (split into `index.html`,
`shade-spark.css` and `shade-spark.js`; the only edit to the game is that the play area also scales to the frame height).
It is shown in a same-origin frame, with framing allowed for that folder only (`public/_headers`).

- No network requests; best sector and Studio map are saved in the browser's local storage.
- No hook for results, so no scores, XP or records reach the arcade (`onFinish` is never called).
- Shown with a **New** badge for one month from its `added` date in the registry; it then goes away by itself.
