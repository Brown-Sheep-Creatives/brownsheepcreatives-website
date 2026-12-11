import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import styles from './TvGlitch.module.css'

/*
 * Old-TV effect for the whole site:
 *  - faint CRT scanlines, always on
 *  - a short "signal glitch" at random moments (screen jitter, colour split, rolling static band)
 *  - the same glitch as a "channel switch" whenever the visitor opens another page
 *
 * Kept calm on purpose: no white flashes, one burst at a time, never more than a few frames.
 * Turned off completely for visitors whose device asks for reduced motion.
 */

/** Tweak these to make the effect more or less frequent. */
const MIN_GAP_MS = 12_000
const MAX_GAP_MS = 25_000
const BURST_MS = 380

/** Class put on <html> during a burst; global.css uses it to jitter the page. */
const GLITCH_CLASS = 'tv-glitching'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function TvGlitch({ paused = false }: { paused?: boolean }) {
  const { pathname } = useLocation()
  // Each burst gets a new key so its CSS animation restarts from the beginning.
  const [burst, setBurst] = useState<number | null>(null)
  const endTimer = useRef<number | undefined>(undefined)
  const firstPath = useRef(true)

  const trigger = useCallback(() => {
    if (paused || prefersReducedMotion() || document.hidden) return
    window.clearTimeout(endTimer.current)
    document.documentElement.classList.add(GLITCH_CLASS)
    setBurst(Date.now())
    endTimer.current = window.setTimeout(() => {
      document.documentElement.classList.remove(GLITCH_CLASS)
      setBurst(null)
    }, BURST_MS)
  }, [paused])

  // Random bursts while the visitor is on the site
  useEffect(() => {
    let timer: number
    const schedule = () => {
      timer = window.setTimeout(() => {
        trigger()
        schedule()
      }, MIN_GAP_MS + Math.random() * (MAX_GAP_MS - MIN_GAP_MS))
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [trigger])

  // "Channel switch" when the page changes (not on the very first load)
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    trigger()
  }, [pathname, trigger])

  useEffect(
    () => () => {
      window.clearTimeout(endTimer.current)
      document.documentElement.classList.remove(GLITCH_CLASS)
    },
    [],
  )

  return (
    <div aria-hidden className={styles.tv}>
      <div className={styles.scanlines} />
      {burst !== null && (
        <div key={burst} className={styles.burst}>
          <div className={styles.noise} />
          <div className={styles.band} />
          <div className={styles.tear} />
        </div>
      )}
    </div>
  )
}
