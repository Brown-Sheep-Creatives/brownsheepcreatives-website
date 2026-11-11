import { useState } from 'react'
import arrowLongBlack from '../assets/icons/arrow-long-black.svg'
import underlineLime from '../assets/icons/underline-lime.svg'
import projectBlackSheep from '../assets/images/project-black-sheep.jpg'
import sheepRevolution from '../assets/images/game-sheep-revolution.jpg'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import { site } from '../config/site'
import { games, gameCategories, statusLabels, type Game, type GameCategory } from '../data/games'
import { track } from '../services/analytics'
import { Link } from 'react-router'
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

const stats = [
  { value: '09', label: 'GAMES SNEAKED OUT' },
  { value: '4.2M+', label: 'ACTIVE VANDALS IN CO-OP' },
  { value: '37', label: 'STREET AWARDS HIJACKED' },
]

const marqueeText = '* DEATH BY SPRAYPAINT * CONCRETE NIGHTMARES * ASPHALT RUSH'

function GamesHero() {
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col items-start gap-8 pb-20 pt-20 lg:pt-[120px]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="-rotate-2 border-3 border-black bg-orange px-4 py-1.5 font-riot text-base uppercase shadow-hard-sm">
            System bypass activated
          </span>
          <span className="rotate-3 font-scrawl text-[28px] text-lime">LOAD_PORTFOLIO_V2.0</span>
        </div>
        <div className="flex flex-col items-start gap-3">
          <h1 className="font-riot text-6xl leading-[0.9] uppercase sm:text-[96px]">
            Our
            <br />
            rebel games
          </h1>
          <img src={underlineLime} alt="" width={420} height={8} className="h-2 w-full max-w-[420px]" />
        </div>
        <p className="max-w-[700px] text-xl leading-normal text-muted">
          We don't do mass-market sanitization. These are highly kinetic interactive nightmares, retro glitch
          distortions, and neon spraypaint playgrounds. Grab a demo key and start the hijack.
        </p>
      </div>
    </section>
  )
}

function FeaturedGame() {
  return (
    <article className="relative flex w-full flex-col border-4 border-black shadow-[12px_12px_0_#000] lg:flex-row">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-steel" />
        <ShaderFill className="absolute inset-0" shader={flagshipShader} />
      </div>
      <img
        src={sheepRevolution}
        alt="Sheep Revolution 2099 key art"
        className="relative h-[300px] w-full border-b-4 border-black object-cover lg:h-auto lg:min-h-[460px] lg:w-[720px] lg:shrink-0 lg:border-r-4 lg:border-b-0"
      />
      <div className="relative flex flex-1 flex-col items-start gap-6 p-8 lg:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-orange px-3 py-1 text-sm font-bold uppercase">Flagship riot</span>
          <span className="font-scrawl text-2xl text-lime">9.9 Decibels Over Limits</span>
        </div>
        <h2 className="text-4xl font-extrabold uppercase md:text-5xl">Sheep Revolution 2099</h2>
        <p className="leading-normal text-muted">
          The ultimate co-op corporate hijacking emulator. Sneak in, spray the server racks, hijack the broadcast
          tower, and escape on neon-lit skateboards before the executive cleanup squad arrives.
        </p>
        <div className="flex flex-wrap gap-4">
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
    <article id={game.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded border-4 border-black bg-steel">
      <Link to={`/games/${game.slug}`} className="overflow-hidden border-b-4 border-black">
        <img
          src={game.catalogImage}
          alt={`${game.title} key art`}
          className="h-[280px] w-full object-cover transition duration-300 hover:scale-105"
        />
      </Link>
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="font-bold uppercase text-pink">{game.genre}</p>
          <span className="shrink-0 border-2 border-black bg-ink px-2 py-1 text-xs font-bold uppercase text-lime">
            {statusLabels[game.status]}
          </span>
        </div>
        <h3 className="text-[28px] font-bold uppercase">
          <Link to={`/games/${game.slug}`} className="hover:text-lime">
            {game.title}
          </Link>
        </h3>
        <p className="leading-normal text-muted">{game.description}</p>
        <div className="flex flex-wrap gap-3">
          <Button to={`/games/${game.slug}`}>{game.status === 'coming-soon' ? 'View riot' : 'Buy now'}</Button>
          <Button href={site.steamUrl} variant="outline" onClick={() => track('Wishlist', { game: game.slug, store: 'Steam' })}>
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
      <div className="container-page flex flex-col gap-12 pb-[120px] pt-16">
        <div className="flex flex-wrap gap-4" role="group" aria-label="Filter games">
          {gameCategories.map((item) => {
            const active = item.id === category
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.id)}
                className={`cursor-pointer border-3 border-black px-6 py-3 font-bold uppercase transition-colors ${
                  active ? 'bg-lime text-black' : 'bg-steel text-white hover:bg-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <FeaturedGame />

        <div className="grid items-start gap-10 md:grid-cols-2">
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
    <section className="border-y-4 border-black bg-steel">
      <div className="container-page flex flex-col gap-10 py-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-4">
            <span className="-rotate-2 bg-pink px-4 py-1.5 font-riot text-base">ENCRYPTED TRANSLATION</span>
            <h2 className="font-riot text-4xl uppercase md:text-[56px]">Project Black Sheep</h2>
          </div>
          <span className="self-start rotate-8 border-4 border-black bg-lime p-3 font-riot text-2xl text-black md:self-auto md:text-[32px]">
            STREET DATE COMING
          </span>
        </div>
        <div className="relative flex h-[400px] items-center justify-center overflow-hidden rounded-xl">
          <img
            src={projectBlackSheep}
            alt="Neon sheep sign in a dark alley"
            className="absolute inset-0 size-full object-cover"
          />
          <span className="relative translate-x-2 translate-y-6 -rotate-8 border-6 border-black bg-orange px-6 py-4 font-riot text-3xl uppercase shadow-[10px_10px_0_#000] sm:px-12 sm:py-6 sm:text-5xl">
            {'CLASSIFIED // Q4 2026'}
          </span>
        </div>
      </div>
    </section>
  )
}

function ScrollingMarquee() {
  return (
    <div className="overflow-hidden border-b-4 border-black bg-ink py-6" aria-label={marqueeText}>
      <div className="flex w-max animate-marquee gap-12 text-[32px] font-bold whitespace-nowrap text-lime uppercase">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} aria-hidden className="opacity-80">
            {marqueeText}
          </span>
        ))}
      </div>
    </div>
  )
}

function GamesStats() {
  return (
    <section className="bg-ink">
      <div className="container-page grid gap-10 py-20 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-4 rounded border-4 border-black bg-steel p-10 shadow-[8px_8px_0_#000]"
          >
            <p className="text-6xl font-extrabold text-lime md:text-[72px]">{stat.value}</p>
            <p className="font-bold">{stat.label}</p>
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
