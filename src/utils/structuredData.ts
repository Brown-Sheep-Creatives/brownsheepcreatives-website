import { publicUrl, site } from '../config/site'
import { team } from '../data/team'

/*
 * Structured data (schema.org JSON-LD): machine-readable facts that help Google show the studio's logo,
 * a studio info panel and breadcrumbs in search results. Rendered into <head> by <Seo>.
 * Test a page at https://search.google.com/test/rich-results once the site is live.
 */

export type JsonLd = Record<string, unknown>

/** Full URL for anything on the site: an imported asset ("/…/assets/x.webp") or an app path ("/games/"). */
export function absoluteUrl(url: string) {
  return new URL(url, `${site.url}/`).href
}

/** Full canonical URL of an app route; pre-rendered pages are folders, so it ends with a slash. */
export function pageUrl(pathname: string) {
  return `${site.url}${pathname.endsWith('/') ? pathname : `${pathname}/`}`
}

const ORGANIZATION_ID = `${site.url}/#organization`
const WEBSITE_ID = `${site.url}/#website`

/** Other pages point at the studio with this instead of repeating all its details. */
export const studioRef = { '@id': ORGANIZATION_ID }

/** Social/store profiles that are actually set (placeholders "#" are skipped). */
const profiles = site.channels.map((channel) => channel.href).filter((href) => href.startsWith('http'))

export function organization(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: site.name,
    url: `${site.url}/`,
    // Square logo on a solid background, the format Google asks for (at least 112×112).
    logo: absoluteUrl(publicUrl('icon-512.png')),
    description:
      'Independent game studio making premium offline games, live-service worlds, and the platform and tools that power them.',
    founder: team.map((founder) => ({ '@type': 'Person', name: founder.fullName, jobTitle: founder.title })),
    ...(site.contactEmail && { email: site.contactEmail }),
    ...(profiles.length > 0 && { sameAs: profiles }),
  }
}

export function website(): JsonLd {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, name: site.name, url: `${site.url}/`, publisher: studioRef }
}

export type Breadcrumb = { name: string; path: string }

/** "Brown Sheep Creatives › Games › Neon Vandals" in search results. The home page is added automatically. */
export function breadcrumbList(crumbs: Breadcrumb[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: pageUrl(crumb.path),
    })),
  }
}
