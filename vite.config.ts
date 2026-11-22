import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const DEFAULT_SITE_URL = 'https://brownsheepcreatives.netlify.app'

/** Replaces __SITE_URL__ in index.html, so share previews get absolute links (Discord/Facebook need them). */
function siteUrlInHtml(siteUrl: string): Plugin {
  return {
    name: 'site-url-in-html',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl.replace(/\/$/, '')),
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }

  return {
    plugins: [react(), siteUrlInHtml(env.SITE_URL || DEFAULT_SITE_URL)],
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
  }
})
