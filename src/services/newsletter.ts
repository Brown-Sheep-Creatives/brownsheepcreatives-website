import { site } from '../config/site'

/**
 * Sends an email address to the configured newsletter endpoint.
 * Swap the body/headers here when wiring a specific provider.
 */
export async function subscribeToNewsletter(email: string): Promise<void> {
  if (!site.newsletterEndpoint) {
    throw new Error('Newsletter signup is not configured yet.')
  }

  const response = await fetch(site.newsletterEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email }),
  })

  if (!response.ok) {
    throw new Error('Signup failed. Try again in a moment.')
  }
}
