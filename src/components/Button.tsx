import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost-light' | 'ghost-dark'
  className?: string
}

const variants = {
  primary: 'bg-terracotta text-alabaster border-terracotta hover:bg-terracotta-dark hover:border-terracotta-dark',
  'ghost-light': 'bg-transparent text-alabaster border-alabaster/40 hover:border-alabaster hover:bg-alabaster/5',
  'ghost-dark': 'bg-transparent text-charcoal border-charcoal/30 hover:border-charcoal hover:bg-charcoal/[0.03]',
}

export function Button({ href, children, variant = 'primary', className = '' }: ButtonProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-3 rounded-none border px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold ${variants[variant]} ${className}`}
    >
      {children}
      <ArrowRight
        aria-hidden
        strokeWidth={1.25}
        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>
  )
}
