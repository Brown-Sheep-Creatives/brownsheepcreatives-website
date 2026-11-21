import { Link } from 'react-router'
import { formatDate, newsCategoryLabels, type NewsPost } from '../data/news'
import styles from './NewsCard.module.css'

export default function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link to={`/news/${post.slug}`} className={styles.card}>
      <div className={styles.media}>
        <img src={post.image} alt="" loading="lazy" className={styles.image} />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.category}>{newsCategoryLabels[post.category]}</span>
          <time dateTime={post.date} className={styles.date}>
            {formatDate(post.date)}
          </time>
        </div>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
        <span className={styles.more}>Read the dispatch →</span>
      </div>
    </Link>
  )
}
