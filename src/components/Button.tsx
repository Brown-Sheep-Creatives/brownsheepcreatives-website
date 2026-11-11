import type { ReactNode } from 'react'
import { Link } from 'react-router'
import arrowBlack from '../assets/icons/arrow-black.svg'
import arrowLime from '../assets/icons/arrow-lime.svg'
import arrowWhite from '../assets/icons/arrow-white.svg'

type Variant = 'lime' | 'pink' | 'black' | 'outline'

const variants: Record<Variant, { className: string; arrow: string }> = {
  lime: { className: 'bg-lime border-black text-black', arrow: arrowBlack },
  pink: { className: 'bg-pink border-black text-white', arrow: arrowWhite },
  black: { className: 'bg-black border-black text-white', arrow: arrowWhite },
  outline: { className: 'bg-ink border-lime text-lime', arrow: arrowLime },
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  type?: 'button' | 'submit'
  className?: string
  /** Replaces the default 20×20 arrow, e.g. the long arrow on the flagship card. */
  icon?: { src: string; width: number; height: number }
  /** Extra behaviour on click, e.g. analytics tracking. */
  onClick?: () => void
}

export default function Button({
  children,
  variant = 'lime',
  to,
  href,
  type = 'button',
  className = '',
  icon,
  onClick,
}: ButtonProps) {
  const { className: variantClass, arrow } = variants[variant]
  const { src, width, height } = icon ?? { src: arrow, width: 20, height: 20 }
  const classes = `inline-flex shrink-0 items-center gap-2 border-2 px-5 py-3 text-sm font-bold uppercase whitespace-nowrap transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-sm active:translate-0 active:shadow-none ${variantClass} ${className}`
  const content = (
    <>
      {children}
      <img src={src} alt="" width={width} height={height} style={{ width, height }} />
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} className={`cursor-pointer ${classes}`} onClick={onClick}>
      {content}
    </button>
  )
}
