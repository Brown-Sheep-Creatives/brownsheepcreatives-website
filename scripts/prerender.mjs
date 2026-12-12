/*
 * Pre-renders every page of the built site into real HTML files, plus sitemap.xml, robots.txt and
 * feed.xml (RSS feed of the news posts, built from the posts' structured data).
 *
 * Why: the site is a single-page app. Without this, GitHub Pages only has dist/index.html, so
 * /games, /nebula, … are served by the 404 fallback with a "404 Not Found" status, and Google
 * won't index them. Share previews would also always show the home page's title.
 *
 * How: serve dist/ with `vite preview`, open it in Chrome, start at the home page and follow
 * every internal link. Each page's final HTML (content + its own <title>, description, canonical,
 * share tags, structured data) is saved as dist/<path>/index.html. The app still loads normally
 * on top, so visitors see no difference.
 *
 * Usage:  npm run build && npm run prerender   (same BASE_PATH / SITE_URL / SITE_INDEXABLE as the build)
 * Needs Google Chrome installed (it is on GitHub's build machines).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { chromium } from 'playwright-core'
import { loadEnv, preview } from 'vite'

const DIST = 'dist'
const env = { ...loadEnv('production', process.cwd(), ''), ...process.env }
const base = env.BASE_PATH || '/' // e.g. /brownsheepcreatives-website/
const siteUrl = (env.SITE_URL || 'https://brownsheepcreatives.netlify.app').replace(/\/$/, '')
const indexable = env.SITE_INDEXABLE === 'true'
const NOT_FOUND_PATH = '/__not-found__'
const FEED_TITLE = 'Brown Sheep Creatives — News'

/** Escapes text for XML/HTML attributes and content. */
const xml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Paths that are files, not pages (downloads, images, feeds…)
const FILE_LINK = /\.[a-z0-9]{2,5}$/i

const server = await preview({ preview: { port: 4321, strictPort: false, open: false } })
const origin = server.resolvedUrls?.local[0]?.replace(/\/$/, '')
if (!origin) throw new Error('vite preview did not start')
const appUrl = (route) => new URL(base.replace(/\/$/, '') + route, origin + '/').href

const browser = await chromium.launch({ channel: 'chrome' })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
// Skip the first-visit intro and the cookie banner so they aren't baked into the pages.
await context.addInitScript(() => {
  localStorage.setItem('bsc-intro-seen', String(Date.now()))
  localStorage.setItem('bsc-consent', 'essential')
})

const errors = []
const pages = new Map() // route → { html, data }

async function render(route) {
  const page = await context.newPage()
  page.on('pageerror', (error) => errors.push(`${route}: ${error.message}`))
  const response = await page.goto(appUrl(route), { waitUntil: 'networkidle' })
  if (!response) throw new Error(`No response for ${route}`)
  await page.waitForTimeout(150) // let the <Seo> effect finish updating <head>

  const result = await page.evaluate((basePath) => {
    // Links to other pages, as app routes ("/games/neon-vandals")
    const links = [...document.querySelectorAll('a[href]')]
      .map((a) => new URL(a.getAttribute('href'), location.href))
      .filter((url) => url.origin === location.origin && url.pathname.startsWith(basePath))
      .map((url) => '/' + url.pathname.slice(basePath.length).replace(/\/$/, ''))

    // Random TV-glitch frames must not be frozen into the saved page
    document.documentElement.classList.remove('tv-glitching')
    if (!document.documentElement.className) document.documentElement.removeAttribute('class')

    // The page's structured data (set by <Seo>): used for sitemap dates and the RSS feed
    const ld = document.head.querySelector('script[data-seo="page"]')?.textContent
    const data = ld ? (JSON.parse(ld)['@graph'] ?? []) : []

    return { links, data, html: '<!doctype html>\n' + document.documentElement.outerHTML + '\n' }
  }, base)
  await page.close()
  // Vite adds the page's own CSS/JS links with this preview server's full address (http://localhost:4321/...).
  // Keep the links (the page's styles then arrive with the HTML) but make them work on the real site.
  result.html = result.html.replaceAll(new URL(origin).origin + '/', '/')
  if (/https?:\/\/(localhost|127\.0\.0\.1)[:/]/.test(result.html)) throw new Error(`${route}: saved page still points at ${origin}`)
  return result
}

