# Apex Spin, Solaris Court and Crown Bowl

Three finished 3D games (Three.js) supplied as built pages: table tennis, tennis and bowling. They live in
`public/games/<id>/` and are shown in a same-origin frame by `src/games/BundledGame.tsx`. There is no source here.

- The supplied files in `assets/` are unchanged, except that Apex Spin's "Olympic" arena is called "Grand Hall" (a protected name; rename it again after an update). `index.html` also loads two small files written for the arcade:
  `fit.css` (menus and buttons fit phone-size and short frames) and `keys.js` (keyboard play for Apex Spin and Crown
  Bowl, which only read the pointer; it sends the game the pointer events it expects).
- No requests outside the arcade, no analytics, system fonts. Trophies and unlocked levels stay in `localStorage`.
- No hook for results, so no scores, XP, best score or daily challenge (`onFinish` is never called), and `?seed=` has no effect.
- They add about 1.6 MB (uncompressed) to what is saved for offline play; each holds its own copy of Three.js.
- To update one, replace its `assets/` and `index.html`, and add the `fit.css` and `keys.js` lines back to `index.html`.
