import type { ComponentProps, ReactNode } from 'react'
import ZineTag from './ZineTag'

type SectionHeadingProps = {
  tag: string
  tagTone?: ComponentProps<typeof ZineTag>['tone']
  title: ReactNode
  /** Handwritten accent shown on the right (left-aligned headings only). */
  scrawl?: string
  scrawlClassName?: string
  align?: 'left' | 'center'
  children?: ReactNode
}

export default function SectionHeading({
  tag,
  tagTone,
  title,
  scrawl,
  scrawlClassName = 'text-lime',
  align = 'left',
  children,
}: SectionHeadingProps) {
  if (align === 'center') {
    return (
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-4 text-center">
        <ZineTag tone={tagTone}>{tag}</ZineTag>
        <h2 className="text-4xl font-extrabold uppercase md:text-5xl">{title}</h2>
        {children}
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="flex max-w-[600px] flex-col items-start gap-4">
        <ZineTag tone={tagTone}>{tag}</ZineTag>
        <h2 className="text-4xl font-extrabold uppercase md:text-5xl">{title}</h2>
      </div>
      {scrawl && <p className={`p-1 font-scrawl text-2xl ${scrawlClassName}`}>{scrawl}</p>}
    </div>
  )
}
