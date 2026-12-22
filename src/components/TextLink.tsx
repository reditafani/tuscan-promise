import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface TextLinkProps {
  to: string
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}

/** Quiet secondary action: small caps, hairline underline, sliding arrow. */
export function TextLink({ to, children, tone = 'dark', className = '' }: TextLinkProps) {
  const color = tone === 'light' ? 'text-perla' : 'text-inchiostro'
  return (
    <Link
      to={to}
      className={`group label-caps relative inline-flex items-center gap-3 whitespace-nowrap before:absolute before:-inset-x-1 before:-inset-y-3.5 before:content-[''] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accento ${color} ${className}`}
    >
      <span className="link-underline">{children}</span>
      <ArrowRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
    </Link>
  )
}
