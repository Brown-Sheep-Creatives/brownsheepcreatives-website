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

const services = [
  {
    number: '01',
    title: 'Game Development',
    body: 'Custom engines, arcade physics, high-performance web experiences. Built fast, built rugged.',
    icon: zapLime,
    card: 'bg-steel text-white',
    numberColor: 'text-lime',
    bodyColor: 'text-muted',
  },
  {
    number: '02',
    title: 'Art Direction',
    body: 'Zine layouts, neon-noir stencils, raw grit, customized spray branding, and character design.',
    icon: zapBlack,
    card: 'bg-sand text-black',
    numberColor: 'text-black',
    bodyColor: 'text-black',
  },
  {
    number: '03',
    title: 'Interactive Havoc',
    body: 'Immersive installations, alternative controllers, and digital-physical street hacks.',
    icon: zapPink,
    card: 'bg-steel text-white',
    numberColor: 'text-pink',
    bodyColor: 'text-muted',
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
    card: 'bg-sand text-black',
    sourceColor: 'text-black',
  },
  {
    quote: `"I showed Death by Spraypaint to our CFO. He cried. We immediately doubled down on our safety orange dye reserves."`,
    source: '- PUNK ZINE WEEKLY',
    badge: 'RIOT PICK',
    card: 'bg-ink text-white',
    sourceColor: 'text-muted',
  },
]

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img src={heroImage} alt="" className="absolute inset-0 size-full object-cover opacity-12" />
      <div className="container-page relative flex min-h-[760px] flex-col items-center gap-12 py-16 lg:flex-row">
        <div className="flex w-full flex-col items-start gap-6 lg:w-[560px] lg:shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <ZineTag>Critical damaged game lab</ZineTag>
            <p className="p-1 font-scrawl text-2xl text-pink">STREET CO-OP EST. 2024</p>
          </div>
          <div className="flex w-full flex-col gap-4">
            <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">
              We make
              <br />
              rebellious
              <br />
              games
            </h1>
            <div className="flex items-center gap-4">
              <img src={lineLime} alt="" width={100} height={3} className="w-[100px] shrink-0" />
              <p className="text-lg font-bold uppercase text-lime">No rules. No suites. No sellouts.</p>
            </div>
          </div>
          <p className="leading-normal text-muted">
            Brown Sheep Creatives is an indie collective carving graffiti into the stale landscape of modern gaming. We
            build gritty, high-octane interactive nightmares and neon dreams on cardboard budgets.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button to="/games" variant="pink">
              Play the demos
            </Button>
            <Button to="/manifesto" variant="outline">
              Read Plutos Protocol
            </Button>
          </div>
        </div>

        <div className="relative aspect-square w-full max-w-[520px] overflow-hidden border-2 border-black bg-steel">
          <img
            src={heroImage}
            alt="Cyber sheep poster for Sheep Revolution 2099"
            className="size-full border-2 border-black object-cover"
          />
          <div className="absolute inset-x-[18px] bottom-[18px] flex flex-col gap-2 border-2 border-black bg-ink p-4 font-bold">
            <p className="text-xl uppercase sm:text-2xl">Sheep Revolution 2099</p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm">[ VERSION_ALPHA_0.4.9 ]</p>
              <p className="uppercase text-orange">Street date coming</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function GamesShowcase() {
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col gap-10 pb-20 pt-16">
        <SectionHeading
          tag="Current projects"
          tagTone="pink"
          title="Featured riots"
          scrawl="Press PLAY to start a revolution"
        />
        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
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
    <section className="relative border-y border-black">
      <img src={manifestoImage} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-black/35" />
      <div className="container-page relative flex min-h-[560px] items-end py-20">
        <div className="flex flex-col gap-3 border-2 border-black bg-lime p-6 font-bold text-black shadow-hard-sm">
          <p className="text-2xl uppercase">100% untethered</p>
          <p className="text-sm">No corporate publisher. Powered entirely by our player pack.</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col gap-10 pb-20 pt-16">
        <SectionHeading tag="Capabilities" tagTone="orange-dark" title="We cut through the static" align="center">
          <p className="text-lg text-muted">
            Need raw creative fuel? We don't just consult-we riot. Reach out for custom collaborations, interactive
            installations, and extreme aesthetics.
          </p>
        </SectionHeading>
        <div className="grid items-start gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className={`flex flex-col gap-6 border-2 border-black p-8 shadow-hard ${service.card}`}
            >
              <div className="flex items-center justify-between">
                <p className={`text-[40px] font-bold ${service.numberColor}`}>{service.number}</p>
                <img src={service.icon} alt="" width={24} height={24} className="size-6" />
              </div>
              <h3 className="text-[28px] font-bold uppercase">{service.title}</h3>
              <p className={`leading-normal ${service.bodyColor}`}>{service.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col gap-10 pb-20 pt-16">
        <SectionHeading
          tag="Wanted dead or alive"
          tagTone="lime"
          title="The rebel pack"
          scrawl="No neckties allowed."
          scrawlClassName="text-pink"
        />
        <div className="grid gap-6 md:grid-cols-3">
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
    <section className="border-y border-black bg-steel">
      <div className="container-page flex flex-col gap-10 py-16">
        <div className="flex flex-col items-center gap-4 text-center">
          <ZineTag tone="pink">Wall of noise</ZineTag>
          <h2 className="text-4xl font-extrabold uppercase md:text-5xl">What the squares are saying</h2>
        </div>
        <div className="grid items-start gap-6 md:grid-cols-2">
          {quotes.map((item) => (
            <figure key={item.source} className={`flex flex-col gap-6 border-2 border-black p-10 shadow-hard ${item.card}`}>
              <blockquote className="text-2xl leading-[1.3]">{item.quote}</blockquote>
              <figcaption className="flex items-center justify-between gap-4">
                <span className={`text-sm font-bold uppercase ${item.sourceColor}`}>{item.source}</span>
                <span className="border-2 border-black bg-lime px-3 py-1.5 font-bold whitespace-nowrap text-black">
                  {item.badge}
                </span>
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
