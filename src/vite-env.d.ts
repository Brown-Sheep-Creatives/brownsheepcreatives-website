/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly DISCORD_URL?: string
  readonly STEAM_URL?: string
  readonly ITCH_URL?: string
  readonly TWITTER_URL?: string
  readonly NEWSLETTER_ENDPOINT?: string
  readonly CONTACT_EMAIL?: string
  readonly API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
