import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { site } from '../config/site'
import { featuredGames } from '../data/games'
import { openConsentBanner } from '../services/consent'
import { subscribeToNewsletter } from '../services/newsletter'
import Button from './Button'

const riots = featuredGames.map((game) => ({ label: game.title, to: `/games/${game.slug}` }))

const studioLinks = [
  { label: 'News', to: '/news' },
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
    <footer className="relative bg-ink">
      <div className="container-page relative flex flex-col gap-12 pb-10 pt-16">
        <div className="flex flex-col justify-between gap-12 xl:flex-row">
          <div className="flex w-full max-w-[640px] min-w-0 flex-col gap-6">
            <h2 className="text-4xl leading-[0.95] font-extrabold uppercase md:text-[56px]">
              Ready to burn
              <br />
              the rulebook?
            </h2>
            <p className="text-lg leading-normal">
              Join our mailing pack. No spam. No fluff. Just raw game builds, street keys, and secret demos dropped
              directly in your tunnel.
            </p>
            <form className="flex flex-col gap-4 sm:flex-row sm:items-start" onSubmit={handleSubmit}>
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
                className="min-w-0 flex-1 border-2 border-black bg-white px-6 py-[14px] text-base text-black placeholder:text-black focus:outline-2 focus:outline-offset-2 focus:outline-lime"
              />
              <Button type="submit" variant="black">
                {status.state === 'sending' ? 'Enlisting…' : 'Enlist now'}
              </Button>
            </form>
            <p role="status" className="min-h-6 font-scrawl text-lg">
              {status.state === 'done' && <span className="text-lime">You're in the pack. Watch your tunnel.</span>}
              {status.state === 'error' && <span className="text-pink">{status.message}</span>}
            </p>
          </div>

          <div className="flex shrink-0 flex-col">
            <div className="grid grid-cols-2 gap-6 uppercase sm:flex sm:gap-10 lg:whitespace-nowrap xl:gap-14">
              <div className="flex flex-col gap-4">
                <p className="text-lg font-bold">Riots</p>
                {riots.map((link) => (
                  <Link key={link.label} to={link.to} className="text-sm font-bold hover:text-lime">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-lg font-bold">Studio</p>
                {studioLinks.map((link) => (
                  <Link key={link.label} to={link.to} className="text-sm font-bold hover:text-lime">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-lg font-bold">Channels</p>
                {site.channels.map((link) => (
                  <a key={link.label} href={link.href} className="text-sm font-bold hover:text-lime">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-black pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-2">
            <p className="text-xl font-bold">BROWN SHEEP CREATIVES</p>
            <p className="font-scrawl text-lg">{'// PLAY OR DIE'}</p>
          </div>
          <div className="flex flex-col gap-2 md:items-end">
            <p className="text-sm font-bold">COPYRIGHT 2026. DIGITAL VANDALISM CO. ALL RIGHTS REBELLIOUS.</p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-bold text-muted uppercase">
              {legalLinks.map((link) => (
                <Link key={link.label} to={link.to} className="hover:text-lime">
                  {link.label}
                </Link>
              ))}
              <button type="button" onClick={openConsentBanner} className="cursor-pointer uppercase hover:text-lime">
                Cookie settings
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
