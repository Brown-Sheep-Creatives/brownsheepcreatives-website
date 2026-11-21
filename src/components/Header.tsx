import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { cx } from '../utils/cx'
import Button from './Button'
import styles from './Header.module.css'

const navLinks = [
  { to: '/games', label: 'Games' },
  { to: '/news', label: 'News' },
  { to: '/manifesto', label: 'Manifesto' },
  { to: '/the-pack', label: 'The Pack' },
  { to: '/press', label: 'Press' },
]

export function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <span className={styles.badge}>B</span>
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
              className={({ isActive }) => cx(styles.link, isActive && styles.active)}
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/the-pack#careers">Join Rebel Pack</Button>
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
        </button>
      </div>

      {open && (
        <nav className={cx('container', styles.mobileNav)}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => cx(styles.mobileLink, isActive && styles.active)}
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/the-pack#careers" className={styles.mobileCta}>
            Join Rebel Pack
          </Button>
        </nav>
      )}
    </header>
  )
}
