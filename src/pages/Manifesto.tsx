import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'

const principles = [
  {
    title: 'Corporate suits are death',
    body: "We reject the spreadsheets. We build what's raw and true, driven entirely by code sweat and interactive instinct. If a suit can approve it, it's not a Brown Sheep game.",
  },
  {
    title: 'Digital vandalism',
    body: 'Every pixel, every mesh, every arcade collision must feel like stenciling fresh graffiti on a stark highway wall. Make it loud, make it bleed, and leave a permanent mark.',
  },
  {
    title: 'No microtransaction farming',
    body: 'No loot boxes, no continuous extraction grids. When you buy our games, you get the full interactable nightmare. The complete neon dream.',
  },
  {
    title: 'Player-powered riots',
    body: "We don't bow to publisher milestones. We operate entirely in co-op with our rebel pack on Steam and Discord. The players are our only investors.",
  },
  {
    title: 'Stay dirty, stay rugged',
    body: 'We write clean, performance-optimized machine code but preserve the aesthetic grit of cardboard budgets and photocopy zines.',
  },
  {
    title: 'Play or die',
    body: "If your pulse doesn't spike within 3 seconds of pushing start, we failed. High-octane arcade frequencies or nothing at all.",
  },
]

const against = [
  'Engagement Curve Optimization',
  'Microtransaction Sub-menus',
  'Boardroom Approval Loops',
  'Sanitized Corporate Aesthetics',
]

const defending = ['Raw Indie Engine Sweat', 'Alternative Neon Controllers', 'Zine Photocopy Layouts', 'Extreme Audio Decibels']

function ManifestoHero() {
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col items-start gap-10 py-24">
        <div className="flex flex-wrap items-center gap-3">
          <ZineTag shadow={false}>Unconditional rebellion</ZineTag>
          <p className="font-scrawl text-2xl text-pink">NO INVESTORS. NO BOARDROOMS.</p>
        </div>
        <h1 className="flex flex-col gap-3 text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">
          <span>We don't</span>
          <span className="text-lime">Follow rules.</span>
          <span>We break them.</span>
        </h1>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="bg-ink">
      <ol className="container-page flex flex-col gap-12 py-20">
        {principles.map((principle, index) => (
          <li
            key={principle.title}
            className="flex flex-col gap-4 border-b border-steel pb-8 sm:flex-row sm:items-center sm:gap-12"
          >
            <span className="w-[120px] shrink-0 text-6xl font-extrabold text-lime sm:text-[72px]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold uppercase sm:text-[32px]">{principle.title}</h2>
              <p className="text-lg leading-[1.6] text-muted">{principle.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function PullQuote() {
  return (
    <section className="border-y border-black bg-steel">
      <blockquote className="container-page py-20 text-3xl leading-[1.1] font-extrabold uppercase md:text-5xl">
        "We would rather ship an interactive nightmare that tears the graphics card in two than cooperate with a cozy
        puzzle that calms your heartbeat."
      </blockquote>
    </section>
  )
}

function RebelStance() {
  return (
    <section className="bg-ink">
      <div className="container-page grid gap-12 py-20 md:grid-cols-2 md:gap-20">
        <div className="flex flex-col items-start gap-6">
          <ZineTag tone="pink-dark" shadow={false}>
            What we vandalize &amp; destroy
          </ZineTag>
          <ul className="flex flex-col gap-6">
            {against.map((item) => (
              <li key={item} className="text-xl font-bold text-muted uppercase line-through sm:text-2xl">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start gap-6">
          <ZineTag tone="lime" shadow={false}>
            What we build &amp; defend
          </ZineTag>
          <ul className="flex flex-col gap-6">
            {defending.map((item) => (
              <li key={item} className="text-xl font-bold uppercase sm:text-2xl">
                * {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function Manifesto() {
  return (
    <>
      <Seo
        title="Manifesto"
        description="We don't follow rules. We break them. The punk principles of play behind every Brown Sheep Creatives game."
      />
      <ManifestoHero />
      <SectionBanner title="The punk principles of play" scrawl="Handmade digital chaos" />
      <Principles />
      <PullQuote />
      <RebelStance />
    </>
  )
}
