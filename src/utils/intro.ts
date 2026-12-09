const STORAGE_KEY = 'bsc-intro-seen'

/** How long before a returning visitor sees the intro again. */
const REPLAY_AFTER_DAYS = 30

/**
 * Whether the intro should play. It only plays when a visitor lands on the home page
 * (not on a shared link to a game or devlog post), once every 30 days, and never for
 * visitors who ask their device for reduced motion.
 */
export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false
  if (isIntroRecording()) return true
  if (window.location.pathname !== import.meta.env.BASE_URL) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    const seenAt = Number(localStorage.getItem(STORAGE_KEY))
    if (!seenAt) return true
    return Date.now() - seenAt > REPLAY_AFTER_DAYS * 24 * 60 * 60 * 1000
  } catch {
    // Storage blocked (some private modes): skip the intro rather than replay it on every page load.
    return false
  }
}

/**
 * Recording mode for capturing the intro as a video (e.g. an Instagram teaser):
 * open any page with ?record-intro. The intro waits for a click, plays with sound,
 * hides the Skip/sound buttons and can't be skipped by accident.
 */
export function isIntroRecording(): boolean {
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).has('record-intro')
}

export function markIntroSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()))
  } catch {
    // Storage can be blocked; shouldShowIntro already skips the intro in that case.
  }
}

/** Clears the "seen" flag so the intro plays on the next visit to the home page. */
export function resetIntro() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore: nothing to reset.
  }
}
