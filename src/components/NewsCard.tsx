import { Link } from 'react-router'
import { formatDate, newsCategoryLabels, type NewsPost } from '../data/news'

export default function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link
      to={`/news/${post.slug}`}
      className="group flex flex-col overflow-hidden border-2 border-black bg-steel shadow-hard transition hover:-translate-y-1"
    >
      <div className="overflow-hidden border-b-2 border-black">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase">
          <span className="border border-black bg-ink px-2 py-1 text-lime">{newsCategoryLabels[post.category]}</span>
          <time dateTime={post.date} className="text-muted">
            {formatDate(post.date)}
          </time>
        </div>
        <h3 className="text-2xl leading-tight font-bold uppercase group-hover:text-lime">{post.title}</h3>
        <p className="text-sm leading-normal text-muted">{post.excerpt}</p>
        <span className="mt-auto pt-2 font-scrawl text-lg text-pink">Read the dispatch →</span>
      </div>
    </Link>
  )
}
