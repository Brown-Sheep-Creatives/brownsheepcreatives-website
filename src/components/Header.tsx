import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Button from './Button'

const navLinks = [
  { to: '/games', label: 'Games' },
  { to: '/news', label: 'News' },
  { to: '/manifesto', label: 'Manifesto' },
  { to: '/the-pack', label: 'The Pack' },
  { to: '/press', label: 'Press' },
]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center border-2 border-black bg-orange font-riot text-2xl text-black">
        B
      </span>
      <span className="text-lg font-bold uppercase whitespace-nowrap md:text-xl">Brown Sheep Creatives</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-steel bg-ink">
      <div className="container-page flex items-center justify-between py-5">
        <Logo />

        <nav className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-bold uppercase transition-colors hover:text-lime ${isActive ? 'text-lime' : 'text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/the-pack#careers">Join Rebel Pack</Button>
        </nav>

        <button
          type="button"
          className="flex size-10 cursor-pointer flex-col items-center justify-center gap-1.5 border-2 border-black bg-lime xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-5 bg-black transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 bg-black transition ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 bg-black transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav className="container-page flex flex-col gap-5 border-t border-steel pb-6 pt-5 xl:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `text-base font-bold uppercase ${isActive ? 'text-lime' : 'text-white'}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/the-pack#careers" className="self-start">
            Join Rebel Pack
          </Button>
        </nav>
      )}
    </header>
  )
}
