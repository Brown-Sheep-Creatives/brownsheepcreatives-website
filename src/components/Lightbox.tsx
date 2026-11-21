import { useEffect } from 'react'
import { cx } from '../utils/cx'
import styles from './Lightbox.module.css'

type LightboxProps = {
  images: string[]
  index: number
  alt: string
  onChange: (index: number) => void
  onClose: () => void
}

/** Full-screen screenshot viewer with keyboard support (←, →, Esc). */
export default function Lightbox({ images, index, alt, onChange, onClose }: LightboxProps) {
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
      if (event.key === 'ArrowRight') onChange((index + 1) % images.length)
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [index, images.length, onChange, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} screenshots`}
      className={styles.overlay}
      onClick={onClose}
    >
      <img
        src={images[index]}
        alt={`${alt} screenshot ${index + 1} of ${images.length}`}
        className={styles.image}
        onClick={(e) => e.stopPropagation()}
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            className={cx(styles.arrow, styles.prev)}
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            className={cx(styles.arrow, styles.next)}
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
          >
            →
          </button>
        </>
      )}
      <button
        type="button"
        aria-label="Close"
        className={styles.close}
        onClick={onClose}
      >
        CLOSE ✕
      </button>
      <p className={styles.counter}>
        {index + 1} / {images.length}
      </p>
    </div>
  )
}
