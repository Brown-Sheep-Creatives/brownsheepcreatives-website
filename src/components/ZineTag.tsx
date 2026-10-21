import type { ReactNode } from 'react'

type Tone = 'orange' | 'orange-dark' | 'pink' | 'pink-dark' | 'lime'

const tones: Record<Tone, string> = {
  orange: 'bg-orange text-white',
  'orange-dark': 'bg-orange text-black',
  pink: 'bg-pink text-white',
  'pink-dark': 'bg-pink text-black',
  lime: 'bg-lime text-black',
}

type ZineTagProps = {
  children: ReactNode
  tone?: Tone
  /** Hard drop shadow; the manifesto page uses flat tags. */
  shadow?: boolean
}

/** Small boxed label, used above section titles. */
export default function ZineTag({ children, tone = 'orange', shadow = true }: ZineTagProps) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-[2px] border-2 border-black px-4 py-1.5 text-sm font-bold uppercase whitespace-nowrap ${shadow ? 'shadow-hard-sm' : ''} ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
