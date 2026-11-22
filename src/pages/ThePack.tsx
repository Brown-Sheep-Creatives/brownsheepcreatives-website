import bunker1 from '../assets/images/bunker-1.webp'
import bunker2 from '../assets/images/bunker-2.webp'
import bunker3 from '../assets/images/bunker-3.webp'
import packBuck from '../assets/images/pack-buck.webp'
import packDisco from '../assets/images/pack-disco.webp'
import packMarquee from '../assets/images/pack-marquee.webp'
import packRoxy from '../assets/images/pack-roxy.webp'
import packSabotage from '../assets/images/pack-sabotage.webp'
import packSpike from '../assets/images/pack-spike.webp'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import TeamMemberCard, { type TeamMember } from '../components/TeamMemberCard'
import ZineTag from '../components/ZineTag'
import Seo from '../components/Seo'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './ThePack.module.css'

const pack: TeamMember[] = [
  {
    name: 'SHEEP_01 // BUCK',
    role: 'INSTIGATOR & TECH',
    bio: 'Chief Chaos Officer. Sweats engine machine code, and runs wheat-paste operations daily.',
    image: packBuck,
  },
  {
    name: 'SHEEP_02 // ROXY',
    role: 'CHAOS & ART',
    bio: 'Vandalism Lead. Sweats engine machine code, and runs wheat-paste operations daily.',
    image: packRoxy,
  },
  {
    name: 'SHEEP_03 // DISCO',
    role: 'SOUND SYSTEM',
    bio: 'Noise Architect. Sweats engine machine code, and runs wheat-paste operations daily.',
    image: packDisco,
  },
  {
    name: 'SHEEP_04 // SPIKE',
    role: 'COMMUNITY ENGAGEMENT',
    bio: 'Pack Organizer. Runs server hacks, organizes the pack, and builds alternate controller systems.',
    image: packSpike,
  },
  {
    name: 'SHEEP_05 // SABOTAGE',
    role: 'GAMEPLAY PHYSICS',
    bio: 'Havoc Engineer. Runs server hacks, organizes the pack, and builds alternate controller systems.',
    image: packSabotage,
  },
  {
    name: 'SHEEP_06 // MARQUEE',
    role: 'VISUAL DESIGNS',
    bio: 'Sticker Bomber. Runs server hacks, organizes the pack, and builds alternate controller systems.',
    image: packMarquee,
  },
]

const bunkerPhotos = [
  { src: bunker1, alt: 'Black-and-white hacker den full of arcade cabinets and protest posters' },
  { src: bunker2, alt: 'Neon-lit arcade with rows of retro cabinets' },
  { src: bunker3, alt: 'Neon green rebel sheep graffiti on a concrete pillar' },
]

// What we stand for. No invented numbers: swap in real stats (Discord members, wishlists) once they exist.
const community = [
  { value: '03', label: 'WAYS WE MAKE GAMES: PREMIUM, LIVE, PLATFORM' },
  { value: 'DAY 1', label: 'BUILDING IN PUBLIC FROM THE START' },
  { value: 'YOU', label: 'SHAPE WHAT WE BUILD NEXT' },
]

function PackHero() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.heroInner)}>
        <div className={ui.tagRow}>
          <ZineTag>Rebels dead or alive</ZineTag>
          <p className={styles.heroScrawl}>WANTED AT ALL HOURS</p>
        </div>
        <h1 className={ui.h1}>
          Meet the
          <br />
          rebel pack
        </h1>
        <p className={styles.heroBody}>
          We're a small, loud, independent team making premium games, live-service worlds, and the tech behind them,
          treating every game like a street-level intervention.
        </p>
        <div className={ui.buttonRow}>
          <Button to="/games" variant="pink">
            Explore our games
          </Button>
          <Button to="/manifesto" variant="outline">
            Read the manifesto
          </Button>
        </div>
      </div>
    </section>
  )
}

function TeamGrid() {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.teamInner)}>
        <SectionHeading
          tag="Wanted dead or alive"
          tagTone="lime"
          title="The rebel pack"
          scrawl="No neckties allowed."
          scrawlColor="pink"
        />
        <div className={styles.teamGrid}>
          {pack.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CultureCollage() {
  return (
    <section className={styles.collage}>
      <div className={cx('container', styles.steelInner)}>
        <div className={styles.heading}>
          <ZineTag tone="lime">Inside the bunker</ZineTag>
          <h2 className={ui.h2}>We live to shatter rules</h2>
        </div>
        <div className={styles.threeUp}>
          {bunkerPhotos.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" className={styles.photo} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section className={styles.community}>
      <div className={cx('container', styles.stats)}>
        {community.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ThePack() {
  return (
    <>
      <Seo
        title="The Pack"
        description="Meet the rebels behind Brown Sheep Creatives and look inside the bunker."
      />
      <PackHero />
      <SectionBanner title="Staggered chaos command center" scrawl="Click to hijack" />
      <TeamGrid />
      <CultureCollage />
      <Community />
    </>
  )
}
