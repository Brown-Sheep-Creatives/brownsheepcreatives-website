import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../components/Button'
import NewsCard from '../components/NewsCard'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { team } from '../data/team'
import { getGame } from '../data/games'
import { formatDate, getPost, newsCategoryLabels, sortedNews, type NewsBlock } from '../data/news'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import { absoluteUrl, organization, pageUrl, studioRef } from '../utils/structuredData'
import styles from './NewsPost.module.css'
import Placeholder from './Placeholder'

function Block({ block }: { block: NewsBlock }) {
  if (block.type === 'h2') return <h2 className={styles.subheading}>{block.text}</h2>
  if (block.type === 'quote') return <blockquote className={styles.quote}>"{block.text}"</blockquote>
  if (block.type === 'image') {
    return (
      <figure className={styles.figure}>
        <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" />
        {block.caption && <figcaption className={styles.figureCaption}>{block.caption}</figcaption>}
      </figure>
    )
  }
  return <p className={styles.paragraph}>{block.text}</p>
}

export default function NewsPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  const game = getGame(post?.game)

  const jsonLd = useMemo(
    () =>
      post && [
        {
          '@type': 'NewsArticle',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          url: pageUrl(`/news/${post.slug}/`),
          image: [absoluteUrl(post.image)],
          // Bylines are handles ("SHEEP_01 // SAYANDEEP"); Google wants the person's real name.
          author: {
            '@type': 'Person',
            name: team.find((founder) => founder.name === post.author)?.fullName ?? post.author,
          },
          publisher: studioRef,
        },
        organization(),
      ],
    [post],
  )
  const breadcrumbs = useMemo(
    () =>
      post && [
        { name: 'News', path: '/news/' },
        { name: post.title, path: `/news/${post.slug}/` },
      ],
    [post],
  )

  if (!post) return <Placeholder title="Dispatch not found" tag="404" />

  const more = sortedNews.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <Seo title={post.title} description={post.excerpt} image={post.image} type="article" jsonLd={jsonLd} breadcrumbs={breadcrumbs} />

      <article className={styles.article}>
        <header className={cx('container', styles.header)}>
          <Link to="/news" className={ui.backLink}>
            {'< ALL DISPATCHES'}
          </Link>
          <div className={ui.tagRow}>
            <ZineTag tone="lime">{newsCategoryLabels[post.category]}</ZineTag>
            <time dateTime={post.date} className={styles.date}>
              {formatDate(post.date)}
            </time>
            <span className={styles.author}>by {post.author}</span>
          </div>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>
        </header>

        <div className="container">
          <img src={post.image} alt="" className={styles.cover} fetchPriority="high" />
        </div>

        <div className={cx('container', styles.bodyWrap)}>
          <div className={styles.body}>
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {game && (
              <aside className={styles.related}>
                <div>
                  <p className={styles.relatedLabel}>In development</p>
                  <p className={styles.relatedTitle}>{game.title}</p>
                </div>
                <Button to={`/games#${game.slug}`} variant="black">
                  View game
                </Button>
              </aside>
            )}

            {post.related && (
              <aside className={styles.related}>
                <div>
                  <p className={styles.relatedLabel}>{post.related.label}</p>
                  <p className={styles.relatedTitle}>{post.related.title}</p>
                </div>
                <Button to={post.related.to} variant="black">
                  {post.related.button}
                </Button>
              </aside>
            )}
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className={styles.more}>
          <div className={cx('container', styles.moreInner)}>
            <SectionHeading tag="Keep reading" tagTone="orange" title="More dispatches" />
            <div className={styles.grid}>
              {more.map((item) => (
                <NewsCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
