import bunker1 from '../assets/images/bunker-1.jpg'
import bunker2 from '../assets/images/bunker-2.jpg'
import bunker3 from '../assets/images/bunker-3.jpg'
import packBuck from '../assets/images/pack-buck.jpg'
import packDisco from '../assets/images/pack-disco.jpg'
import packMarquee from '../assets/images/pack-marquee.jpg'
import packRoxy from '../assets/images/pack-roxy.jpg'
import packSabotage from '../assets/images/pack-sabotage.jpg'
import packSpike from '../assets/images/pack-spike.jpg'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import TeamMemberCard, { type TeamMember } from '../components/TeamMemberCard'
import ZineTag from '../components/ZineTag'
import { Link } from 'react-router'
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

const community = [
  { value: '45K+', label: 'TUNNEL DISCORD REBELS' },
  { value: '92%', label: 'CRITICAL SYNERGY INDEX' },
  { value: '100%', label: 'UNPUBLISHER DEPENDENCY' },
]

const roles = [
  {
    title: 'Machine Sweat Coder',
    body: 'Write low-level C++ engines with retro arcade physics. Strictly optimize CPU cycles, trash compiler limits.',
  },
  {
    title: 'Neon Stencil Designer',
    body: 'Build gorgeous zine layouts and graffiti graphics. Vandalize sterile corporate game screens with stencils.',
  },
  {
    title: 'Synth Trash Sounder',
    body: 'Convert industrial metal noise and digital glitch errors into roaring synth soundtracks.',
  },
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
          We're the makers of Death by Spraypaint, Concrete Nightmares, and Asphalt Rush-built by a small, loud team
          that treats every game like a street-level intervention.
        </p>
        <div className={ui.buttonRow}>
          <Button to="/games" variant="pink">
            Play the demos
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
            <img key={photo.src} src={photo.src} alt={photo.alt} className={styles.photo} />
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

function Careers() {
  return (
    <section id="careers" className={styles.careers}>
      <div className={cx('container', styles.steelInner)}>
        <div className={styles.heading}>
          <ZineTag>Now hiring outlaws</ZineTag>
          <h2 className={ui.h2}>Enlist in our revolution</h2>
        </div>
        <div className={styles.threeUp}>
          {roles.map((role) => (
            <article key={role.title} className={styles.role}>
              <h3 className={styles.roleTitle}>{role.title}</h3>
              <p className={styles.roleBody}>{role.body}</p>
              <Link to="/contact?topic=careers" className={styles.roleCta}>
                Hijack the role
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ThePack() {
  return (
    <>
      <Seo
        title="The Pack"
        description="Meet the rebels behind Brown Sheep Creatives, look inside the bunker, and join the revolution — we're hiring."
      />
      <PackHero />
      <SectionBanner title="Staggered chaos command center" scrawl="Click to hijack" />
      <TeamGrid />
      <CultureCollage />
      <Community />
      <Careers />
    </>
  )
}
