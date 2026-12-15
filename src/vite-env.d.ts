/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly SITE_URL?: string
  readonly SITE_INDEXABLE?: string
  readonly DISCORD_URL?: string
  readonly STEAM_URL?: string
  readonly ITCH_URL?: string
  readonly TWITTER_URL?: string
  readonly NEWSLETTER_ENDPOINT?: string
  readonly CONTACT_ENDPOINT?: string
  readonly CONTACT_EMAIL?: string
  readonly ANALYTICS_DOMAIN?: string
  readonly CF_ANALYTICS_TOKEN?: string
  readonly API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void
}
