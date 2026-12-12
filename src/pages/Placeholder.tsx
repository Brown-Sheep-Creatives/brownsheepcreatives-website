import Button from '../components/Button'
import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Placeholder.module.css'

/** Fallback page for 404s and content that isn't built yet. */
export default function Placeholder({ title, tag = 'Under construction' }: { title: string; tag?: string }) {
  return (
    <section className={styles.section}>
      <Seo title={title} description="This page doesn’t exist (yet). Head back to base." noindex />
      <div className={cx('container', styles.inner)}>
        <div className={ui.tagRow}>
          <ZineTag>{tag}</ZineTag>
          <p className={styles.scrawl}>Spray still drying.</p>
        </div>
        <h1 className={ui.h1}>{title}</h1>
        <Button to="/" variant="outline">
          Back to base
        </Button>
      </div>
    </section>
  )
}
