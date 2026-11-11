import { site } from '../config/site'

export type ContactTopic = 'business' | 'press' | 'support' | 'careers'

export type ContactMessage = {
  topic: ContactTopic
  name: string
  email: string
  message: string
}

/**
 * Sends a contact-form message. Uses CONTACT_ENDPOINT when configured (e.g. Formspree);
 * otherwise falls back to opening the visitor's email app addressed to CONTACT_EMAIL.
 * Returns how the message was handled so the form can show the right confirmation.
 */
export async function sendContactMessage(message: ContactMessage): Promise<'sent' | 'mail-app'> {
  if (site.contactEndpoint) {
    const response = await fetch(site.contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(message),
    })
    if (!response.ok) throw new Error('Message failed to send. Try again in a moment.')
    return 'sent'
  }

  if (site.contactEmail) {
    const subject = encodeURIComponent(`[${message.topic.toUpperCase()}] Message from ${message.name}`)
    const body = encodeURIComponent(`${message.message}\n\n— ${message.name} (${message.email})`)
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`
    return 'mail-app'
  }

  throw new Error('The contact form is not configured yet.')
}
