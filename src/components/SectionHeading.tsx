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
      <Eyebrow className={dark ? 'text-cipria' : 'text-vino'} rule>
        {eyebrow}
      </Eyebrow>
      <h2 className={`display-lg mt-6 ${dark ? 'text-perla' : 'text-inchiostro'}`}>
        <RichText text={title} emClassName={dark ? 'text-cipria' : 'text-vino'} />
      </h2>
      {intro && (
        <p className={`mt-6 ${align === 'center' ? 'mx-auto' : ''} max-w-2xl ${dark ? 'text-perla/75' : 'text-tortora-scuro'}`}>{intro}</p>
      )}
    </div>
  )
}