try {
  // Crawl: start at the home page and follow every internal link.
  const queue = ['/']
  const seen = new Set(queue)
  while (queue.length) {
    const route = queue.shift()
    const { links, html, data } = await render(route)
    pages.set(route, { html, data })
    for (const link of links) {
      const clean = link === '/' ? '/' : link.replace(/\/$/, '')
      if (!seen.has(clean) && !FILE_LINK.test(clean)) {
        seen.add(clean)
        queue.push(clean)
      }
    }
  }
  // The 404 page, used by GitHub Pages for any unknown address
  const notFound = await render(NOT_FOUND_PATH)

  if (errors.length) throw new Error('Pages had errors:\n' + errors.join('\n'))

  // News posts, from each post page's NewsArticle data
  const articles = [...pages.values()]
    .flatMap((page) => page.data)
    .filter((item) => item['@type'] === 'NewsArticle')
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
  const newest = articles[0]?.dateModified ?? articles[0]?.datePublished

  // Every page advertises the feed, so feed readers and browsers can find it
  const feedUrl = `${siteUrl}/feed.xml`
  const feedLink = `<link rel="alternate" type="application/rss+xml" title="${xml(FEED_TITLE)}" href="${feedUrl}">`
  const withFeed = (html) => (articles.length ? html.replace('</head>', `${feedLink}</head>`) : html)

  // Write dist/<route>/index.html
  for (const [route, { html }] of pages) {
    const file = route === '/' ? join(DIST, 'index.html') : join(DIST, route, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, withFeed(html))
  }
  await writeFile(join(DIST, '404.html'), withFeed(notFound.html))

  // sitemap.xml: every page, with the same trailing-slash URLs as the canonical tags.
  // <lastmod> only where we know the real date (posts, and pages listing the newest post); Google ignores
  // sitemaps whose dates are always "today".
  const lastModified = (route, data) => {
    if (route === '/' || route === '/news') return newest
    const dated = data.find((item) => item.dateModified || item.datePublished)
    return dated?.dateModified ?? dated?.datePublished
  }
  const urls = [...pages.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([route, { data }]) => {
      const date = lastModified(route, data)
      return `  <url><loc>${siteUrl}${route === '/' ? '/' : `${route}/`}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`
    })
  await writeFile(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )

  // feed.xml: RSS 2.0 feed of the news posts, newest first
  if (articles.length) {
    const items = articles.map(
      (post) => `    <item>
      <title>${xml(post.headline)}</title>
      <link>${xml(post.url)}</link>
      <guid isPermaLink="true">${xml(post.url)}</guid>
      <pubDate>${new Date(post.datePublished).toUTCString()}</pubDate>
      <dc:creator>${xml(post.author?.name ?? FEED_TITLE)}</dc:creator>
      <description>${xml(post.description ?? '')}</description>
    </item>`,
    )
    await writeFile(
      join(DIST, 'feed.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xml(FEED_TITLE)}</title>
    <link>${siteUrl}/news/</link>
    <description>Announcements, devlogs and patch notes from Brown Sheep Creatives.</description>
    <language>en</language>
    <lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`,
    )
  }

  // robots.txt follows SITE_INDEXABLE, so launching is just flipping that setting.
  const robots = indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : (await readFile(join(DIST, 'robots.txt'), 'utf8').catch(() => '')) || 'User-agent: *\nDisallow: /\n'
  await writeFile(join(DIST, 'robots.txt'), robots)

  console.log(
    `Pre-rendered ${pages.size} pages + 404.html, sitemap.xml, feed.xml (${articles.length} posts) — ${indexable ? 'indexable' : 'hidden from search'}`,
  )
  for (const route of [...pages.keys()].sort()) console.log('  ' + route)
} finally {
  await browser.close()
  await new Promise((resolve) => server.httpServer.close(resolve))
}
