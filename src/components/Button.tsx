import type { ReactNode } from 'react'
import { Link } from 'react-router'
import arrowBlack from '../assets/icons/arrow-black.svg'
import arrowLime from '../assets/icons/arrow-lime.svg'
import arrowWhite from '../assets/icons/arrow-white.svg'
import { cx } from '../utils/cx'
import styles from './Button.module.css'

type Variant = 'lime' | 'pink' | 'black' | 'outline'

const arrows: Record<Variant, string> = {
  lime: arrowBlack,
  pink: arrowWhite,
  black: arrowWhite,
  outline: arrowLime,
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  type?: 'button' | 'submit'
  /** Extra class from the parent's module, e.g. to stretch the button full width. */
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
  className,
  icon,
  onClick,
}: ButtonProps) {
  const { src, width, height } = icon ?? { src: arrows[variant], width: 20, height: 20 }
  const classes = cx(styles.button, styles[variant], className)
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
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  )
}
