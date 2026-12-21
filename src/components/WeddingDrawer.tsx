import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'
import { EditorialPlaceholder } from './EditorialPlaceholder'
import { RichText } from './RichText'
import { routes } from '../data/site'
import type { Translation } from '../data/translations'
import { useLanguage } from '../i18n/LanguageContext'
import { useScrollLock } from '../hooks/useScrollLock'
import { weddingImages } from '../data/images'

type Wedding = Translation['portfolioPage']['weddings'][number]

interface WeddingDrawerProps {
  wedding: Wedding | null
  onClose: () => void
}

/** Editorial side drawer (full screen on mobile) with a wedding's story, gallery and credits. */
export function WeddingDrawer({ wedding, onClose }: WeddingDrawerProps) {
  const { t } = useLanguage()
  const m = t.portfolioPage.modal
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const open = wedding !== null
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // Keep keyboard focus inside the drawer.
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 })
  }, [wedding?.slug])

  if (!wedding) return null

  const pics = weddingImages[wedding.slug]
  const facts = [
    { label: m.venue, value: `${wedding.venue}, ${wedding.location}` },
    { label: m.season, value: wedding.season },
    { label: m.guests, value: wedding.guests },
    { label: m.style, value: wedding.style },
  ]
  const credits = (Object.keys(m.creditLabels) as (keyof typeof m.creditLabels)[]).map((key) => ({
    label: m.creditLabels[key],
    value: wedding.credits[key],
  }))
  const titleId = `wedding-${wedding.slug}-title`

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <button
        type="button"
        aria-label={m.close}
        tabIndex={-1}
        onClick={onClose}
        className="animate-fade absolute inset-0 cursor-default bg-olive/75 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        className="animate-drawer absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto bg-alabaster text-charcoal shadow-[0_0_80px_rgba(38,41,34,0.35)]"
      >
        {/* Sticky top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-alabaster/95 px-6 py-4 backdrop-blur-md md:px-12">
          <p className="eyebrow text-taupe">{m.label}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group -mr-2 flex cursor-pointer items-center gap-3 p-2 focus-visible:outline-1 focus-visible:outline-gold"
          >
            <span className="eyebrow text-charcoal">{m.close}</span>
            <X aria-hidden strokeWidth={1.25} className="size-5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        <div className="px-6 pb-16 pt-10 md:px-12 md:pt-14">
          <p className="eyebrow text-terracotta">
            {t.portfolioPage.filters[wedding.category]} · {wedding.location}
          </p>
          <h2 id={titleId} className="mt-4 text-5xl leading-[1.02] md:text-6xl">
            {wedding.couple}
          </h2>
          <p className="mt-3 font-serif text-xl italic text-taupe">
            {m.from} {wedding.hometown}
          </p>

          <dl className="mt-10 grid grid-cols-2 border-y border-hairline sm:grid-cols-4">
            {facts.map((fact, i) => (
              <div
                key={fact.label}
                className={`py-5 pr-4 ${i % 2 === 1 ? 'border-l border-hairline pl-4' : ''} sm:border-l sm:border-hairline sm:pl-4 sm:first:border-l-0 sm:first:pl-0 ${
                  i < 2 ? 'border-b border-hairline sm:border-b-0' : ''
                }`}
              >
                <dt className="eyebrow text-taupe">{fact.label}</dt>
                <dd className="mt-2 font-serif text-lg leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <EditorialPlaceholder ratio="16:9" label={wedding.image} tone="stone" slot={pics?.cover} />
          </div>

          <section className="mt-14">
            <p className="eyebrow text-terracotta">{m.story}</p>
            <div className="mt-5 space-y-5 text-taupe">
              {wedding.story.map((para, i) => (
                <p key={i} className={i === 0 ? 'font-serif text-2xl leading-snug text-charcoal' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <p className="eyebrow text-terracotta">{m.gallery}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4">
              <EditorialPlaceholder ratio="16:9" label={wedding.gallery[0]} tone="stone" className="col-span-2" slot={pics?.gallery[0]} />
              <EditorialPlaceholder ratio="4:5" label={wedding.gallery[1]} tone="stone" slot={pics?.gallery[1]} />
              <EditorialPlaceholder ratio="4:5" label={wedding.gallery[2]} tone="stone" slot={pics?.gallery[2]} />
              <EditorialPlaceholder ratio="16:9" label={wedding.gallery[3]} tone="stone" className="col-span-2" slot={pics?.gallery[3]} />
            </div>
          </section>

          <section className="mt-14">
            <p className="eyebrow text-terracotta">{m.credits}</p>
            <dl className="mt-6 grid border-t border-hairline sm:grid-cols-2">
              {credits.map((credit) => (
                <div key={credit.label} className="border-b border-hairline py-4 sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                  <dt className="eyebrow text-taupe">{credit.label}</dt>
                  <dd className="mt-1.5 font-serif text-lg">{credit.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-14 bg-olive px-8 py-10 text-center text-alabaster md:px-12">
            <p className="font-serif text-3xl leading-tight md:text-4xl">
              <RichText text={m.ctaTitle} emClassName="text-gold" />
            </p>
            <div className="mt-7">
              <Button to={routes.inquire}>{m.cta}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
