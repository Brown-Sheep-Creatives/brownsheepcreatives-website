import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { basePath, site } from '../config/site'
import { featuredGames } from '../data/games'
import { openConsentBanner } from '../services/consent'
import { subscribeToNewsletter } from '../services/newsletter'
import { cx } from '../utils/cx'
import { resetIntro } from '../utils/intro'
import Button from './Button'
import styles from './Footer.module.css'

const riots = featuredGames.map((game) => ({ label: game.title, to: `/games/${game.slug}` }))

const studioLinks = [
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'Nebula Engine', to: '/nebula' },
  { label: 'Devlog', to: '/news' },
  { label: 'Manifesto', to: '/manifesto' },
  { label: 'The Pack', to: '/the-pack' },
  { label: 'Press Kit', to: '/press' },
  { label: 'Contact', to: '/contact' },
]

const legalLinks = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Cookies', to: '/cookies' },
]

type SignupStatus = { state: 'idle' | 'sending' | 'done' } | { state: 'error'; message: string }

export default function Footer() {
  const [status, setStatus] = useState<SignupStatus>({ state: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = new FormData(form).get('email') as string
    setStatus({ state: 'sending' })
    try {
      await subscribeToNewsletter(email)
      form.reset()
      setStatus({ state: 'done' })
    } catch (error) {
      setStatus({ state: 'error', message: error instanceof Error ? error.message : 'Something went wrong.' })
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={cx('container', styles.inner)}>
        <div className={styles.top}>
          <div className={styles.signup}>
            <h2 className={styles.title}>
              Ready to burn
              <br />
              the rulebook?
            </h2>
            <p className={styles.intro}>
              Join our mailing pack. No spam. No fluff. Just raw game builds, street keys, and secret demos dropped
              directly in your tunnel.
            </p>
            <form className={styles.form} onSubmit={handleSubmit}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                disabled={status.state === 'sending'}
                placeholder="ENTER YOUR DIGITAL CORRESPONDENCE..."
                className={styles.input}
              />
              <Button type="submit" variant="black">
                {status.state === 'sending' ? 'Enlisting…' : 'Enlist now'}
              </Button>
            </form>
            <p role="status" className={styles.status}>
              {status.state === 'done' && <span className={styles.success}>You're in the pack. Watch your tunnel.</span>}
              {status.state === 'error' && <span className={styles.error}>{status.message}</span>}
            </p>
          </div>

          <div className={styles.columns}>
            <div className={styles.column}>
              <p className={styles.columnTitle}>Games</p>
              {riots.map((link) => (
                <Link key={link.label} to={link.to} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className={styles.column}>
              <p className={styles.columnTitle}>Studio</p>
              {studioLinks.map((link) => (
                <Link key={link.label} to={link.to} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className={styles.column}>
              <p className={styles.columnTitle}>Channels</p>
              {site.channels.map((link) => (
                <a key={link.label} href={link.href} className={styles.link}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.brand}>
            <p className={styles.brandName}>BROWN SHEEP CREATIVES</p>
            <p className={styles.brandScrawl}>{'// PLAY OR DIE'}</p>
          </div>
          <div className={styles.legal}>
            <p className={styles.copyright}>COPYRIGHT 2026. DIGITAL VANDALISM CO. ALL RIGHTS REBELLIOUS.</p>
            <nav aria-label="Legal" className={styles.legalLinks}>
              {legalLinks.map((link) => (
                <Link key={link.label} to={link.to}>
                  {link.label}
                </Link>
              ))}
              <button type="button" onClick={openConsentBanner}>
                Cookie settings
              </button>
              <button
                type="button"
                onClick={() => {
                  resetIntro()
                  window.location.assign(basePath)
                }}
              >
                Replay intro
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
