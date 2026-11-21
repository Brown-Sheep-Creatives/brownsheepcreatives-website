import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../components/Button'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { track } from '../services/analytics'
import { sendContactMessage, type ContactTopic } from '../services/contact'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Contact.module.css'

const topics: { id: ContactTopic; label: string; hint: string }[] = [
  { id: 'business', label: 'Business', hint: 'Partnerships, publishing, licensing, collabs.' },
  { id: 'press', label: 'Press', hint: 'Interviews, review keys, creator programs.' },
  { id: 'support', label: 'Player support', hint: 'Bugs, refunds, save files, crashes.' },
  { id: 'careers', label: 'Careers', hint: 'Open roles or an open application.' },
]

type Status = { state: 'idle' | 'sending' | 'sent' | 'mail-app' } | { state: 'error'; message: string }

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

      <section className={styles.section}>
        <div className={cx('container', styles.inner)}>
          <div className={styles.intro}>
            <div className={ui.tagRow}>
              <ZineTag tone="pink">Open channel</ZineTag>
              <p className={styles.introScrawl}>We read everything. Eventually.</p>
            </div>
            <h1 className={ui.h1}>
              Talk to
              <br />
              the pack
            </h1>
            <p className={styles.introBody}>
              Pick a channel so your message lands with the right sheep. Business and press replies within 3 working days.
            </p>
            {site.contactEmail && (
              <p className={styles.email}>
                Prefer email? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <fieldset className={styles.topics}>
              <legend className={styles.legend}>What's this about?</legend>
              <div className={styles.topicGrid}>
                {topics.map((item) => (
                  <label key={item.id} className={cx(styles.topic, topic === item.id && styles.topicActive)}>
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
              <p className={styles.hint}>{topics.find((t) => t.id === topic)?.hint}</p>
            </fieldset>

            <div className={styles.row}>
              <label className={styles.field}>
                Name
                <input name="name" required autoComplete="name" className={styles.input} placeholder="Your tag" />
              </label>
              <label className={styles.field}>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={styles.input}
                  placeholder="you@domain.com"
                />
              </label>
            </div>
            <label className={styles.field}>
              Message
              <textarea name="message" required rows={6} className={cx(styles.input, styles.textarea)} placeholder="Spill it." />
            </label>

            <div className={styles.footer}>
              <Button type="submit" variant="black">
                {status.state === 'sending' ? 'Sending…' : 'Send transmission'}
              </Button>
              <p role="status" className={styles.status}>
                {status.state === 'sent' && <span className={styles.success}>Received. The pack will be in touch.</span>}
                {status.state === 'mail-app' && <span className={styles.success}>Opening your email app…</span>}
                {status.state === 'error' && <span className={styles.error}>{status.message}</span>}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
