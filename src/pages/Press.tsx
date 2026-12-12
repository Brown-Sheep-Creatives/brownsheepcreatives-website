import { Link } from 'react-router'
import previewWordBlack from '../assets/brand/press-bsc-wordmark-black.webp'
import previewWordWhite from '../assets/brand/press-bsc-wordmark-white.webp'
import previewFullDark from '../assets/brand/press-logo-full-dark-text.webp'
import previewFull from '../assets/brand/press-logo-full.webp'
import previewBadge from '../assets/brand/press-ram-badge.webp'
import previewPixel from '../assets/brand/press-ram-pixel-icon.png'
import Button from '../components/Button'
import SectionBanner from '../components/SectionBanner'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { publicUrl, site } from '../config/site'
import { games, statusLabels } from '../data/games'
import { studio } from '../data/studio'
import { foundersLine } from '../data/team'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Press.module.css'

/** Downloads are full-size transparent PNGs in public/press; previews are small copies (size = preview's pixel size). */
const logos = [
  { label: 'Full logo · dark bg', file: publicUrl('press/logo-full.png'), image: previewFull, size: [295, 360], preview: styles.previewInk },
  {
    label: 'Full logo · light bg',
    file: publicUrl('press/logo-full-dark-text.png'),
    image: previewFullDark,
    size: [295, 360],
    preview: styles.previewPaper,
  },
  { label: 'Ram badge', file: publicUrl('press/ram-badge.png'), image: previewBadge, size: [397, 360], preview: styles.previewPink },
  {
    label: 'BSC lettering · white',
    file: publicUrl('press/bsc-wordmark-white.png'),
    image: previewWordWhite,
    size: [820, 350],
    preview: styles.previewSteel,
  },
  {
    label: 'BSC lettering · black',
    file: publicUrl('press/bsc-wordmark-black.png'),
    image: previewWordBlack,
    size: [820, 350],
    preview: styles.previewPaper,
  },
  {
    label: 'Pixel ram icon',
    file: publicUrl('press/ram-pixel-icon.png'),
    image: previewPixel,
    size: [512, 512],
    preview: cx(styles.previewOrange, styles.pixelated),
  },
]

function fileName(game: string, i: number) {
  return `${game}-screenshot-${i + 1}.webp`
}

export default function Press() {
  const facts = [
    ['Studio', site.name],
    ['Founded', studio.founded],
    ['Based in', studio.basedIn],
    ['Founders', foundersLine],
    ['Team', studio.teamSize],
    ['Releases', studio.releases],
    ['Website', site.url.replace('https://', '')],
    ['Press contact', site.contactEmail || 'Use the contact form'],
  ]

  return (
    <>
      <Seo title="Press kit" description="Fact sheet, logos, screenshots and press contact for Brown Sheep Creatives and all our games." />

      <section className={styles.section}>
        <div className={cx('container', styles.heroInner)}>
          <div className={ui.tagRow}>
            <ZineTag>Press kit</ZineTag>
            <p className={styles.heroScrawl}>Steal these. We mean it.</p>
          </div>
          <h1 className={cx(ui.h1, styles.title)}>
            For journalists,
            <br />
            creators &amp; <span className={styles.lime}>troublemakers</span>
          </h1>
          <p className={styles.heroBody}>
            Everything you need to cover the studio and our games: facts, logos, screenshots and a direct line to the pack.
            Need a review key? Hit the contact form and pick “Press”.
          </p>
          <div className={ui.buttonRow}>
            <Button to="/contact?topic=press" variant="pink">
              Request a key
            </Button>
            <Button href="#assets" variant="outline">
              Jump to assets
            </Button>
          </div>
        </div>
      </section>

      <SectionBanner title="Studio fact sheet" scrawl="Copy-paste friendly" />

      <section className={styles.section}>
        <div className={cx('container', styles.factsInner)}>
          <dl className={cx(ui.factList, styles.factCard)}>
            {facts.map(([label, value]) => (
              <div key={label} className={ui.factRow}>
                <dt className={ui.factLabel}>{label}</dt>
                <dd className={cx(ui.factValue, styles.breakAll)}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.about}>
            <h2 className={styles.aboutTitle}>About the studio</h2>
            <p className={styles.aboutBody}>{studio.boilerplate}</p>
            <h3 className={styles.historyTitle}>History</h3>
            <ul className={styles.history}>
              {studio.history.map((line) => (
                <li key={line}>
                  <span>*</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="assets" className={styles.assets}>
        <div className={cx('container', styles.assetsInner)}>
          <SectionHeading tag="Brand assets" tagTone="lime" title="Logos" scrawl="Don't stretch the sheep." scrawlColor="pink" />
          <div className={styles.logoGrid}>
            {logos.map((logo) => (
              <div key={logo.file} className={styles.logoCard}>
                <div className={cx(styles.logoPreview, logo.preview)}>
                  <img src={logo.image} alt={logo.label} width={logo.size[0]} height={logo.size[1]} loading="lazy" />
                </div>
                <div className={styles.logoFooter}>
                  <p className={styles.logoLabel}>{logo.label}</p>
                  <Button href={logo.file} variant="outline">
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={cx('container', styles.kitsInner)}>
          <SectionHeading tag="Game kits" tagTone="orange" title="Screenshots by game" scrawl="Click any shot to download" />
          {games.map((game) => (
            <div key={game.slug} id={game.slug} className={styles.kit}>
              <div className={styles.kitHead}>
                <div>
                  <p className={styles.kitMeta}>
                    {game.genre} // {statusLabels[game.status]}
                  </p>
                  <h3 className={styles.kitTitle}>{game.title}</h3>
                </div>
                <Link to={`/games/${game.slug}`} className={styles.kitLink}>
                  Game page →
                </Link>
              </div>
              <div className={styles.shots}>
                {game.gallery.map((src, i) => (
                  <a key={`${src}-${i}`} href={src} download={fileName(game.slug, i)} className={styles.shot}>
                    <img src={src} alt={`${game.title} screenshot ${i + 1}`} loading="lazy" />
                    <span className={styles.download}>↓ Download</span>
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
