import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'ghost-light' | 'ghost-dark'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: 'md' | 'sm'
  /** Trailing arrow; on by default for `md`. */
  arrow?: boolean
  className?: string
}

/** Internal route → <Link>, external/anchor → <a>, otherwise a <button>. */
type ButtonProps = BaseProps &
  (
    | { to: string; href?: never; type?: never; onClick?: never; disabled?: never }
    | { href: string; to?: never; type?: never; onClick?: never; disabled?: never }
    | { type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean; to?: never; href?: never }
  )

const variants: Record<Variant, string> = {
  primary: 'bg-terracotta text-alabaster border-terracotta hover:bg-terracotta-dark hover:border-terracotta-dark',
  'ghost-light': 'bg-transparent text-alabaster border-alabaster/40 hover:border-alabaster hover:bg-alabaster/5',
  'ghost-dark': 'bg-transparent text-charcoal border-charcoal/30 hover:border-charcoal hover:bg-charcoal/[0.03]',
}

const sizes = {
  md: 'gap-3 px-7 py-4',
  sm: 'gap-2 px-5 py-2.5',
}

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', arrow = size === 'md', className = '' } = props
  const classes = `group inline-flex items-center justify-center rounded-none border text-[11px] font-semibold text-center uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70 ${sizes[size]} ${variants[variant]} ${className}`

  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          strokeWidth={1.25}
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    )
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes}>
        {content}
      </a>
    )
  }
  const { type = 'button', onClick, disabled } = props as { type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`cursor-pointer ${classes}`}>
      {content}
    </button>
  )
}
