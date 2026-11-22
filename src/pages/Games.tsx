import { useState } from 'react'
import arrowLongBlack from '../assets/icons/arrow-long-black.svg'
import underlineLime from '../assets/icons/underline-lime.svg'
import projectBlackSheep from '../assets/images/project-black-sheep.webp'
import sheepRevolution from '../assets/images/game-sheep-revolution.webp'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import { site } from '../config/site'
import { games, gameCategories, statusLabels, type Game, type GameCategory } from '../data/games'
import { track } from '../services/analytics'
import { Link } from 'react-router'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Games.module.css'
import { ShaderFill } from '../lib/custom-effect-runtime/index'
import {
  manifest as concentricManifest,
  render as concentricRender,
  setup as concentricSetup,
} from '../lib/custom-effects/CodeComponentId_c2b302fbdfce8a1ec92a5a80b10a5916ab506ed7_615'

// Concentric-pattern shader authored on the flagship card in Figma.
// Defined at module level so its identity is stable across renders.
const flagshipShader = {
  setup: concentricSetup,
  render: concentricRender,
  params: {
    falloff: 2.299999952316284,
    inverseFalloff: false,
    ringCount: 3,
    offset: 0,
    shape: 0,
    transform: { x: 50, y: 50, radius: 51.739131927490234, angle: 180 },
    color: { r: 1, g: 1, b: 1, a: 1 },
  },
  manifest: concentricManifest,
}

// What the studio makes (no invented numbers while the studio is new).
const stats = [
  { value: '01', label: 'PREMIUM OFFLINE GAMES' },
  { value: '02', label: 'LIVE-SERVICE WORLDS' },
  { value: '03', label: 'OUR OWN PLATFORM & TOOLS' },
]

const marqueeText = '* DEATH BY SPRAYPAINT * CONCRETE NIGHTMARES * ASPHALT RUSH'

function GamesHero() {
  return (
    <section className={styles.hero}>
      <div className={cx('container', styles.heroInner)}>
        <div className={styles.heroTags}>
          <span className={cx(ui.badge, styles.bypass)}>System bypass activated</span>
          <span className={styles.portfolio}>LOAD_PORTFOLIO_V2.0</span>
        </div>
        <div className={styles.titleBlock}>
          <h1 className={ui.h1Riot}>
            Our
            <br />
            rebel games
          </h1>
          <img src={underlineLime} alt="" width={420} height={8} className={styles.underline} />
        </div>
        <p className={styles.heroBody}>
          We don't do mass-market sanitization. These are highly kinetic interactive nightmares, retro glitch
          distortions, and neon spraypaint playgrounds. Grab a demo key and start the hijack.
        </p>
      </div>
    </section>
  )
}

function FeaturedGame() {
  return (
    <article className={styles.flagship}>
      <div aria-hidden className={styles.flagshipBg}>
        <div className={styles.flagshipFill} />
        <ShaderFill shader={flagshipShader} />
      </div>
      <img src={sheepRevolution} alt="Sheep Revolution 2099 key art" className={styles.flagshipImage} />
      <div className={styles.flagshipInfo}>
        <div className={styles.flagshipTags}>
          <span className={styles.flagshipLabel}>Flagship riot</span>
          <span className={styles.flagshipScrawl}>9.9 Decibels Over Limits</span>
        </div>
        <h2 className={ui.h2}>Sheep Revolution 2099</h2>
        <p className={styles.flagshipBody}>
          The ultimate co-op corporate hijacking emulator. Sneak in, spray the server racks, hijack the broadcast
          tower, and escape on neon-lit skateboards before the executive cleanup squad arrives.
        </p>
        <div className={ui.buttonRow}>
          <Button href="#" icon={{ src: arrowLongBlack, width: 56, height: 28 }}>
            Play alpha 0.4.9
          </Button>
          <Button href="#" variant="outline">
            Watch VHS trailer
          </Button>
        </div>
      </div>
    </article>
  )
}

function CatalogCard({ game }: { game: Game }) {
  return (
    <article id={game.slug} className={styles.card}>
      <Link to={`/games/${game.slug}`} className={styles.cardMedia}>
        <img src={game.catalogImage} alt={`${game.title} key art`} loading="lazy" className={styles.cardImage} />
      </Link>
      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <p className={styles.genre}>{game.genre}</p>
          <span className={styles.status}>{statusLabels[game.status]}</span>
        </div>
        <h3 className={styles.cardTitle}>
          <Link to={`/games/${game.slug}`}>{game.title}</Link>
        </h3>
        <p className={styles.cardBodyText}>{game.description}</p>
        <div className={styles.cardActions}>
          <Button to={`/games/${game.slug}`}>{game.status === 'coming-soon' ? 'View riot' : 'Buy now'}</Button>
          <Button
            href={site.steamUrl}
            variant="outline"
            onClick={() => track('Wishlist', { game: game.slug, store: 'Steam' })}
          >
            Wishlist
          </Button>
        </div>
      </div>
    </article>
  )
}

function GamesCatalog() {
  const [category, setCategory] = useState<GameCategory | 'all'>('all')
  const visibleGames = category === 'all' ? games : games.filter((game) => game.categories.includes(category))

  return (
    <section>
      <div className={cx('container', styles.catalogInner)}>
        <div className={ui.filters} role="group" aria-label="Filter games">
          {gameCategories.map((item) => {
            const active = item.id === category
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.id)}
                className={cx(ui.filter, active && ui.filterActive)}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <FeaturedGame />

        <div className={styles.grid}>
          {visibleGames.map((game) => (
            <CatalogCard key={game.slug} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ComingSoonTeaser() {
  return (
    <section className={styles.teaser}>
      <div className={cx('container', styles.teaserInner)}>
        <div className={styles.teaserHead}>
          <div className={styles.teaserTitleBlock}>
            <span className={styles.encrypted}>ENCRYPTED TRANSLATION</span>
            <h2 className={styles.teaserTitle}>Project Black Sheep</h2>
          </div>
          <span className={styles.streetDate}>STREET DATE COMING</span>
        </div>
        <div className={styles.teaserBox}>
          <img src={projectBlackSheep} alt="Neon sheep sign in a dark alley" loading="lazy" className={styles.teaserImage} />
          <span className={styles.stamp}>{'CLASSIFIED // Q4 2026'}</span>
        </div>
      </div>
    </section>
  )
}

function ScrollingMarquee() {
  return (
    <div className={styles.marquee} aria-label={marqueeText}>
      <div className={styles.marqueeTrack}>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} aria-hidden>
            {marqueeText}
          </span>
        ))}
      </div>
    </div>
  )
}

function GamesStats() {
  return (
    <section className={styles.hero}>
      <div className={cx('container', styles.stats)}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Games() {
  return (
    <>
      <Seo
        title="Games"
        description="Every Brown Sheep Creatives riot: Death by Spraypaint, Concrete Nightmares, Asphalt Rush and more. Filter by style and grab a demo."
      />
      <GamesHero />
      <SectionBanner title="Filter the system stations" scrawl="Select your weapon" />
      <GamesCatalog />
      <ComingSoonTeaser />
      <ScrollingMarquee />
      <GamesStats />
    </>
  )
}
