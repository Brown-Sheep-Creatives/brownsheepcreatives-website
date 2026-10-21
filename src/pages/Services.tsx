import heroImage from '../assets/images/hero.jpg'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'

const serviceTags = ['Bespoke Engine', 'Arcade Feel', 'Zero Corporate Bloat']

const services = [
  {
    title: 'Game development',
    body: 'We construct lightweight custom engines, responsive arcade systems, and interactive WebGL experiences. Built fast, built rugged, optimized for pure hardware response.',
  },
  {
    title: 'Creative art direction',
    body: 'Zine layouts, neon-noir stencils, raw grit, customized spray branding, and character design. We destroy flat templates to give your brand street-level energy.',
  },
  {
    title: 'Interactive havoc',
    body: 'Immersive physical installations, alternative hardware controllers, projection mapping, and digital street hacks that blur physical and digital worlds.',
  },
  {
    title: 'Street marketing hacks',
    body: 'We skip stale digital marketing funnels. We create organic hype with wheat-paste stickers, secret underground demos, and digital-physical installations.',
  },
]

const protocolSteps = [
  {
    step: '01 // SNEAK IN',
    title: 'Discover',
    body: 'We hijack your requirements, strip out corporate bloat, and find the raw interactive core.',
  },
  {
    step: '02 // STENCIL',
    title: 'Design',
    body: 'We paint extreme visual layouts, mock alternative controllers, and craft noise soundtracks.',
  },
  {
    step: '03 // SWEAT',
    title: 'Develop',
    body: 'Our hackers sweat pure machine code to build lightweight, zero-latency custom systems.',
  },
  {
    step: '04 // HIJACK',
    title: 'Deploy',
    body: 'We spray-deliver the final build, deploy to server nodes, and trigger community stampedes.',
  },
]

const plans = [
  {
    name: 'Street Vandal',
    price: '$5k',
    body: 'Simple WebGL stencils, mini arcade components, custom stencils.',
    note: '* No support, full speed',
  },
  {
    name: 'Rebel Pack',
    price: '$15k',
    body: 'Full custom game build, synth soundtrack, community launch hack.',
    note: '* MOST CHAOTIC CHOICE',
    highlighted: true,
  },
  {
    name: 'Mega System Hijack',
    price: 'Custom',
    body: 'Physical installations, custom retro cabinets, hardware sabotage.',
    note: '* Complete system override',
  },
]

function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <img src={heroImage} alt="" className="absolute inset-0 size-full object-cover opacity-12" />
      <div className="container-page relative flex min-h-[322px] flex-col items-start justify-center gap-6 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <ZineTag shadow={false}>Raw interactive power</ZineTag>
          <p className="font-scrawl text-2xl text-pink">WE CUT THROUGH THE STATIC</p>
        </div>
        <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">What we do</h1>
        <p className="max-w-[640px] leading-normal text-muted">
          We don't just consult-we start creative riots. Tap into our street-level design bunker for custom engine
          builds, extreme stencil layouts, and physical street hacks.
        </p>
      </div>
    </section>
  )
}

function ServiceBlocks() {
  return (
    <section className="bg-ink">
      <ol className="container-page flex flex-col gap-6 py-16">
        {services.map((service, index) => (
          <li
            key={service.title}
            className="flex flex-col gap-4 border-2 border-black bg-steel p-8 sm:flex-row sm:gap-6"
          >
            <span className="w-[140px] shrink-0 text-7xl leading-none font-extrabold text-lime sm:text-[96px]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold uppercase sm:text-[32px]">{service.title}</h2>
              <p className="text-lg leading-[1.6] text-muted">{service.body}</p>
              <ul className="flex flex-wrap gap-4">
                {serviceTags.map((tag) => (
                  <li key={tag} className="border border-black bg-ink px-3 py-1 text-xs font-bold text-pink uppercase">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function RiotProtocol() {
  return (
    <section className="border-t border-steel bg-ink">
      <div className="container-page flex flex-col gap-10 py-16">
        <h2 className="text-center text-4xl font-extrabold uppercase md:text-5xl">Our riot protocol</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {protocolSteps.map((item) => (
            <li key={item.step} className="flex flex-col gap-3 border-2 border-black bg-steel p-6">
              <span className="font-scrawl text-lg text-lime">{item.step}</span>
              <h3 className="text-[22px] font-bold uppercase">{item.title}</h3>
              <p className="text-sm leading-[1.4] text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section className="border-t border-steel bg-ink">
      <div className="container-page flex flex-col gap-10 py-16">
        <h2 className="text-center text-4xl font-extrabold uppercase md:text-5xl">Budget protocols</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col gap-6 border-2 border-black p-8 ${plan.highlighted ? 'bg-sand text-black' : 'bg-steel text-white'}`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[22px] font-bold uppercase">{plan.name}</h3>
                {plan.highlighted && (
                  <span className="bg-pink px-1.5 py-0.5 text-xs font-bold text-white uppercase">Riot choice</span>
                )}
              </div>
              <p className="text-[56px] leading-none font-extrabold text-orange">{plan.price}</p>
              <p className="text-sm leading-normal">{plan.body}</p>
              <hr className="border-t-2 border-black" />
              <p className="font-scrawl text-lg">{plan.note}</p>
              <Button href={site.contactHref} className="w-full justify-center">
                Enlist project
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <SectionBanner title="Choose your rebel capabilities" scrawl="Extreme bespoke design" />
      <ServicesHero />
      <ServiceBlocks />
      <RiotProtocol />
      <Pricing />
    </>
  )
}
