/*
 * Central place for site-wide settings and third-party endpoints.
 * Values come from environment variables (see .env.example) so integrations
 * can be switched on per environment without code changes.
 */

const env = import.meta.env

export const site = {
  name: 'Brown Sheep Creatives',
  apiBaseUrl: env.API_BASE_URL ?? '',
  newsletterEndpoint: env.NEWSLETTER_ENDPOINT ?? '',
  /** Used by "Enlist project" / "Hijack the role" until a contact form or ATS is wired up. */
  contactHref: env.CONTACT_EMAIL ? `mailto:${env.CONTACT_EMAIL}` : '#',
  channels: [
    { label: 'Discord Server', href: env.DISCORD_URL || '#' },
    { label: 'Steam Hub', href: env.STEAM_URL || '#' },
    { label: 'Itch.io Page', href: env.ITCH_URL || '#' },
    { label: 'Twitter / X', href: env.TWITTER_URL || '#' },
  ],
}
