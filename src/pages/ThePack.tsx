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
    <section className="bg-ink">
      <div className="container-page flex flex-col items-start gap-8 py-20">
        <div className="flex flex-wrap items-center gap-3">
          <ZineTag>Rebels dead or alive</ZineTag>
          <p className="font-scrawl text-2xl text-lime">WANTED AT ALL HOURS</p>
        </div>
        <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">
          Meet the
          <br />
          rebel pack
        </h1>
        <p className="max-w-[760px] leading-normal text-muted">
          We're the makers of Death by Spraypaint, Concrete Nightmares, and Asphalt Rush-built by a small, loud team
          that treats every game like a street-level intervention.
        </p>
        <div className="flex flex-wrap gap-4">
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
    <section className="bg-ink">
      <div className="container-page flex flex-col gap-10 py-16">
        <SectionHeading
          tag="Wanted dead or alive"
          tagTone="lime"
          title="The rebel pack"
          scrawl="No neckties allowed."
          scrawlClassName="text-pink"
        />
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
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
    <section className="border-y-2 border-black bg-steel">
      <div className="container-page flex flex-col items-start gap-10 py-20">
        <div className="flex flex-col items-start gap-4">
          <ZineTag tone="lime">Inside the bunker</ZineTag>
          <h2 className="text-4xl font-extrabold uppercase md:text-5xl">We live to shatter rules</h2>
        </div>
        <div className="grid w-full gap-6 md:grid-cols-3">
          {bunkerPhotos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="h-[360px] w-full border-2 border-black object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section className="border-b-2 border-black bg-ink">
      <div className="container-page grid gap-6 py-16 md:grid-cols-3">
        {community.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-4 border-2 border-black bg-steel p-10">
            <p className="text-6xl font-extrabold text-pink">{stat.value}</p>
            <p className="text-sm font-bold">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Careers() {
  return (
    <section id="careers" className="scroll-mt-24 bg-steel">
      <div className="container-page flex flex-col items-start gap-10 py-20">
        <div className="flex flex-col items-start gap-4">
          <ZineTag>Now hiring outlaws</ZineTag>
          <h2 className="text-4xl font-extrabold uppercase md:text-5xl">Enlist in our revolution</h2>
        </div>
        <div className="grid w-full gap-6 md:grid-cols-3">
          {roles.map((role) => (
            <article key={role.title} className="flex flex-col gap-5 border-2 border-black bg-ink p-8">
              <h3 className="text-[22px] font-bold uppercase">{role.title}</h3>
              <p className="text-sm leading-normal text-muted">{role.body}</p>
              <Link
                to="/contact?topic=careers"
                className="mt-auto border-2 border-black bg-lime py-2.5 text-center text-sm font-bold text-black uppercase transition hover:-translate-y-0.5 hover:shadow-hard-sm"
              >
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
