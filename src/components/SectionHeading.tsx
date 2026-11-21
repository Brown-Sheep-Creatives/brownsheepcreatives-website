import type { ComponentProps, ReactNode } from 'react'
import ui from '../styles/ui.module.css'
import { cx } from '../utils/cx'
import styles from './SectionHeading.module.css'
import ZineTag from './ZineTag'

type SectionHeadingProps = {
  tag: string
  tagTone?: ComponentProps<typeof ZineTag>['tone']
  title: ReactNode
  /** Handwritten accent shown on the right (left-aligned headings only). */
  scrawl?: string
  scrawlColor?: 'lime' | 'pink'
  align?: 'left' | 'center'
  children?: ReactNode
}

export default function SectionHeading({
  tag,
  tagTone,
  title,
  scrawl,
  scrawlColor = 'lime',
  align = 'left',
  children,
}: SectionHeadingProps) {
  if (align === 'center') {
    return (
      <div className={styles.center}>
        <ZineTag tone={tagTone}>{tag}</ZineTag>
        <h2 className={ui.h2}>{title}</h2>
        {children}
      </div>
    )
  }

  return (
    <div className={styles.left}>
      <div className={styles.leftText}>
        <ZineTag tone={tagTone}>{tag}</ZineTag>
        <h2 className={ui.h2}>{title}</h2>
      </div>
      {scrawl && <p className={cx(styles.scrawl, styles[scrawlColor])}>{scrawl}</p>}
    </div>
  )
}
