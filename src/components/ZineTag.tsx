import type { ReactNode } from 'react'
import { cx } from '../utils/cx'
import styles from './ZineTag.module.css'

type Tone = 'orange' | 'orange-dark' | 'pink' | 'pink-dark' | 'lime'

const tones: Record<Tone, string> = {
  orange: styles.orange,
  'orange-dark': styles.orangeDark,
  pink: styles.pink,
  'pink-dark': styles.pinkDark,
  lime: styles.lime,
}

type ZineTagProps = {
  children: ReactNode
  tone?: Tone
  /** Hard drop shadow; the manifesto page uses flat tags. */
  shadow?: boolean
}

/** Small boxed label, used above section titles. */
export default function ZineTag({ children, tone = 'orange', shadow = true }: ZineTagProps) {
  return <span className={cx(styles.tag, shadow && styles.shadow, tones[tone])}>{children}</span>
}
