// Generates the static SEO landing pages into tools/<slug>/index.html and
// rewrites public/sitemap.xml. Runs automatically before `vite` and `vite build`.
//
//   node scripts/generate_seo_pages.js

import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES, SITE_URL } from './seo-pages.data.js'
import { esc, toolHtml } from './tool-html.js'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const TOOLS_DIR = join(ROOT, 'tools')

// The analytics codes live only in index.html; the landing pages reuse them.
const INDEX_HTML = readFileSync(join(ROOT, 'index.html'), 'utf8')
function analyticsCode(key) {
  const match = INDEX_HTML.match(new RegExp(`^\\s*${key}: '([\\w.-]*)'`, 'm'))
  if (!match) throw new Error(`${key} not found in index.html`)
  return match[1]
}
const ANALYTICS_CONFIG = JSON.stringify({
  gaMeasurementId: analyticsCode('gaMeasurementId'),
  goatCounterCode: analyticsCode('goatCounterCode'),
  debug: false,
})

const TODAY = new Date().toISOString().slice(0, 10)

const UI = {
  en: {
    home: 'Studio',
    tools: 'Tools',
    toolsTitle: 'Free Online Bitmap, Hex & OLED Tools',
    openStudio: 'Open the full OLED2C editor',
    openStudioText: 'Design complete LCD/OLED screens with text, icons and gauges, edit pixels, simulate the display and export C, SVG or PNG.',
    launch: 'Launch Studio →',
    related: 'Related tools',
    faq: 'Frequently asked questions',
    footer: 'Free, open-source and 100% client-side. Your images and code never leave your browser.',
  },
  tr: {
    home: 'Stüdyo',
    tools: 'Araçlar',
    toolsTitle: 'Ücretsiz Online Bitmap, Hex ve OLED Araçları',
    openStudio: 'OLED2C\'nin tamamını açın',
    openStudioText: 'Yazı, ikon ve göstergelerle eksiksiz LCD/OLED ekranlar tasarlayın, pikselleri düzenleyin, ekranı simüle edin ve C, SVG veya PNG olarak dışa aktarın.',
    launch: 'Stüdyoyu Aç →',
    related: 'İlgili araçlar',
    faq: 'Sıkça sorulan sorular',
    footer: 'Ücretsiz, açık kaynak ve tamamen tarayıcıda çalışır. Resimleriniz ve kodunuz cihazınızdan çıkmaz.',
  },
}

const stripTags = (s) => s.replace(/<[^>]+>/g, '')
const pageUrl = (slug) => `${SITE_URL}tools/${slug}/`

function jsonLd(page, t) {
  const url = pageUrl(page.slug)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: page.h1,
        url,
        description: page.description,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any (web browser)',
        browserRequirements: 'Requires JavaScript',
        inLanguage: page.lang,
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Person', name: 'Mitra Zahiri', url: 'https://github.com/MitraZahiri' },
        isPartOf: { '@id': `${SITE_URL}#webapp` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'OLED2C', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: t.tools, item: `${SITE_URL}tools/` },
          { '@type': 'ListItem', position: 3, name: page.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }
}

function layout({ lang, title, description, canonical, alternates = [], body, ld, t }) {
  const hreflang = alternates
    .map(([l, href]) => `    <link rel="alternate" hreflang="${l}" href="${href}" />`)
    .join('\n')
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="Mitra Zahiri" />
    <link rel="canonical" href="${canonical}" />
${hreflang}
    <link rel="icon" type="image/svg+xml" href="../../favicon.svg" />
    <meta name="theme-color" content="#161b22" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="OLED2C" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${SITE_URL}og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${SITE_URL}og-image.png" />
    <script>
      window.LCD_ANALYTICS_CONFIG = ${ANALYTICS_CONFIG};
    </script>
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
  </head>
  <body>
    <header class="site-header">
      <div class="wrap">
        <a class="brand" href="../../">OLED<span>2C</span></a>
        <nav aria-label="Main">
          <a href="../hex-to-image/">Hex → Image</a>
          <a href="../image-to-c-array/">Image → C Array</a>
          <a href="../ssd1306-bitmap-converter/">SSD1306</a>
          <a href="../">${t.tools}</a>
          <a href="../../">${t.home}</a>
        </nav>
      </div>
    </header>
    <main class="wrap">
${body}
    </main>
    <footer class="site-footer">
      <div class="wrap">
        <p>${t.footer}</p>
        <p><a href="../../">OLED2C</a> · <a href="https://github.com/MitraZahiri/oled2c">GitHub</a> · <a href="https://buymeacoffee.com/mitra.zahiri">Buy me a coffee</a></p>
      </div>
    </footer>
    <script type="module" src="../../src/seo/landing.js"></script>
  </body>
</html>
`
}

function renderPage(page) {
  const t = UI[page.lang]
  const tool = toolHtml(page.tool, page)
  const related = PAGES.filter((p) => p.slug !== page.slug && p.lang === page.lang)
  const relatedOther = PAGES.filter((p) => p.lang !== page.lang && page.alternate?.[p.lang] === p.slug)

  const sections = page.sections.map((s) => `      <section>\n        <h2>${s.h2}</h2>\n        ${s.html}\n      </section>`).join('\n')
  const faq = page.faq
    .map((f) => `        <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join('\n')

  const body = `      <p class="breadcrumb"><a href="../../">OLED2C</a> › <a href="../">${t.tools}</a> › ${esc(page.h1)}</p>
      <h1>${esc(page.h1)}</h1>
      <p class="lead">${page.lead}</p>
${tool}
${sections}
      <section class="faq">
        <h2>${t.faq}</h2>
${faq}
      </section>
      <section class="cta">
        <h2>${t.openStudio}</h2>
        <p>${t.openStudioText}</p>
        <p><a class="btn btn-primary" href="../../">${t.launch}</a></p>
      </section>
      <section>
        <h2>${t.related}</h2>
        <ul class="related">
${[...related, ...relatedOther].map((p) => `          <li><a href="../${p.slug}/">${esc(p.navLabel)}</a></li>`).join('\n')}
        </ul>
      </section>`

  const alternates = []
  if (page.alternate) {
    alternates.push([page.lang, pageUrl(page.slug)])
    for (const [l, slug] of Object.entries(page.alternate)) alternates.push([l, pageUrl(slug)])
    if (page.lang === 'en') alternates.push(['x-default', pageUrl(page.slug)])
    else alternates.push(['x-default', pageUrl(page.alternate.en)])
  }

  return layout({
    lang: page.lang,
    title: page.title,
    description: page.description,
    canonical: pageUrl(page.slug),
    alternates,
    body,
    ld: jsonLd(page, t),
    t,
  })
}

