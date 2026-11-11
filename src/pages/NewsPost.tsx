import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import Button from '../components/Button'
import NewsCard from '../components/NewsCard'
import SectionHeading from '../components/SectionHeading'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { site } from '../config/site'
import { getGame } from '../data/games'
import { formatDate, getPost, newsCategoryLabels, sortedNews, type NewsBlock } from '../data/news'
import Placeholder from './Placeholder'

function Block({ block }: { block: NewsBlock }) {
  if (block.type === 'h2') return <h2 className="pt-4 text-3xl font-bold uppercase">{block.text}</h2>
  if (block.type === 'quote')
    return (
      <blockquote className="border-l-8 border-lime bg-steel p-6 text-2xl leading-[1.3] font-bold uppercase">
        "{block.text}"
      </blockquote>
    )
  return <p className="text-lg leading-[1.7] text-white/85">{block.text}</p>
}

export default function NewsPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  const game = getGame(post?.game)

  const jsonLd = useMemo(
    () =>
      post && {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: post.title,
        datePublished: post.date,
        image: `${site.url}${post.image}`,
        author: { '@type': 'Person', name: post.author },
        publisher: { '@type': 'Organization', name: site.name },
      },
    [post],
  )

  if (!post) return <Placeholder title="Dispatch not found" tag="404" />

  const more = sortedNews.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <Seo title={post.title} description={post.excerpt} image={post.image} type="article" jsonLd={jsonLd} />

      <article className="bg-ink">
        <header className="container-page flex flex-col items-start gap-6 pb-12 pt-16">
          <Link to="/news" className="font-mono text-xs text-muted hover:text-lime">
            {'< ALL DISPATCHES'}
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <ZineTag tone="lime">{newsCategoryLabels[post.category]}</ZineTag>
            <time dateTime={post.date} className="text-sm font-bold text-muted">
              {formatDate(post.date)}
            </time>
            <span className="font-scrawl text-xl text-pink">by {post.author}</span>
          </div>
          <h1 className="max-w-[1000px] text-4xl leading-[0.95] font-extrabold uppercase sm:text-6xl">{post.title}</h1>
          <p className="max-w-[760px] text-xl leading-normal text-muted">{post.excerpt}</p>
        </header>

        <div className="container-page">
          <img
            src={post.image}
            alt=""
            className="aspect-[21/9] w-full border-4 border-black object-cover shadow-[12px_12px_0_#000]"
          />
        </div>

        <div className="container-page flex flex-col gap-6 py-16">
          <div className="mx-auto flex w-full max-w-[760px] flex-col gap-6">
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}

            {game && (
              <aside className="mt-6 flex flex-col gap-4 border-2 border-black bg-sand p-6 text-black shadow-hard sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase">Featured riot</p>
                  <p className="text-2xl font-extrabold uppercase">{game.title}</p>
                </div>
                <Button to={`/games/${game.slug}`} variant="black">
                  View game
                </Button>
              </aside>
            )}
          </div>
        </div>
      </article>

      <section className="border-t-2 border-black bg-steel">
        <div className="container-page flex flex-col gap-10 py-20">
          <SectionHeading tag="Keep reading" tagTone="orange" title="More dispatches" />
          <div className="grid gap-8 md:grid-cols-3">
            {more.map((item) => (
              <NewsCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
