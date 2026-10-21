import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { site } from '../config/site'
import { subscribeToNewsletter } from '../services/newsletter'
import Button from './Button'

const riots = [
  { label: 'Death by Spraypaint', to: '/games#death-by-spraypaint' },
  { label: 'Concrete Nightmares', to: '/games#concrete-nightmares' },
  { label: 'Asphalt Rush', to: '/games#asphalt-rush' },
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
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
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

          {/* The sticker sits in the top padding on desktop (as in Figma) so the link columns line up with the headline */}
          <div className="flex shrink-0 flex-col items-start gap-6 lg:-mt-[52px] lg:items-end lg:gap-0">
            <p className="w-[320px] max-w-full border-2 border-black bg-coal px-4 py-3 text-xl font-bold whitespace-nowrap uppercase text-paper">
              Play the revolution
            </p>
            <div className="grid grid-cols-2 gap-6 uppercase sm:flex sm:gap-10 lg:whitespace-nowrap xl:gap-20">
              <div className="flex flex-col gap-4 lg:min-w-[170px] xl:w-[200px]">
                <p className="text-lg font-bold">Riots</p>
                {riots.map((link) => (
                  <Link key={link.label} to={link.to} className="text-sm font-bold hover:text-lime">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-4 lg:min-w-[170px] xl:w-[200px]">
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
          <p className="text-sm font-bold">COPYRIGHT 2026. DIGITAL VANDALISM CO. ALL RIGHTS REBELLIOUS.</p>
        </div>
      </div>
    </footer>
  )
}