function renderHub() {
  const t = UI.en
  const card = (p) => `          <li><a href="${p.slug}/"><strong>${esc(p.h1)}</strong><br><span style="color:var(--muted)">${esc(stripTags(p.lead)).slice(0, 120)}…</span></a></li>`
  const body = `      <p class="breadcrumb"><a href="../">OLED2C</a> › ${t.tools}</p>
      <h1>${t.toolsTitle}</h1>
      <p class="lead">Convert images to C arrays, decode hex bytes back to images and create bitmaps for Arduino, ESP32, SSD1306 OLED, Nokia 5110 and TFT displays. Every tool is free and runs in your browser.</p>
      <section>
        <h2>Decode hex &amp; C arrays</h2>
        <ul class="related">
${PAGES.filter((p) => p.lang === 'en' && p.tool === 'hex').map(card).join('\n')}
        </ul>
      </section>
      <section>
        <h2>Convert images to code</h2>
        <ul class="related">
${PAGES.filter((p) => p.lang === 'en' && p.tool === 'image').map(card).join('\n')}
        </ul>
      </section>
      <section>
        <h2>Türkçe araçlar</h2>
        <ul class="related">
${PAGES.filter((p) => p.lang === 'tr').map(card).join('\n')}
        </ul>
      </section>`
  // The hub lives one level higher than the tool pages, so fix relative links.
  return layout({
    lang: 'en',
    title: 'Free Online Bitmap, Hex to Image & OLED Tools — OLED2C',
    description: 'Free browser tools for embedded developers: hex to image, C array to image, image to C array, SSD1306, U8g2 XBM, Nokia 5110, RGB565 and MicroPython bitmap converters.',
    canonical: `${SITE_URL}tools/`,
    body,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'OLED2C Tools',
      url: `${SITE_URL}tools/`,
      hasPart: PAGES.map((p) => ({ '@type': 'WebPage', name: p.h1, url: pageUrl(p.slug) })),
    },
    t,
  })
    .replace(/href="\.\.\/\.\.\/"/g, 'href="../"')
    .replace(/href="\.\.\/\.\.\/favicon\.svg"/g, 'href="../favicon.svg"')
    .replace(/href="\.\.\/([a-z0-9-]+)\/"/g, 'href="$1/"')
    .replace('href="../">Tools', 'href="./">Tools')
    .replace('src="../../src/seo/landing.js"', 'src="../src/seo/landing.js"')
}

function renderSitemap() {
  const urls = [
    { loc: SITE_URL, priority: '1.0' },
    { loc: `${SITE_URL}tools/`, priority: '0.9' },
    ...PAGES.map((p) => ({ loc: pageUrl(p.slug), priority: p.lang === 'en' ? '0.8' : '0.7' })),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}

rmSync(TOOLS_DIR, { recursive: true, force: true })
for (const page of PAGES) write(join(TOOLS_DIR, page.slug, 'index.html'), renderPage(page))
write(join(TOOLS_DIR, 'index.html'), renderHub())
write(join(ROOT, 'public', 'sitemap.xml'), renderSitemap())

console.log(`Generated ${PAGES.length} landing pages + hub and sitemap.xml`)
