import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Manifesto.module.css'
import ZineTag from '../components/ZineTag'

const principles = [
  {
    title: 'Corporate suits are death',
    body: "We reject the spreadsheets. We build what's raw and true, driven entirely by code sweat and interactive instinct. If a suit can approve it, it's not a Brown Sheep game.",
  },
  {
    title: 'Digital vandalism',
    body: 'Every pixel, every mesh, every arcade collision must feel like stenciling fresh graffiti on a stark highway wall. Make it loud, make it bleed, and leave a permanent mark.',
  },
  {
    title: 'No microtransaction farming',
    body: 'No loot boxes, no continuous extraction grids. When you buy our games, you get the full interactable nightmare. The complete neon dream.',
  },
  {
    title: 'Player-powered riots',
    body: "We don't bow to publisher milestones. We operate entirely in co-op with our rebel pack on Steam and Discord. The players are our only investors.",
  },
  {
    title: 'Stay dirty, stay rugged',
    body: 'We write clean, performance-optimized machine code but preserve the aesthetic grit of cardboard budgets and photocopy zines.',
  },
  {
    title: 'Play or die',
    body: "If your pulse doesn't spike within 3 seconds of pushing start, we failed. High-octane arcade frequencies or nothing at all.",
  },
]

const against = [
  'Engagement Curve Optimization',
  'Microtransaction Sub-menus',
  'Boardroom Approval Loops',
  'Sanitized Corporate Aesthetics',
]

const defending = ['Raw Indie Engine Sweat', 'Alternative Neon Controllers', 'Zine Photocopy Layouts', 'Extreme Audio Decibels']

function ManifestoHero() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.heroInner)}>
        <div className={ui.tagRow}>
          <ZineTag shadow={false}>Unconditional rebellion</ZineTag>
          <p className={styles.heroScrawl}>NO INVESTORS. NO BOARDROOMS.</p>
        </div>
        <h1 className={cx(ui.h1, styles.headline)}>
          <span>We don't</span>
          <span className={styles.lime}>Follow rules.</span>
          <span>We break them.</span>
        </h1>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className={styles.section}>
      <ol className={cx('container', styles.principles)}>
        {principles.map((principle, index) => (
          <li key={principle.title} className={styles.principle}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <div className={styles.principleText}>
              <h2 className={styles.principleTitle}>{principle.title}</h2>
              <p className={styles.principleBody}>{principle.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function PullQuote() {
  return (
    <section className={styles.pullQuote}>
      <blockquote className={cx('container', styles.pullQuoteText)}>
        "We would rather ship an interactive nightmare that tears the graphics card in two than cooperate with a cozy
        puzzle that calms your heartbeat."
      </blockquote>
    </section>
  )
}

function RebelStance() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.stance)}>
        <div className={styles.column}>
          <ZineTag tone="pink-dark" shadow={false}>
            What we vandalize &amp; destroy
          </ZineTag>
          <ul className={styles.list}>
            {against.map((item) => (
              <li key={item} className={cx(styles.item, styles.against)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.column}>
          <ZineTag tone="lime" shadow={false}>
            What we build &amp; defend
          </ZineTag>
          <ul className={styles.list}>
            {defending.map((item) => (
              <li key={item} className={styles.item}>
                * {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function Manifesto() {
  return (
    <>
      <Seo
        title="Manifesto"
        description="We don't follow rules. We break them. The punk principles of play behind every Brown Sheep Creatives game."
      />
      <ManifestoHero />
      <SectionBanner title="The punk principles of play" scrawl="Handmade digital chaos" />
      <Principles />
      <PullQuote />
      <RebelStance />
    </>
  )
}
