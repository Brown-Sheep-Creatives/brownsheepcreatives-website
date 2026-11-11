import { useState } from 'react'
import { Link } from 'react-router'
import NewsCard from '../components/NewsCard'
import SectionBanner from '../components/SectionBanner'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { formatDate, newsCategoryLabels, sortedNews, type NewsCategory } from '../data/news'

const filters: { id: NewsCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All dispatches' },
  ...(Object.entries(newsCategoryLabels) as [NewsCategory, string][]).map(([id, label]) => ({ id, label })),
]

export default function News() {
  const [category, setCategory] = useState<NewsCategory | 'all'>('all')
  const [featured, ...rest] = sortedNews
  const list = category === 'all' ? rest : sortedNews.filter((post) => post.category === category)

  return (
    <>
      <Seo title="News" description="Announcements, devlogs and patch notes straight from the Brown Sheep Creatives bunker." />

      <section className="bg-ink">
        <div className="container-page flex flex-col items-start gap-8 pb-16 pt-20">
          <div className="flex flex-wrap items-center gap-4">
            <span className="-rotate-2 border-3 border-black bg-pink px-4 py-1.5 font-riot text-base uppercase shadow-hard-sm">
              Pirate broadcast
            </span>
            <span className="rotate-2 font-scrawl text-[28px] text-lime">Fresh off the photocopier</span>
          </div>
          <h1 className="font-riot text-6xl leading-[0.9] uppercase sm:text-[96px]">
            Dispatches
            <br />
            from the bunker
          </h1>
        </div>
      </section>

      {category === 'all' && featured && (
        <section className="bg-ink">
          <div className="container-page pb-16">
            <Link
              to={`/news/${featured.slug}`}
              className="group grid overflow-hidden border-4 border-black bg-steel shadow-[12px_12px_0_#000] lg:grid-cols-[1.4fr_1fr]"
            >
              <div className="overflow-hidden border-b-4 border-black lg:border-r-4 lg:border-b-0">
                <img
                  src={featured.image}
                  alt=""
                  className="h-full min-h-[300px] w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center gap-5 p-8 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <ZineTag>Latest</ZineTag>
                  <time dateTime={featured.date} className="text-sm font-bold text-muted">
                    {formatDate(featured.date)}
                  </time>
                </div>
                <h2 className="text-3xl leading-tight font-extrabold uppercase group-hover:text-lime md:text-5xl">
                  {featured.title}
                </h2>
                <p className="leading-normal text-muted">{featured.excerpt}</p>
                <span className="font-scrawl text-2xl text-lime">Read the full dispatch →</span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <SectionBanner title="The archive" scrawl="Every riot, on the record" />

      <section className="bg-ink">
        <div className="container-page flex flex-col gap-10 py-16">
          <div className="flex flex-wrap gap-4" role="group" aria-label="Filter news">
            {filters.map((item) => {
              const active = item.id === category
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(item.id)}
                  className={`cursor-pointer border-3 border-black px-6 py-3 font-bold uppercase transition-colors ${
                    active ? 'bg-lime text-black' : 'bg-steel text-white hover:bg-coal'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          {list.length ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {list.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="font-scrawl text-2xl text-muted">Nothing here yet. The photocopier is warming up.</p>
          )}
        </div>
      </section>
    </>
  )
}
