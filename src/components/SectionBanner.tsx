import { cx } from '../utils/cx'
import styles from './SectionBanner.module.css'

/** Full-width strip with a bold statement on the left and a scrawled aside on the right. */
export default function SectionBanner({ title, scrawl }: { title: string; scrawl: string }) {
  return (
    <div className={styles.banner}>
      <div className={cx('container', styles.inner)}>
        <p className={styles.title}>{title}</p>
        <p className={styles.scrawl}>{scrawl}</p>
      </div>
    </div>
  )
}
