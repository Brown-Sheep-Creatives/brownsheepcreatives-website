import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../components/Button'
import Lightbox from '../components/Lightbox'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { games, getGame, statusLabels, type Game } from '../data/games'
import { track } from '../services/analytics'
import Placeholder from './Placeholder'

const statusTone = { 'out-now': 'lime', 'early-access': 'orange', 'coming-soon': 'pink' } as const

function GameHero({ game }: { game: Game }) {
  const [primaryStore] = game.stores
  return (
    <section className="relative overflow-hidden border-b-4 border-black bg-ink">
      <img src={game.catalogImage} alt="" className="absolute inset-0 size-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
      <div className="container-page relative flex min-h-[620px] flex-col justify-end gap-6 py-16">
        <Link to="/games" className="self-start font-mono text-xs text-muted hover:text-lime">
          {'< BACK TO ALL RIOTS'}
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <ZineTag tone={statusTone[game.status]}>{statusLabels[game.status]}</ZineTag>
          <p className="font-scrawl text-2xl text-pink">{game.genre}</p>
        </div>
        <h1 className="max-w-[900px] text-5xl leading-[0.95] font-extrabold uppercase sm:text-7xl lg:text-[96px]">
          {game.title}
        </h1>
        <p className="max-w-[640px] text-xl leading-normal text-white/90">{game.tagline}</p>
        <div className="flex flex-wrap gap-4">
          <Button href={primaryStore.href} onClick={() => track('Wishlist', { game: game.slug, store: primaryStore.label })}>
            {primaryStore.label}
          </Button>
          <Button href="#trailer" variant="outline">
            Watch trailer
          </Button>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Platforms">
          {game.platforms.map((platform) => (
            <li key={platform} className="border-2 border-black bg-ink px-3 py-1 text-xs font-bold text-lime uppercase">
              {platform}
            </li>
          ))}
          <li className="border-2 border-black bg-paper px-3 py-1 text-xs font-bold text-black uppercase">{game.ageRating}</li>
        </ul>
      </div>
    </section>
  )
}

