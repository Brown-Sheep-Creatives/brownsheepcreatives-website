import { useSyncExternalStore } from 'react'

/*
 * Cookie consent state, persisted in localStorage and shared via a tiny external store
 * so the banner, the footer "Cookie settings" link and analytics stay in sync.
 */

export type Consent = 'all' | 'essential' | null

const STORAGE_KEY = 'bsc-consent'
const listeners = new Set<() => void>()

let consent: Consent = readStored()
let bannerForcedOpen = false

function readStored(): Consent {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'all' || value === 'essential' ? value : null
  } catch {
    return null
  }
}

function emit() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getConsent(): Consent {
  return consent
}

export function setConsent(value: Exclude<Consent, null>) {
  consent = value
  bannerForcedOpen = false
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Storage blocked: the choice lasts for this page view only.
  }
  emit()
}

/** Re-opens the banner (footer "Cookie settings" link). */
export function openConsentBanner() {
  bannerForcedOpen = true
  emit()
}

export function useConsent() {
  const value = useSyncExternalStore(subscribe, getConsent, () => null)
  const bannerOpen = useSyncExternalStore(subscribe, () => bannerForcedOpen || consent === null, () => false)
  return { consent: value, bannerOpen }
}
