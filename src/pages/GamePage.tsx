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
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import { absoluteUrl, organization, pageUrl, studioRef } from '../utils/structuredData'
import styles from './GamePage.module.css'
import Placeholder from './Placeholder'

const statusTone = { 'out-now': 'lime', 'early-access': 'orange', 'coming-soon': 'pink' } as const
const numberColors = [styles.lime, styles.pink, styles.orange]

function GameHero({ game }: { game: Game }) {
  const [primaryStore] = game.stores
  return (
    <section className={styles.hero}>
      <img src={game.catalogImage} alt="" className={styles.heroBg} fetchPriority="high" />
      <div className={styles.heroShade} />
      <div className={cx('container', styles.heroInner)}>
        <Link to="/games" className={ui.backLink}>
          {'< BACK TO ALL RIOTS'}
        </Link>
        <div className={ui.tagRow}>
          <ZineTag tone={statusTone[game.status]}>{statusLabels[game.status]}</ZineTag>
          <p className={styles.genre}>{game.genre}</p>
        </div>
        <h1 className={styles.title}>{game.title}</h1>
        <p className={styles.tagline}>{game.tagline}</p>
        <div className={ui.buttonRow}>
          <Button href={primaryStore.href} onClick={() => track('Wishlist', { game: game.slug, store: primaryStore.label })}>
            {primaryStore.label}
          </Button>
          <Button href="#trailer" variant="outline">
            Watch trailer
          </Button>
        </div>
        <ul className={styles.platforms} aria-label="Platforms">
          {game.platforms.map((platform) => (
            <li key={platform} className={styles.platform}>
              {platform}
            </li>
          ))}
          <li className={cx(styles.platform, styles.rating)}>{game.ageRating}</li>
        </ul>
      </div>
    </section>
  )
}

function Trailer({ game }: { game: Game }) {
  return (
    <section id="trailer" className={styles.trailerSection}>
      <div className={cx('container', styles.trailerInner)}>
        <div className={styles.screen}>
          {game.trailerUrl ? (
            <iframe
              src={game.trailerUrl}
              title={`${game.title} trailer`}
              className={styles.frame}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <img src={game.image} alt="" className={styles.slateImage} />
              <div className={styles.slate}>
                <span className={styles.slateStamp}>Trailer dropping soon</span>
                <p className={styles.slateNote}>Join the mailing pack to see it first.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

function Features({ game }: { game: Game }) {
  return (
    <section className={styles.section}>
      <div className={cx('container', styles.featuresInner)}>
        <SectionHeading tag="Why it hits different" tagTone="lime" title="Core mechanics" scrawl={game.tagline} />
        <div className={styles.threeUp}>
          {game.features.map((feature, i) => (
            <article key={feature.title} className={styles.feature}>
              <p className={cx(styles.featureNumber, numberColors[i % numberColors.length])}>
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureBody}>{feature.body}</p>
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
    <section className={styles.gallery}>
      <div className={cx('container', styles.galleryInner)}>
        <SectionHeading tag="Evidence locker" tagTone="pink" title="Screenshots" scrawl="Click to blow up" />
        <div className={styles.shots}>
          {game.gallery.map((src, i) => (
            <button key={`${src}-${i}`} type="button" onClick={() => setOpen(i)} className={styles.shot}>
              <img src={src} alt={`${game.title} screenshot ${i + 1}`} loading="lazy" />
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
    <section className={styles.section}>
      <div className={cx('container', styles.pressInner)}>
        <div className={styles.quotes}>
          <div>
            <ZineTag tone="pink">Wall of noise</ZineTag>
          </div>
          <h2 className={ui.h2}>What the press says</h2>
          {game.pressQuotes.map((item, i) => (
            <figure key={item.source} className={cx(styles.quote, i % 2 ? styles.quoteSteel : styles.quoteSand)}>
              <blockquote className={styles.quoteText}>"{item.quote}"</blockquote>
              <figcaption className={styles.quoteFooter}>
                <span className={styles.quoteSource}>- {item.source}</span>
                {item.score && <span className={styles.score}>{item.score}</span>}
              </figcaption>
            </figure>
          ))}
        </div>

        <aside className={styles.factCard}>
          <h2 className={styles.factTitle}>Fact sheet</h2>
          <dl className={ui.factList}>
            {facts.map(([label, value]) => (
              <div key={label} className={ui.factRow}>
                <dt className={ui.factLabel}>{label}</dt>
                <dd className={ui.factValue}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.stores}>
            {game.stores.map((store) => (
              <Button
                key={store.label}
                href={store.href}
                variant={store === game.stores[0] ? 'lime' : 'outline'}
                className={styles.storeButton}
                onClick={() => track('Store click', { game: game.slug, store: store.label })}
              >
                {store.label}
              </Button>
            ))}
          </div>
          <Link to={`/press#${game.slug}`} className={styles.pressLink}>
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
    <section className={styles.more}>
      <div className={cx('container', styles.galleryInner)}>
        <SectionHeading tag="Keep rioting" tagTone="orange" title="More from the pack" />
        <div className={styles.threeUp}>
          {others.map((game) => (
            <Link key={game.slug} to={`/games/${game.slug}`} className={styles.moreCard}>
              <img src={game.catalogImage} alt="" loading="lazy" />
              <div className={styles.moreText}>
                <p className={styles.moreGenre}>{game.genre}</p>
                <h3 className={styles.moreTitle}>{game.title}</h3>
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
      game && [
        {
          '@type': 'VideoGame',
          name: game.title,
          description: game.description,
          genre: game.genre,
          gamePlatform: game.platforms,
          url: pageUrl(`/games/${game.slug}/`),
          image: absoluteUrl(game.catalogImage),
          author: studioRef,
          publisher: studioRef,
        },
        organization(),
      ],
    [game],
  )
  const breadcrumbs = useMemo(
    () =>
      game && [
        { name: 'Games', path: '/games/' },
        { name: game.title, path: `/games/${game.slug}/` },
      ],
    [game],
  )

  if (!game) return <Placeholder title="Game not found" tag="404" />

  return (
    <>
      <Seo
        title={game.title}
        description={`${game.tagline} ${game.description}`}
        image={game.catalogImage}
        type="video.game"
        jsonLd={jsonLd}
        breadcrumbs={breadcrumbs}
      />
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
