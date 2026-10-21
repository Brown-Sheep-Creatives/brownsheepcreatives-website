const STORAGE_KEY = 'bsc-intro-seen'

/** Whether the intro should play: once per browser session, never for reduced-motion users. */
export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== '1'
  } catch {
    return true
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Storage can be blocked (private mode); the intro will simply play again next load.
  }
}
