import lineLime from '../assets/icons/line-lime.svg'
import zapBlack from '../assets/icons/zap-black.svg'
import zapLime from '../assets/icons/zap-lime.svg'
import zapPink from '../assets/icons/zap-pink.svg'
import heroImage from '../assets/images/hero.jpg'
import manifestoImage from '../assets/images/manifesto.jpg'
import teamBuck from '../assets/images/team-buck.jpg'
import teamDisco from '../assets/images/team-disco.jpg'
import teamRoxy from '../assets/images/team-roxy.jpg'
import Button from '../components/Button'
import GameCard from '../components/GameCard'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import TeamMemberCard from '../components/TeamMemberCard'
import ZineTag from '../components/ZineTag'
import { featuredGames } from '../data/games'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Home.module.css'

const services = [
  {
    number: '01',
    title: 'Game Development',
    body: 'Custom engines, arcade physics, high-performance web experiences. Built fast, built rugged.',
    icon: zapLime,
    card: styles.serviceDark,
    accent: styles.accentLime,
  },
  {
    number: '02',
    title: 'Art Direction',
    body: 'Zine layouts, neon-noir stencils, raw grit, customized spray branding, and character design.',
    icon: zapBlack,
    card: styles.serviceSand,
    accent: styles.accentBlack,
  },
  {
    number: '03',
    title: 'Interactive Havoc',
    body: 'Immersive installations, alternative controllers, and digital-physical street hacks.',
    icon: zapPink,
    card: styles.serviceDark,
    accent: styles.accentPink,
  },
]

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

const quotes = [
  {
    quote: `"This isn't a game development workflow. It's digital trespassing. Horrible, noisy, and highly addictive."`,
    source: '- CORE RETRO REVIEWS',
    badge: '9.5 / 10',
    card: styles.quoteSand,
  },
  {
    quote: `"I showed Death by Spraypaint to our CFO. He cried. We immediately doubled down on our safety orange dye reserves."`,
    source: '- PUNK ZINE WEEKLY',
    badge: 'RIOT PICK',
    card: styles.quoteInk,
  },
]

function Hero() {
  return (
    <section className={styles.hero}>
      <img src={heroImage} alt="" className={styles.heroBg} />
      <div className={cx('container', styles.heroInner)}>
        <div className={styles.heroText}>
          <div className={ui.tagRow}>
            <ZineTag>Critical damaged game lab</ZineTag>
            <p className={styles.heroScrawl}>STREET CO-OP EST. 2024</p>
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
              <p>No rules. No suites. No sellouts.</p>
            </div>
          </div>
          <p className={styles.heroBody}>
            Brown Sheep Creatives is an indie collective carving graffiti into the stale landscape of modern gaming. We
            build gritty, high-octane interactive nightmares and neon dreams on cardboard budgets.
          </p>
          <div className={ui.buttonRow}>
            <Button to="/games" variant="pink">
              Play the demos
            </Button>
            <Button to="/manifesto" variant="outline">
              Read Plutos Protocol
            </Button>
          </div>
        </div>

        <div className={styles.poster}>
          <img src={heroImage} alt="Cyber sheep poster for Sheep Revolution 2099" className={styles.posterImage} />
          <div className={styles.posterCaption}>
            <p className={styles.posterTitle}>Sheep Revolution 2099</p>
            <div className={styles.posterMeta}>
              <p className={styles.version}>[ VERSION_ALPHA_0.4.9 ]</p>
              <p className={styles.streetDate}>Street date coming</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function GamesShowcase() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading
          tag="Current projects"
          tagTone="pink"
          title="Featured riots"
          scrawl="Press PLAY to start a revolution"
        />
        <div className={styles.gamesGrid}>
          {featuredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className={styles.manifesto}>
      <img src={manifestoImage} alt="" className={styles.manifestoBg} />
      <div className={styles.manifestoShade} />
      <div className={cx('container', styles.manifestoInner)}>
        <div className={styles.sticker}>
          <p className={styles.stickerTitle}>100% untethered</p>
          <p className={styles.stickerBody}>No corporate publisher. Powered entirely by our player pack.</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading tag="Capabilities" tagTone="orange-dark" title="We cut through the static" align="center">
          <p className={styles.capabilitiesIntro}>
            Need raw creative fuel? We don't just consult-we riot. Reach out for custom collaborations, interactive
            installations, and extreme aesthetics.
          </p>
        </SectionHeading>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <article key={service.number} className={cx(styles.service, service.card)}>
              <div className={styles.serviceTop}>
                <p className={cx(styles.serviceNumber, service.accent)}>{service.number}</p>
                <img src={service.icon} alt="" width={24} height={24} />
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceBody}>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.sectionInner)}>
        <SectionHeading
          tag="Wanted dead or alive"
          tagTone="lime"
          title="The rebel pack"
          scrawl="No neckties allowed."
          scrawlColor="pink"
        />
        <div className={styles.teamGrid}>
          {team.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={cx('container', styles.testimonialsInner)}>
        <div className={styles.testimonialsHead}>
          <ZineTag tone="pink">Wall of noise</ZineTag>
          <h2 className={ui.h2}>What the squares are saying</h2>
        </div>
        <div className={styles.quoteGrid}>
          {quotes.map((item) => (
            <figure key={item.source} className={cx(styles.quote, item.card)}>
              <blockquote className={styles.quoteText}>{item.quote}</blockquote>
              <figcaption className={styles.quoteFooter}>
                <span className={styles.quoteSource}>{item.source}</span>
                <span className={styles.quoteBadge}>{item.badge}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo description="Brown Sheep Creatives is an indie game collective carving graffiti into the stale landscape of modern gaming. Gritty, high-octane games on cardboard budgets." />
      <SectionBanner title="We built this city on source code" scrawl="No investors. Just players." />
      <Hero />
      <GamesShowcase />
      <Manifesto />
      <Services />
      <SectionBanner title="Join the stampede of unruly creatives" scrawl="Now hiring digital outlaws" />
      <Team />
      <Testimonials />
    </>
  )
}
