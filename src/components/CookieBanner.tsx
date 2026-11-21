import { useEffect } from 'react'
import { Link } from 'react-router'
import { initAnalytics } from '../services/analytics'
import { setConsent, useConsent } from '../services/consent'
import { cx } from '../utils/cx'
import styles from './CookieBanner.module.css'

export default function CookieBanner() {
  const { consent, bannerOpen } = useConsent()

  useEffect(() => {
    if (consent === 'all') initAnalytics()
  }, [consent])

  if (!bannerOpen) return null

  return (
    <div role="dialog" aria-label="Cookie preferences" className={styles.banner}>
      <p className={styles.text}>
        <span className={styles.title}>Cookies?</span> We only use essential storage, plus privacy-friendly analytics if
        you say yes.{' '}
        <Link to="/cookies" className={styles.details}>
          Details
        </Link>
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => setConsent('essential')} className={cx(styles.choice, styles.essential)}>
          Essential only
        </button>
        <button type="button" onClick={() => setConsent('all')} className={cx(styles.choice, styles.accept)}>
          Accept all
        </button>
      </div>
    </div>
  )
}
