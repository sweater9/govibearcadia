// Draws a 1200x630 link-preview picture for every game into public/og/<id>.png, using the game's own cover.
// Usage: node scripts/og-games.cjs [id ...]   (no ids: every game except the ones in KEEP)
// Then: python3 scripts/og-shrink.py [id ...]     (needs Pillow; chat apps skip previews that are too large)
const { chromium } = require('playwright')
const { createServer } = require('vite')
const path = require('node:path')
const fs = require('node:fs')

/** Real pictures of the game, taken by hand. */
const KEEP = ['solaris-rush']

;(async () => {
  const only = process.argv.slice(2)
  const server = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom', esbuild: { jsx: 'automatic' } })
  const { games } = await server.ssrLoadModule('/src/data/games.ts')
  const { Thumbnail } = await server.ssrLoadModule('/src/components/Thumbnail.tsx')
  const { createElement } = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const todo = games.filter((g) => (only.length ? only.includes(g.id) : !KEEP.includes(g.id)))
  const out = path.join(__dirname, '..', 'public', 'og')
  fs.mkdirSync(out, { recursive: true })
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await page.goto('file://' + path.join(__dirname, 'og-game.html'))
  for (const g of todo) {
    const svg = renderToStaticMarkup(createElement(Thumbnail, { id: g.id }))
    const fits = await page.evaluate((x) => window.draw(x), { title: g.title, description: g.description, category: g.category, svg })
    if (!fits) throw new Error(`${g.id}: the words do not fit`)
    await page.screenshot({ path: path.join(out, `${g.id}.png`) })
  }
  await browser.close()
  await server.close()
  console.log(`wrote ${todo.length} pictures`)
})().catch((e) => { console.error(e); process.exit(1) })
