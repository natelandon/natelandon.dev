// Runs after `vite build` and the SSR build. Writes one HTML file per route
// (dist/badges.html → served at /badges) with that page's content, title,
// description and canonical URL, so search engines see real pages instead of
// an empty shell. Also writes dist/404.html for unknown paths.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const ssrEntry = resolve('dist-ssr/entry-server.js')
const { render, pageMeta, notFoundMeta, canonicalFor } = await import(pathToFileURL(ssrEntry).href)

const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(html, meta, canonical) {
  let out = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(meta.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(meta.title)}`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
  if (canonical) {
    out = out
      .replace(/(<link rel="canonical" href=")[^"]*/, `$1${canonical}`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${canonical}`)
  } else {
    out = out
      .replace(/\s*<link rel="canonical"[^>]*>/, '')
      .replace('<meta name="viewport"', '<meta name="robots" content="noindex" />\n    <meta name="viewport"')
  }
  if (!out.includes(html)) throw new Error('Could not inject rendered HTML into dist/index.html')
  return out
}

for (const [path, meta] of Object.entries(pageMeta)) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  writeFileSync(resolve(dist, file), page(await render(path), meta, canonicalFor(path)))
  console.log(`prerendered ${path} → dist/${file}`)
}

writeFileSync(resolve(dist, '404.html'), page(await render('/__not-found__'), notFoundMeta, null))
console.log('prerendered 404 → dist/404.html')

rmSync(resolve('dist-ssr'), { recursive: true, force: true })
