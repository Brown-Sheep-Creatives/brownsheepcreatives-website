import underlineLime from '../assets/icons/underline-lime.svg'
import Button from '../components/Button'
import GameCard from '../components/GameCard'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { games } from '../data/games'
import { nebula } from '../data/nebula'
import { pillars, type Pillar } from '../data/pillars'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './WhatWeDo.module.css'

function PillarSection({ pillar }: { pillar: Pillar }) {
  // Premium and live pillars list their games; the platform pillar has none yet.
  const pillarGames = games.filter((game) => game.model === pillar.id)

  return (
    <section id={pillar.id} className={cx(styles.pillar, pillar.tone === 'sand' && styles.sand)}>
      <div className={cx('container', styles.pillarInner)}>
        <div className={styles.pillarHead}>
          <p className={cx(styles.number, styles[pillar.accent])}>{pillar.number}</p>
          <div className={styles.pillarText}>
            <h2 className={ui.h2}>{pillar.title}</h2>
            {pillar.details.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <ul className={styles.points}>
            {pillar.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        {pillarGames.length > 0 ? (
          <div className={styles.gamesGrid}>
            {pillarGames.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        ) : pillar.link ? (
          <div className={styles.feature}>
            <img
              src={nebula.screenshot.src}
              alt={nebula.screenshot.alt}
              width={1600}
              height={817}
              loading="lazy"
              className={styles.featureImage}
            />
            <div className={styles.featureText}>
              <p className={styles.soonTitle}>{nebula.name}</p>
              <p>{nebula.tagline} Editor, 2D and 3D rendering, physics, audio and scripting, all made in-house.</p>
              <Button to={pillar.link.to} variant="pink">
                {pillar.link.label}
              </Button>
            </div>
          </div>
        ) : (
          <div className={styles.soon}>
            <p className={styles.soonTitle}>Under construction</p>
            <p>We’ll share more as it takes shape. Follow the devlog for updates.</p>
            <Button to="/news" variant="black">
              Read the devlog
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

export default function WhatWeDo() {
  return (
    <>
      <Seo
        title="What we do"
        description="Brown Sheep Creatives makes premium offline games, live-service games that keep growing, and its own platform and tools."
      />

      <section className={styles.hero}>
        <div className={cx('container', styles.heroInner)}>
          <ZineTag tone="orange-dark">What we do</ZineTag>
          <div className={styles.titleBlock}>
            <h1 className={ui.h1Riot}>
              One studio.
              <br />
              Three ways to play.
            </h1>
            <img src={underlineLime} alt="" className={styles.underline} />
          </div>
          <p className={styles.heroBody}>
            We make premium games that are complete the day you buy them, live-service games that keep growing with our
            players, and the platform and tools behind it all.
          </p>
          <nav aria-label="Jump to" className={ui.filters}>
            {pillars.map((pillar) => (
              <a key={pillar.id} href={`#${pillar.id}`} className={ui.filter}>
                {pillar.number} {pillar.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {pillars.map((pillar) => (
        <PillarSection key={pillar.id} pillar={pillar} />
      ))}

      <section className={styles.cta}>
        <div className={cx('container', styles.ctaInner)}>
          <h2 className={ui.h2}>Play it with us</h2>
          <p className={styles.heroBody}>
            Join the community to get playtest invites, early builds, and a say in what we make next.
          </p>
          <div className={ui.buttonRow}>
            <Button href={site.discordUrl} variant="pink">
              Join our Discord
            </Button>
            <Button to="/games" variant="outline">
              Explore our games
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
