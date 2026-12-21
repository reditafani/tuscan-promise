import type { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
  /** Draws a short rule before the label, in the label's own colour. */
  rule?: boolean
}

export function Eyebrow({ children, className = '', rule = false }: EyebrowProps) {
  return (
    <p className={`eyebrow inline-flex items-center gap-3 ${className}`}>
      {rule && <span aria-hidden className="h-px w-8 bg-current" />}
      {children}
    </p>
  )
}
