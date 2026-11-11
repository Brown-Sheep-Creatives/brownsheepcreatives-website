import { Link } from 'react-router'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { games, statusLabels } from '../data/games'
import { studio } from '../data/studio'

const logos = [
  { label: 'Logo badge (SVG)', file: '/press/bsc-logo-badge.svg', preview: 'bg-steel' },
  { label: 'Wordmark (SVG)', file: '/press/bsc-logo-wordmark.svg', preview: 'bg-ink' },
]

function fileName(game: string, i: number) {
  return `${game}-screenshot-${i + 1}.jpg`
}

export default function Press() {
  const facts = [
    ['Studio', site.name],
    ['Founded', studio.founded],
    ['Based in', studio.basedIn],
    ['Team', studio.teamSize],
    ['Releases', studio.releases],
    ['Website', site.url.replace('https://', '')],
    ['Press contact', site.contactEmail || 'Use the contact form'],
  ]

  return (
    <>
      <Seo title="Press kit" description="Fact sheet, logos, screenshots and press contact for Brown Sheep Creatives and all our games." />

      <section className="bg-ink">
        <div className="container-page flex flex-col items-start gap-8 pb-20 pt-20">
          <div className="flex flex-wrap items-center gap-3">
            <ZineTag>Press kit</ZineTag>
            <p className="font-scrawl text-2xl text-lime">Steal these. We mean it.</p>
          </div>
          <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-[72px]">
            For journalists,
            <br />
            creators &amp; <span className="text-lime">troublemakers</span>
          </h1>
          <p className="max-w-[760px] text-lg leading-normal text-muted">
            Everything you need to cover the studio and our games: facts, logos, screenshots and a direct line to the pack.
            Need a review key? Hit the contact form and pick “Press”.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button to="/contact" variant="pink">
              Request a key
            </Button>
            <Button href="#assets" variant="outline">
              Jump to assets
            </Button>
          </div>
        </div>
      </section>

      <SectionBanner title="Studio fact sheet" scrawl="Copy-paste friendly" />

      <section className="bg-ink">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-[400px_1fr]">
          <dl className="flex flex-col divide-y divide-black self-start border-2 border-black bg-steel p-8 shadow-hard">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm">
                <dt className="font-bold text-muted uppercase">{label}</dt>
                <dd className="text-right font-bold break-all">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-extrabold uppercase">About the studio</h2>
            <p className="text-lg leading-[1.7] text-white/85">{studio.boilerplate}</p>
            <h3 className="pt-4 text-2xl font-bold uppercase">History</h3>
            <ul className="flex flex-col gap-3">
              {studio.history.map((line) => (
                <li key={line} className="flex gap-3 text-lg leading-normal text-muted">
                  <span className="text-lime">*</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="assets" className="scroll-mt-24 border-y-2 border-black bg-steel">
        <div className="container-page flex flex-col gap-10 py-20">
          <SectionHeading tag="Brand assets" tagTone="lime" title="Logos" scrawl="Don't stretch the sheep." scrawlClassName="text-pink" />
          <div className="grid gap-6 md:grid-cols-2">
            {logos.map((logo) => (
              <div key={logo.file} className="flex flex-col border-2 border-black bg-ink shadow-hard">
                <div className={`flex h-[220px] items-center justify-center border-b-2 border-black p-8 ${logo.preview}`}>
                  <img src={logo.file} alt={logo.label} className="max-h-full max-w-full" />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <p className="font-bold uppercase">{logo.label}</p>
                  <Button href={logo.file} variant="outline">
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="container-page flex flex-col gap-16 py-20">
          <SectionHeading tag="Game kits" tagTone="orange" title="Screenshots by game" scrawl="Click any shot to download" />
          {games.map((game) => (
            <div key={game.slug} id={game.slug} className="flex scroll-mt-28 flex-col gap-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-bold text-pink uppercase">
                    {game.genre} // {statusLabels[game.status]}
                  </p>
                  <h3 className="text-3xl font-extrabold uppercase">{game.title}</h3>
                </div>
                <Link to={`/games/${game.slug}`} className="font-scrawl text-xl text-lime hover:underline">
                  Game page →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {game.gallery.map((src, i) => (
                  <a
                    key={`${src}-${i}`}
                    href={src}
                    download={fileName(game.slug, i)}
                    className="group relative overflow-hidden border-2 border-black"
                  >
                    <img src={src} alt={`${game.title} screenshot ${i + 1}`} loading="lazy" className="aspect-video w-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/60 font-bold uppercase opacity-0 transition group-hover:opacity-100">
                      ↓ Download
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
