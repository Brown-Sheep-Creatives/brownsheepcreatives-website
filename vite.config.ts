import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Only these .env variables are exposed to the browser (they end up in the public site),
  // so never add secret keys to this list.
  envPrefix: [
    'VITE_',
    'SITE_URL',
    'SITE_INDEXABLE',
    'CONTACT_ENDPOINT',
    'ANALYTICS_DOMAIN',
    'DISCORD_URL',
    'STEAM_URL',
    'ITCH_URL',
    'TWITTER_URL',
    'NEWSLETTER_ENDPOINT',
    'CONTACT_EMAIL',
    'API_BASE_URL',
  ],
})
