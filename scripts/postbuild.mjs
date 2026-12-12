// After `vite build`: pre-renders per-route title/description/Open Graph/canonical + JSON-LD into dist/<route>/index.html,
// and writes sitemap.xml and robots.txt. Site URL from VITE_SITE_URL or Vercel's production URL; none -> canonical/sitemap skipped.
import fs from 'node:fs'
import path from 'node:path'
import { BIZ } from '../src/data/business.js'
import { PAGES } from '../src/data/seo.js'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const raw = process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
const site = raw.replace(/\/+$/, '')
if (!site) console.warn('[postbuild] No site URL: skipping canonical URLs and sitemap.')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Only confirmed facts: name, city. No ratings, hours, prices or address.
function jsonLd() {
  const d = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    name: BIZ.name,
    areaServed: { '@type': 'City', name: `${BIZ.city}, ${BIZ.region}` },
    address: { '@type': 'PostalAddress', addressLocality: BIZ.city, addressRegion: BIZ.region, addressCountry: 'US' },
  }
  if (BIZ.tel) d.telephone = BIZ.tel
  if (BIZ.email) d.email = BIZ.email
  if (site) d.url = `${site}/`
  return `<script type="application/ld+json">${JSON.stringify(d)}</script>`
}

function render(route, m) {
  const url = site ? `${site}${route}` : ''
  const tags = [
    `<meta name="description" content="${esc(m.description)}" />`,
    '<meta name="robots" content="index, follow" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(BIZ.name)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    url && `<link rel="canonical" href="${url}" />`,
    jsonLd(),
  ].filter(Boolean).join('\n    ')
  return template.replace(/<title>.*?<\/title>/, `<title>${esc(m.title)}</title>`).replace('<!--SEO-->', tags)
}

for (const [route, m] of Object.entries(PAGES)) {
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, render(route, m))
}
if (site) {
  const urls = Object.keys(PAGES).map((r) => `  <url><loc>${site}${r}</loc></url>`).join('\n')
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`)
console.log(`[postbuild] pre-rendered ${Object.keys(PAGES).length} routes`)
