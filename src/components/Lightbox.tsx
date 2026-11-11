import { useEffect } from 'react'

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

  const control =
    'absolute top-1/2 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center border-2 border-black bg-lime text-2xl font-bold text-black shadow-hard-sm'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} screenshots`}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 sm:p-16"
      onClick={onClose}
    >
      <img
        src={images[index]}
        alt={`${alt} screenshot ${index + 1} of ${images.length}`}
        className="max-h-full max-w-full border-4 border-black object-contain shadow-[12px_12px_0_#000]"
        onClick={(e) => e.stopPropagation()}
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous screenshot"
            className={`${control} left-4`}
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
            className={`${control} right-4`}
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
        className="absolute right-4 top-4 cursor-pointer border-2 border-white/40 px-3 py-1.5 font-mono text-xs text-white hover:border-lime hover:text-lime"
        onClick={onClose}
      >
        CLOSE ✕
      </button>
      <p className="absolute bottom-4 font-mono text-xs text-muted">
        {index + 1} / {images.length}
      </p>
    </div>
  )
}
