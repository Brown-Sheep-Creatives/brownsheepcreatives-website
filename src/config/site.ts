/*
 * Central place for site-wide settings and third-party endpoints.
 * Values come from environment variables (see .env.example) so integrations
 * can be switched on per environment without code changes.
 */

const env = import.meta.env

const contactEmail = env.CONTACT_EMAIL ?? ''

export const site = {
  name: 'Brown Sheep Creatives',
  /** Public URL, used for canonical links and social previews. */
  url: (env.SITE_URL || 'https://brownsheepcreatives.netlify.app').replace(/\/$/, ''),
  /** Search engines are told not to index the site until this is "true" (keeps dummy content out of Google). */
  indexable: env.SITE_INDEXABLE === 'true',
  apiBaseUrl: env.API_BASE_URL ?? '',
  newsletterEndpoint: env.NEWSLETTER_ENDPOINT ?? '',
  contactEndpoint: env.CONTACT_ENDPOINT ?? '',
  /** Privacy-friendly analytics (Plausible) — only loaded after cookie consent. */
  analyticsDomain: env.ANALYTICS_DOMAIN ?? '',
  contactEmail,
  /** Used by "Enlist project" / "Hijack the role" until a contact form or ATS is wired up. */
  contactHref: contactEmail ? `mailto:${contactEmail}` : '/contact',
  steamUrl: env.STEAM_URL || '#',
  channels: [
    { label: 'Discord Server', href: env.DISCORD_URL || '#' },
    { label: 'Steam Hub', href: env.STEAM_URL || '#' },
    { label: 'Itch.io Page', href: env.ITCH_URL || '#' },
    { label: 'Twitter / X', href: env.TWITTER_URL || '#' },
  ],
}
