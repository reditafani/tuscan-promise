import { Eyebrow } from './Eyebrow'
import { RichText } from './RichText'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
  align?: 'center' | 'left'
  className?: string
}

/** Eyebrow + serif H2 (+ optional intro) used across sections. */
export function SectionHeading({ eyebrow, title, intro, tone = 'light', align = 'center', className = '' }: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : ''} ${className}`}>
      <Eyebrow className={dark ? 'text-gold' : 'text-terracotta'} rule>
        {eyebrow}
      </Eyebrow>
      <h2 className={`mt-6 text-4xl leading-[1.08] md:text-5xl lg:text-[3.5rem] ${dark ? 'text-alabaster' : 'text-charcoal'}`}>
        <RichText text={title} emClassName={dark ? 'text-gold' : 'text-terracotta'} />
      </h2>
      {intro && (
        <p className={`mt-6 ${align === 'center' ? 'mx-auto' : ''} max-w-2xl ${dark ? 'text-alabaster/70' : 'text-taupe'}`}>{intro}</p>
      )}
    </div>
  )
}
