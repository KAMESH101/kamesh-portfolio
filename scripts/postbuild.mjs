// Turns the single-page build into one ready-made HTML file per route, each with its own metadata,
// plus 404.html (Vercel serves it with a real 404 status), sitemap.xml and robots.txt.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = (process.env.SITE_URL || (host ? `https://${host}` : 'http://localhost:4173')).replace(/\/+$/, '')

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: 'dist-ssr', copyPublicDir: false } })
const { render, getMeta, routes } = await import(pathToFileURL(join('dist-ssr', 'entry-server.js')).href)

// Preloading the two main font files avoids a visible font swap.
const fonts = (await readdir('dist/assets')).filter((f) => /^(inter|space-grotesk)-latin-wght-normal-.*\.woff2$/.test(f))
const preloads = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ')
const template = (await readFile('dist/index.html', 'utf8')).replace('</head>', () => `  ${preloads}\n  </head>`)
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function head(path) {
  const m = getMeta(path)
  const [title, description, url, image] = [m.title, m.description, origin + path, origin + m.image].map(esc)
  if (m.noindex) return `<title>${title}</title>\n    <meta name="description" content="${description}" />\n    <meta name="robots" content="noindex" />`
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Kamesh" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Kamesh, Freelance Web Developer" />
    <meta name="twitter:card" content="summary_large_image" />`
}

async function page(path, file) {
  const html = template.replace('<!--meta-->', () => head(path)).replace('<!--app-->', () => render(path))
  await mkdir(dirname(join('dist', file)), { recursive: true })
  await writeFile(join('dist', file), html)
}

for (const path of routes) await page(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
await page('/404', '404.html')

const urls = routes.map((r) => `  <url><loc>${esc(origin + r)}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages and 404.html for ${origin}`)
