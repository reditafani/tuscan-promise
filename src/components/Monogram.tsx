interface MonogramProps {
  className?: string
  /** Show the fine accent rule between the letters (vino on light, cipria on dark). */
  rule?: boolean
}

/**
 * The "TP" monogram: a thin roman T and an italic P, set close in
 * Cormorant Garamond with a hairline accent rule between them. Size it with
 * a text-size class; it inherits the text colour.
 */
export function Monogram({ className = '', rule = true }: MonogramProps) {
  return (
    <span aria-hidden className={`inline-flex items-center font-serif font-light leading-none ${className}`}>
      <span className="tracking-[-0.02em]">T</span>
      {rule && <span className="mx-[0.14em] h-[0.9em] w-px rotate-[18deg] bg-accento/70" />}
      <span className="italic">P</span>
    </span>
  )
}
