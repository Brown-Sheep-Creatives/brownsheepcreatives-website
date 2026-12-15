import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const DEFAULT_SITE_URL = 'https://brownsheepcreatives.brownsheepcreative223.workers.dev'

// Temporary share links to this computer (VS Code port forwarding, Cloudflare quick tunnels).
// Vite blocks unknown hostnames by default; this only affects `npm run dev` / `npm run preview`, not the built site.
const SHARE_HOSTS = ['.devtunnels.ms', '.trycloudflare.com']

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
    // Folder the site is served from. "/" by default; GitHub Pages needs "/<repo-name>/" (set BASE_PATH in the workflow).
    base: env.BASE_PATH || '/',
    plugins: [react(), siteUrlInHtml(env.SITE_URL || DEFAULT_SITE_URL)],
    build: {
      // Never embed font files in the CSS: the accented-letter sets are rarely needed, and embedding them would
      // make the main stylesheet (which blocks the first paint) bigger for everyone.
      assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
    },
    server: { allowedHosts: SHARE_HOSTS },
    preview: { allowedHosts: SHARE_HOSTS },
    // Only these .env variables are exposed to the browser (they end up in the public site),
    // so never add secret keys to this list.
    envPrefix: [
      'VITE_',
      'SITE_URL',
      'SITE_INDEXABLE',
      'CONTACT_ENDPOINT',
      'ANALYTICS_DOMAIN',
      'CF_ANALYTICS_TOKEN',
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
