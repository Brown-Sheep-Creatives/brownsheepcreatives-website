import { site } from '../config/site'
import { getConsent } from './consent'

/*
 * Privacy-friendly analytics (Plausible). Nothing loads until the visitor accepts cookies
 * and ANALYTICS_DOMAIN is configured. Swap the implementation here to change providers.
 */

let loaded = false

export function initAnalytics() {
  if (loaded || getConsent() !== 'all' || !site.analyticsDomain) return
  loaded = true
  const script = document.createElement('script')
  script.defer = true
  script.dataset.domain = site.analyticsDomain
  script.src = 'https://plausible.io/js/script.js'
  document.head.appendChild(script)
}

/** Records a custom event, e.g. track('Wishlist', { game: 'asphalt-rush' }). */
export function track(event: string, props?: Record<string, string>) {
  if (import.meta.env.DEV) console.debug('[analytics]', event, props ?? '')
  if (getConsent() !== 'all') return
  window.plausible?.(event, props ? { props } : undefined)
}
