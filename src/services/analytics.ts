import { site } from '../config/site'
import { getConsent } from './consent'

/*
 * Privacy-friendly analytics. Nothing loads until the visitor accepts analytics in the cookie banner.
 * Two providers can be switched on by setting their value at build time (both may run at once):
 *   - Cloudflare Web Analytics: CF_ANALYTICS_TOKEN (free, no cookies, page views only)
 *   - Plausible: ANALYTICS_DOMAIN (paid, also records the custom events sent with track())
 * Swap the implementation here to change providers; the rest of the site only calls initAnalytics() and track().
 */

let loaded = false

export function initAnalytics() {
  if (loaded || getConsent() !== 'all') return
  loaded = true

  if (site.cloudflareAnalyticsToken) {
    const script = document.createElement('script')
    script.defer = true
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
    // spa: counts a page view on every in-app route change, not just the first page load
    script.dataset.cfBeacon = JSON.stringify({ token: site.cloudflareAnalyticsToken, spa: true })
    document.head.appendChild(script)
  }

  if (site.analyticsDomain) {
    const script = document.createElement('script')
    script.defer = true
    script.dataset.domain = site.analyticsDomain
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)
  }
}

/** Records a custom event, e.g. track('Contact', { topic: 'press' }). Plausible only. */
export function track(event: string, props?: Record<string, string>) {
  if (import.meta.env.DEV) console.debug('[analytics]', event, props ?? '')
  if (getConsent() !== 'all') return
  window.plausible?.(event, props ? { props } : undefined)
}
