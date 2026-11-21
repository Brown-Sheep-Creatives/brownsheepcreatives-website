import Seo from '../components/Seo'
import ZineTag from '../components/ZineTag'
import { legalDocs } from '../data/legal'
import { formatDate } from '../data/news'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './Legal.module.css'

export default function Legal({ doc }: { doc: keyof typeof legalDocs }) {
  const { title, updated, intro, sections } = legalDocs[doc]

  return (
    <>
      <Seo title={title} description={intro} />
      <section className={styles.section}>
        <div className={cx('container', styles.inner)}>
          <div className={styles.head}>
            <div className={ui.tagRow}>
              <ZineTag tone="lime">The fine print</ZineTag>
              <p className={styles.updated}>Last updated {formatDate(updated)}</p>
            </div>
            <h1 className={ui.h1}>{title}</h1>
            <p className={styles.intro}>{intro}</p>
          </div>
          <div className={styles.sections}>
            {sections.map((section) => (
              <section key={section.heading} className={styles.part}>
                <h2 className={styles.heading}>{section.heading}</h2>
                <p className={styles.body}>{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
