// Runs after `vite build`. Writes one index.html per route with that page's text, title, Open Graph tags
// and structured data, plus sitemap.xml and robots.txt.
// Most AI crawlers and link previews do not run JavaScript, so without this they only see an empty page.
// There is no SPA rewrite: every route is a real file, and any other address gets 404.html.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(root, 'dist')
const serverDir = join(root, 'dist-ssr')
const { notFound, pages, render, structuredData } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))

// SITE_URL wins. On Vercel the production domain is used, custom domain included.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : '')).replace(/\/+$/, '')

const escapeAttr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Fails the build when index.html no longer has the tag, so a page never ships with the wrong one.
const swap = (html, pattern, replacement) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => replacement)
}

const template = readFileSync(join(outDir, 'index.html'), 'utf8')

// No route has this path, so the router renders NotFoundView. It gets no canonical link.
const NOT_FOUND = '/404'

async function buildPage(path, { title, description, unlisted }) {
  const t = escapeAttr(title)
  const d = escapeAttr(description)
  const url = `${siteUrl}${path}`
  const jsonLd = JSON.stringify(structuredData(path, siteUrl)).replace(/</g, '\\u003c')
  const head = [
    ...(unlisted ? ['<meta name="robots" content="noindex" />'] : []),
    ...(siteUrl && path !== NOT_FOUND ? [`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`] : []),
    `<script type="application/ld+json">${jsonLd}</script>`,
  ]

  let html = template
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
  html = swap(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${d}" />`)
  html = swap(html, /<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${t}" />`)
  html = swap(html, /<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${d}" />`)
  html = swap(html, /<\/head>/, `  ${head.join('\n    ')}\n  </head>`)
  return swap(html, /<div id="app"><\/div>/, `<div id="app">${await render(path)}</div>`)
}

for (const [path, page] of Object.entries(pages)) {
  const html = await buildPage(path, page)
  const file = join(outDir, path, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  // `/` opens the dashboard, so it gets the same HTML. Its canonical URL points at /dashboard.
  if (path === '/dashboard') writeFileSync(join(outDir, 'index.html'), html)
}

writeFileSync(join(outDir, '404.html'), await buildPage(NOT_FOUND, notFound))

const robots = ['User-agent: *', 'Allow: /']
if (siteUrl) {
  const urls = Object.keys(pages)
    .filter((path) => !pages[path].unlisted)
    .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
  writeFileSync(
    join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
} else {
  console.warn('prerender: no SITE_URL, so canonical links and sitemap.xml were skipped.')
}
writeFileSync(join(outDir, 'robots.txt'), `${robots.join('\n')}\n`)

rmSync(serverDir, { recursive: true, force: true })
console.log(`prerender: wrote ${Object.keys(pages).length} pages${siteUrl ? ` for ${siteUrl}` : ''}`)
