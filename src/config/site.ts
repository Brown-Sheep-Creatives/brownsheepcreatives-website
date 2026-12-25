/*
 * Central place for site-wide settings and third-party endpoints.
 * Values come from environment variables (see .env.example) so integrations
 * can be switched on per environment without code changes.
 */

const env = import.meta.env

/**
 * Folder the site is served from: "/" normally, "/brownsheepcreatives-website/" on GitHub Pages.
 * Set with BASE_PATH at build time (see vite.config.ts).
 */
export const basePath = env.BASE_URL

/** Turns a file in /public into a link that works under any base path, e.g. publicUrl('press/logo.svg'). */
export function publicUrl(path: string) {
  return basePath + path.replace(/^\//, '')
}

const contactEmail = env.CONTACT_EMAIL ?? ''

/**
 * The Cloudflare Web Analytics token. Accepts either the bare token or the whole snippet Cloudflare shows
 * (<script … data-cf-beacon='{"token": "abc123"}'>): in that case the token is picked out of it.
 */
function cloudflareToken(value = '') {
  const fromSnippet = value.match(/"token"\s*:\s*"([^"]+)"/)
  return fromSnippet ? fromSnippet[1] : value.trim()
}

export const site = {
  name: 'Brown Sheep Creatives',
  /** Public URL, used for canonical links and social previews. */
  url: (env.SITE_URL || 'https://brownsheepcreatives.brownsheepcreative223.workers.dev').replace(/\/$/, ''),
  /** Search engines are told not to index the site until this is "true" (keeps dummy content out of Google). */
  indexable: env.SITE_INDEXABLE === 'true',
  apiBaseUrl: env.API_BASE_URL ?? '',
  newsletterEndpoint: env.NEWSLETTER_ENDPOINT ?? '',
  contactEndpoint: env.CONTACT_ENDPOINT ?? '',
  /** Cloudflare Web Analytics site token (free, cookieless) — only loaded after cookie consent. */
  cloudflareAnalyticsToken: cloudflareToken(env.CF_ANALYTICS_TOKEN),
  /** Privacy-friendly analytics (Plausible) — only loaded after cookie consent. */
  analyticsDomain: env.ANALYTICS_DOMAIN ?? '',
  contactEmail,
  steamUrl: env.STEAM_URL || '#',
  discordUrl: env.DISCORD_URL || '#',
  channels: [
    { label: 'Discord Server', href: env.DISCORD_URL || '#' },
    { label: 'Steam Hub', href: env.STEAM_URL || '#' },
    { label: 'Itch.io Page', href: env.ITCH_URL || '#' },
    { label: 'Twitter / X', href: env.TWITTER_URL || '#' },
  ],
}
