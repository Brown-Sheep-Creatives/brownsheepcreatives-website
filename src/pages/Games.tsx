import arrowLongBlack from '../assets/icons/arrow-long-black.svg'
import underlineLime from '../assets/icons/underline-lime.svg'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import { site } from '../config/site'
import { gameModelLabels, games, statusLabels, type Game } from '../data/games'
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

// No game names here: nothing is announced yet.
const marqueeText = '* IN DEVELOPMENT * NAMES CLASSIFIED * FOLLOW THE BUILD'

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
          Our first game is being built right now. Its name, genre and first look stay under wraps until it's ready to
          show. Follow the devlog and you'll be the first to know.
        </p>
      </div>
    </section>
  )
}

/** One game in development: the under-construction art, its codename and status. No name or details yet. */
function ProjectCard({ game }: { game: Game }) {
  return (
    <article id={game.slug} className={styles.flagship}>
      <div aria-hidden className={styles.flagshipBg}>
        <div className={styles.flagshipFill} />
        <ShaderFill shader={flagshipShader} />
      </div>
      <img src={game.image} alt={game.imageAlt} className={styles.flagshipImage} />
      <div className={styles.flagshipInfo}>
        <div className={styles.flagshipTags}>
          <span className={styles.flagshipLabel}>{statusLabels[game.status]}</span>
          <span className={styles.flagshipScrawl}>{gameModelLabels[game.model]}</span>
        </div>
        <h2 className={ui.h2}>{game.title}</h2>
        <p className={styles.flagshipBody}>
          The name, the genre and the first screenshots are classified for now. We'll reveal them when the game is
          ready to be seen, and devlog readers hear it first.
        </p>
        <div className={ui.buttonRow}>
          <Button to="/news" icon={{ src: arrowLongBlack, width: 56, height: 28 }}>
            Follow the build
          </Button>
          <Button href={site.discordUrl} variant="outline">
            Join our Discord
          </Button>
        </div>
      </div>
    </article>
  )
}

function GamesCatalog() {
  return (
    <section>
      <div className={cx('container', styles.catalogInner)}>
        {games.map((game) => (
          <ProjectCard key={game.slug} game={game} />
        ))}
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
        description="Brown Sheep Creatives' first game is in development. Name and details are classified for now: follow the devlog to hear first."
      />
      <GamesHero />
      <SectionBanner title="In the workshop" scrawl="Names classified" />
      <GamesCatalog />
      <ScrollingMarquee />
      <GamesStats />
    </>
  )
}