function Trailer({ game }: { game: Game }) {
  return (
    <section id="trailer" className="scroll-mt-24 bg-ink">
      <div className="container-page py-16">
        <div className="relative aspect-video overflow-hidden rounded-xl border-4 border-black bg-steel shadow-[12px_12px_0_#000]">
          {game.trailerUrl ? (
            <iframe
              src={game.trailerUrl}
              title={`${game.title} trailer`}
              className="size-full"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <img src={game.image} alt="" className="absolute inset-0 size-full object-cover opacity-50" />
              <div className="relative flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
                <span className="-rotate-6 border-6 border-black bg-orange px-6 py-3 font-riot text-3xl uppercase shadow-[10px_10px_0_#000] sm:text-5xl">
                  Trailer dropping soon
                </span>
                <p className="font-scrawl text-2xl text-lime">Join the mailing pack to see it first.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Features({ game }: { game: Game }) {
  const numberColors = ['text-lime', 'text-pink', 'text-orange']
  return (
    <section className="bg-ink">
      <div className="container-page flex flex-col gap-10 pb-20 pt-4">
        <SectionHeading tag="Why it hits different" tagTone="lime" title="Core mechanics" scrawl={game.tagline} />
        <div className="grid gap-6 md:grid-cols-3">
          {game.features.map((feature, i) => (
            <article key={feature.title} className="flex flex-col gap-4 border-2 border-black bg-steel p-8 shadow-hard">
              <p className={`text-[40px] font-bold ${numberColors[i % numberColors.length]}`}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="text-2xl font-bold uppercase">{feature.title}</h3>
              <p className="leading-normal text-muted">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery({ game }: { game: Game }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="border-y-2 border-black bg-steel">
      <div className="container-page flex flex-col gap-10 py-20">
        <SectionHeading tag="Evidence locker" tagTone="pink" title="Screenshots" scrawl="Click to blow up" scrawlClassName="text-lime" />
        <div className="grid gap-6 sm:grid-cols-2">
          {game.gallery.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setOpen(i)}
              className="group relative cursor-zoom-in overflow-hidden border-2 border-black shadow-hard"
            >
              <img
                src={src}
                alt={`${game.title} screenshot ${i + 1}`}
                loading="lazy"
                className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <Lightbox images={game.gallery} index={open} alt={game.title} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  )
}

function PressAndFacts({ game }: { game: Game }) {
  const facts = [
    ['Release', game.releaseDate],
    ['Platforms', game.platforms.join(', ')],
    ['Genre', game.genre],
    ['Players', game.players],
    ['Languages', game.languages],
    ['Rating', game.ageRating],
    ['Developer', site.name],
    ['Publisher', 'Self-published'],
  ]
  return (
    <section className="bg-ink">
      <div className="container-page grid gap-10 py-20 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-6">
          <div>
            <ZineTag tone="pink">Wall of noise</ZineTag>
          </div>
          <h2 className="text-4xl font-extrabold uppercase md:text-5xl">What the press says</h2>
          {game.pressQuotes.map((item, i) => (
            <figure
              key={item.source}
              className={`flex flex-col gap-5 border-2 border-black p-8 shadow-hard ${i % 2 ? 'bg-steel text-white' : 'bg-sand text-black'}`}
            >
              <blockquote className="text-2xl leading-[1.3]">"{item.quote}"</blockquote>
              <figcaption className="flex items-center justify-between gap-4">
                <span className="text-sm font-bold uppercase">- {item.source}</span>
                {item.score && (
                  <span className="border-2 border-black bg-lime px-3 py-1.5 font-bold whitespace-nowrap text-black uppercase">
                    {item.score}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <aside className="flex flex-col gap-6 self-start border-2 border-black bg-steel p-8 shadow-hard">
          <h2 className="text-2xl font-bold uppercase">Fact sheet</h2>
          <dl className="flex flex-col divide-y divide-black">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm">
                <dt className="font-bold text-muted uppercase">{label}</dt>
                <dd className="text-right font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-3">
            {game.stores.map((store) => (
              <Button
                key={store.label}
                href={store.href}
                variant={store === game.stores[0] ? 'lime' : 'outline'}
                className="w-full justify-between"
                onClick={() => track('Store click', { game: game.slug, store: store.label })}
              >
                {store.label}
              </Button>
            ))}
          </div>
          <Link to={`/press#${game.slug}`} className="font-scrawl text-xl text-lime hover:underline">
            Press kit for {game.title} →
          </Link>
        </aside>
      </div>
    </section>
  )
}

function MoreGames({ current }: { current: Game }) {
  const others = games.filter((game) => game.slug !== current.slug).slice(0, 3)
  return (
    <section className="border-t-2 border-black bg-steel">
      <div className="container-page flex flex-col gap-10 py-20">
        <SectionHeading tag="Keep rioting" tagTone="orange" title="More from the pack" />
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((game) => (
            <Link
              key={game.slug}
              to={`/games/${game.slug}`}
              className="group flex flex-col overflow-hidden border-2 border-black bg-ink shadow-hard transition hover:-translate-y-1"
            >
              <img src={game.catalogImage} alt="" loading="lazy" className="h-[200px] w-full border-b-2 border-black object-cover" />
              <div className="flex flex-col gap-2 p-5">
                <p className="text-sm font-bold text-pink uppercase">{game.genre}</p>
                <h3 className="text-2xl font-bold uppercase group-hover:text-lime">{game.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function GamePage() {
  const { slug } = useParams()
  const game = getGame(slug)

  const jsonLd = useMemo(
    () =>
      game && {
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: game.title,
        description: game.description,
        genre: game.genre,
        gamePlatform: game.platforms,
        image: `${site.url}${game.catalogImage}`,
        author: { '@type': 'Organization', name: site.name },
        publisher: { '@type': 'Organization', name: site.name },
      },
    [game],
  )

  if (!game) return <Placeholder title="Game not found" tag="404" />

  return (
    <>
      <Seo title={game.title} description={`${game.tagline} ${game.description}`} image={game.catalogImage} type="video.game" jsonLd={jsonLd} />
      <GameHero game={game} />
      <SectionBanner title={`${statusLabels[game.status]} // ${game.releaseDate}`} scrawl={game.players} />
      <Trailer game={game} />
      <Features game={game} />
      <Gallery game={game} />
      <PressAndFacts game={game} />
      <MoreGames current={game} />
    </>
  )
}
