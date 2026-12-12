import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import ramPixel from '../assets/brand/ram-pixel-48.png'
import { site } from '../config/site'
import { cx } from '../utils/cx'
import Button from './Button'
import styles from './Header.module.css'

type NavItem = { to: string; label: string; /** Stand-out style for something we want nobody to miss. */ highlight?: boolean }

const navLinks: NavItem[] = [
  { to: '/games', label: 'Games' },
  { to: '/what-we-do', label: 'What We Do' },
  { to: '/nebula', label: 'Nebula', highlight: true },
  { to: '/news', label: 'Devlog' },
  { to: '/the-pack', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
]

/** Link text; highlighted links get a twinkling star and a "NEW" sticker. */
function LinkContent({ link }: { link: NavItem }) {
  if (!link.highlight) return <>{link.label}</>
  return (
    <>
      <span className={styles.star} aria-hidden="true">
        ✦
      </span>
      {link.label}
      <span className={styles.newTag}>New</span>
    </>
  )
}

export function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src={ramPixel} alt="" width={48} height={48} className={styles.badge} />
      <span className={styles.wordmark}>Brown Sheep Creatives</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={cx('container', styles.bar)}>
        <Logo />

        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cx(styles.link, isActive && styles.active, link.highlight && styles.highlight)
              }
            >
              <LinkContent link={link} />
            </NavLink>
          ))}
          <Button href={site.discordUrl}>Join our Discord</Button>
        </nav>

        <button
          type="button"
          className={cx(styles.menuButton, open && styles.open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.bun} />
          <span className={styles.bun} />
          <span className={styles.bun} />
          {!open && <span className={styles.menuDot} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav className={cx('container', styles.mobileNav)}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cx(styles.mobileLink, isActive && styles.active, link.highlight && styles.highlight)
              }
            >
              <LinkContent link={link} />
            </NavLink>
          ))}
          <Button href={site.discordUrl} className={styles.mobileCta}>
            Join our Discord
          </Button>
        </nav>
      )}
    </header>
  )
}
