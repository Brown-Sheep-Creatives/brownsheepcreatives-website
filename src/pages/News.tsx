import { useState } from 'react'
import { Link } from 'react-router'
import NewsCard from '../components/NewsCard'
import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { publicUrl } from '../config/site'
import { formatDate, newsCategoryLabels, sortedNews, type NewsCategory } from '../data/news'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './News.module.css'

// Only offer filters for categories that actually have posts
const filters: { id: NewsCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All dispatches' },
  ...(Object.entries(newsCategoryLabels) as [NewsCategory, string][])
    .filter(([id]) => sortedNews.some((post) => post.category === id))
    .map(([id, label]) => ({ id, label })),
]

export default function News() {
  const [category, setCategory] = useState<NewsCategory | 'all'>('all')
  const [featured, ...rest] = sortedNews
  const list = category === 'all' ? rest : sortedNews.filter((post) => post.category === category)

  return (
    <>
      <Seo title="News" description="Announcements, devlogs and patch notes straight from the Brown Sheep Creatives bunker." />

      <section className={styles.section}>
        <div className={cx('container', styles.heroInner)}>
          <div className={styles.heroTags}>
            <span className={cx(ui.badge, styles.broadcast)}>Pirate broadcast</span>
            <span className={styles.heroScrawl}>Fresh off the photocopier</span>
          </div>
          <h1 className={ui.h1Riot}>
            Dispatches
            <br />
            from the bunker
          </h1>
          {/* feed.xml is generated at build time by scripts/prerender.mjs */}
          <a className={styles.rss} href={publicUrl('feed.xml')}>
            <span aria-hidden="true">◉</span> Subscribe via RSS
          </a>
        </div>
      </section>

      {category === 'all' && featured && (
        <section className={styles.section}>
          <div className={cx('container', styles.featuredWrap)}>
            <Link to={`/news/${featured.slug}`} className={styles.featured}>
              <div className={styles.featuredMedia}>
                <img src={featured.image} alt="" />
              </div>
              <div className={styles.featuredText}>
                <div className={ui.tagRow}>
                  <ZineTag>Latest</ZineTag>
                  <time dateTime={featured.date} className={styles.date}>
                    {formatDate(featured.date)}
                  </time>
                </div>
                <h2 className={styles.featuredTitle}>{featured.title}</h2>
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
                <span className={styles.featuredMore}>Read the full dispatch →</span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* The archive appears once there's more than the featured post */}
      {sortedNews.length > 1 && (
        <>
          <SectionBanner title="The archive" scrawl="Every riot, on the record" />

          <section className={styles.section}>
            <div className={cx('container', styles.archiveInner)}>
              <div className={ui.filters} role="group" aria-label="Filter news">
                {filters.map((item) => {
                  const active = item.id === category
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(item.id)}
                      className={cx(ui.filter, active && ui.filterActive)}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
              {list.length ? (
                <div className={styles.grid}>
                  {list.map((post) => (
                    <NewsCard key={post.slug} post={post} />
                  ))}
                </div>
              ) : (
                <p className={styles.empty}>Nothing here yet. The photocopier is warming up.</p>
              )}
            </div>
          </section>
        </>
      )}
    </>
  )
}
