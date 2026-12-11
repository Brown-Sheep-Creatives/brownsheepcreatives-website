import lineLime from '../assets/icons/line-lime.svg'
import heroImage from '../assets/images/hero.webp'
import manifestoImage from '../assets/images/manifesto.webp'
import teamBuck from '../assets/images/team-buck.webp'
import teamDisco from '../assets/images/team-disco.webp'
import teamRoxy from '../assets/images/team-roxy.webp'
import Button from '../components/Button'
import GameCard from '../components/GameCard'
import NewsCard from '../components/NewsCard'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import TeamMemberCard from '../components/TeamMemberCard'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { featuredGames } from '../data/games'
import { sortedNews } from '../data/news'
import { pillars } from '../data/pillars'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Home.module.css'

// DUMMY DATA — replace with the real team before launch.
const team = [
  {
    name: 'SHEEP_01 // BUCK',
    role: 'INSTIGATOR & TECH',
    bio: 'Writes engines in pure machine sweat. Hates garbage collection, loves neon noise.',
    image: teamBuck,
  },
  {
    name: 'SHEEP_02 // ROXY',
    role: 'CHAOS & ART',
    bio: 'Vandalizes clean canvases with explosive spray graphics. Runs our wheat-paste operations.',
    image: teamRoxy,
  },
  {
    name: 'SHEEP_03 // DISCO',
    role: 'SOUND SYSTEM',
    bio: 'Synthesizes industrial trash into heavy arcade audio. Decibels over limits, always.',
    image: teamDisco,
  },
]

function Hero() {
  return (
    <section className={styles.hero}>
      <img src={heroImage} alt="" className={styles.heroBg} />
      <div className={cx('container', styles.heroInner)}>
        <div className={styles.heroText}>
          <div className={ui.tagRow}>
            <ZineTag>Independent game studio</ZineTag>
            <p className={styles.heroScrawl}>EST. 2024</p>
          </div>
          <div className={styles.titleBlock}>
            <h1 className={ui.h1}>
              We make
              <br />
              rebellious
              <br />
              games
            </h1>
            <div className={styles.slogan}>
              <img src={lineLime} alt="" width={100} height={3} />
              <p>Offline classics. Living worlds. Our own tech.</p>
            </div>
          </div>
          <p className={styles.heroBody}>
            Brown Sheep Creatives is an independent studio building gritty, high-octane games: complete premium games you
            own forever, live-service worlds that keep growing, and the platform and tools that power them.
          </p>
          <div className={ui.buttonRow}>
            <Button to="/games" variant="pink">
              Explore our games
            </Button>
            <Button to="/what-we-do" variant="outline">
              What we do
            </Button>
          </div>
        </div>

        <div className={styles.poster}>
          <img src={heroImage} alt="Cyber sheep poster for Sheep Revolution 2099" className={styles.posterImage} />
          <div className={styles.posterCaption}>
            <p className={styles.posterTitle}>Sheep Revolution 2099</p>
            <div className={styles.posterMeta}>
              <p className={styles.version}>[ IN DEVELOPMENT ]</p>
              <p className={styles.streetDate}>Follow the build</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading tag="What we do" tagTone="orange-dark" title="One studio. Three ways to play." align="center">
          <p className={styles.intro}>
            Some games should be finished and yours forever. Some should never stop growing. We make both, and build
            the tech behind them ourselves.
          </p>
        </SectionHeading>
        <div className={styles.pillarGrid}>
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              className={cx(styles.pillar, pillar.tone === 'sand' ? styles.pillarSand : styles.pillarDark)}
            >
              <div className={styles.pillarTop}>
                <p className={cx(styles.pillarNumber, styles[pillar.accent])}>{pillar.number}</p>
                <img src={pillar.icon} alt="" width={24} height={24} />
              </div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarBody}>{pillar.summary}</p>
              <ul className={styles.pillarPoints}>
                {pillar.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className={styles.centerRow}>
          <Button to="/what-we-do" variant="outline">
            More about what we do
          </Button>
        </div>
      </div>
    </section>
  )
}

function GamesShowcase() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading tag="Our games" tagTone="pink" title="What we're building" scrawl="Press PLAY" />
        <div className={styles.gamesGrid}>
          {featuredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
        <div className={styles.centerRow}>
          <Button to="/games" variant="outline">
            See all games
          </Button>
        </div>
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className={styles.manifesto}>
      <img src={manifestoImage} alt="" loading="lazy" className={styles.manifestoBg} />
      <div className={styles.manifestoShade} />
      <div className={cx('container', styles.manifestoInner)}>
        <div className={styles.sticker}>
          <p className={styles.stickerTitle}>100% independent</p>
          <p className={styles.stickerBody}>Self-funded, self-published, and building in the open with our players.</p>
          <Button to="/manifesto" variant="black">
            Read our manifesto
          </Button>
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading tag="Who we are" tagTone="lime" title="The pack" scrawl="No neckties allowed." scrawlColor="pink" />
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className={styles.journey}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading tag="Building in public" tagTone="pink" title="Follow the journey" scrawl="Fresh from the lab" />
        <div className={styles.gamesGrid}>
          {sortedNews.slice(0, 3).map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>
        <div className={styles.centerRow}>
          <Button href={site.discordUrl} variant="pink">
            Join our Discord
          </Button>
          <Button to="/news" variant="outline">
            Read the devlog
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    // FONT EXPERIMENT: the wrapper switches every font on the home page to Pixelify Sans.
    // To undo, remove the wrapper class (and Pixelify Sans from the Google Fonts link in index.html).
    <div className={styles.pixelFont}>
      <Seo description="Brown Sheep Creatives is an independent game studio making premium offline games, live-service worlds, and the platform and tools that power them." />
      <Hero />
      <WhatWeDo />
      <GamesShowcase />
      <Manifesto />
      <Team />
      <Journey />
    </div>
  )
}
