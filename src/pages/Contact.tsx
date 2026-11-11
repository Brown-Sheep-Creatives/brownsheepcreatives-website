import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../components/Button'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { track } from '../services/analytics'
import { sendContactMessage, type ContactTopic } from '../services/contact'

const topics: { id: ContactTopic; label: string; hint: string }[] = [
  { id: 'business', label: 'Business', hint: 'Partnerships, publishing, licensing, collabs.' },
  { id: 'press', label: 'Press', hint: 'Interviews, review keys, creator programs.' },
  { id: 'support', label: 'Player support', hint: 'Bugs, refunds, save files, crashes.' },
  { id: 'careers', label: 'Careers', hint: 'Open roles or an open application.' },
]

type Status = { state: 'idle' | 'sending' | 'sent' | 'mail-app' } | { state: 'error'; message: string }

const fieldClass =
  'w-full border-2 border-black bg-white px-5 py-3.5 text-base text-black placeholder:text-black/50 focus:outline-2 focus:outline-offset-2 focus:outline-lime'

export default function Contact() {
  const [params] = useSearchParams()
  const initialTopic = topics.some((t) => t.id === params.get('topic')) ? (params.get('topic') as ContactTopic) : 'business'
  const [topic, setTopic] = useState<ContactTopic>(initialTopic)
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus({ state: 'sending' })
    try {
      const result = await sendContactMessage({
        topic,
        name: String(data.get('name')),
        email: String(data.get('email')),
        message: String(data.get('message')),
      })
      track('Contact', { topic })
      if (result === 'sent') form.reset()
      setStatus({ state: result })
    } catch (error) {
      setStatus({ state: 'error', message: error instanceof Error ? error.message : 'Something went wrong.' })
    }
  }

  return (
    <>
      <Seo title="Contact" description="Business, press, player support or careers — get in touch with the Brown Sheep Creatives pack." />

      <section className="bg-ink">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col items-start gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <ZineTag tone="pink">Open channel</ZineTag>
              <p className="font-scrawl text-2xl text-lime">We read everything. Eventually.</p>
            </div>
            <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">
              Talk to
              <br />
              the pack
            </h1>
            <p className="max-w-[520px] text-lg leading-normal text-muted">
              Pick a channel so your message lands with the right sheep. Business and press replies within 3 working days.
            </p>
            {site.contactEmail && (
              <p className="text-lg">
                Prefer email?{' '}
                <a href={`mailto:${site.contactEmail}`} className="font-bold text-lime hover:underline">
                  {site.contactEmail}
                </a>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 border-4 border-black bg-steel p-6 shadow-[12px_12px_0_#000] sm:p-10">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-sm font-bold uppercase">What's this about?</legend>
              <div className="grid grid-cols-2 gap-3">
                {topics.map((item) => (
                  <label
                    key={item.id}
                    className={`cursor-pointer border-2 border-black px-4 py-3 text-sm font-bold uppercase transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime ${
                      topic === item.id ? 'bg-lime text-black' : 'bg-ink text-white hover:bg-coal'
                    }`}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={item.id}
                      checked={topic === item.id}
                      onChange={() => setTopic(item.id)}
                      className="sr-only"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
              <p className="font-scrawl text-lg text-lime">{topics.find((t) => t.id === topic)?.hint}</p>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-bold uppercase">
                Name
                <input name="name" required autoComplete="name" className={fieldClass} placeholder="Your tag" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold uppercase">
                Email
                <input name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@domain.com" />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-bold uppercase">
              Message
              <textarea name="message" required rows={6} className={`${fieldClass} resize-y`} placeholder="Spill it." />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" variant="black">
                {status.state === 'sending' ? 'Sending…' : 'Send transmission'}
              </Button>
              <p role="status" className="font-scrawl text-lg">
                {status.state === 'sent' && <span className="text-lime">Received. The pack will be in touch.</span>}
                {status.state === 'mail-app' && <span className="text-lime">Opening your email app…</span>}
                {status.state === 'error' && <span className="text-pink">{status.message}</span>}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
