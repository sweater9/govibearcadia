# Solaris Rush

A 3D coastal arcade racer (Three.js) added to the arcade as a **pre-built bundle**: `public/games/solaris-rush/` holds
the files exactly as supplied (`index.html` plus `assets/`). There is no source in this repository.

## How it is embedded

- `src/games/SolarisRush.tsx` shows it in a same-origin `<iframe>` (`/games/solaris-rush/index.html`) with a full-screen button.
- `public/_headers` allows framing for `/games/solaris-rush/*` only (`X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`);
  every other page keeps `DENY` / `'none'`.
- The service worker precaches the bundle, so it works offline. Its size is about 770 KB. The page has a Share button (its script is `share.js`, kept out of the HTML so the strict CSP holds); it shares the arcade link only.
- Checked at the time of adding: no requests outside the arcade's own origin, no analytics, fonts fall back to system fonts.

## What it does not do

- **No results reach the arcade.** The bundle cannot call `onFinish`, so there are no scores, XP, records or daily
  challenges for this game. The game keeps its own coins and unlocks in `localStorage` on this device.
- It does not use `createRandom`, so `?seed=` has no effect.

## Updating it

Replace the files in `public/games/solaris-rush/` with a new build. To get scores into the arcade, the game needs
source (or a small hook) that posts a result to the parent page; then `SolarisRush.tsx` can call `onFinish`.
