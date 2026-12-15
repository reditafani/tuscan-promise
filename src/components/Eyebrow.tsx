import type { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
  /** Draws a short gold rule before the label. */
  rule?: boolean
}

export function Eyebrow({ children, className = '', rule = false }: EyebrowProps) {
  return (
    <p className={`eyebrow inline-flex items-center gap-3 ${className}`}>
      {rule && <span aria-hidden className="h-px w-8 bg-gold" />}
      {children}
    </p>
  )
}
