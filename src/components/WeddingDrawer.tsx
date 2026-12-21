import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from './Button'
import { EASE } from './EditorialMotion'
import { EditorialPlaceholder } from './EditorialPlaceholder'
import { RichText } from './RichText'
import { routes } from '../data/site'
import { images, weddingImages, type ImageSlot } from '../data/images'
import type { Translation } from '../data/translations'
import { useLanguage } from '../i18n/LanguageContext'
import { useScrollLock } from '../hooks/useScrollLock'

type Wedding = Translation['portfolioPage']['weddings'][number]

interface WeddingDrawerProps {
  wedding: Wedding
  /** The celebration offered as "Next" at the end of the case study. */
  next: Wedding
  onNext: (slug: string) => void
  onClose: () => void
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Gallery stepper: one frame at a time, arrows, counter, swipe on touch. */
function GalleryStepper({ frames }: { frames: { slot?: ImageSlot; label: string }[] }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const count = frames.length
  const go = (step: number) => {
    setDirection(step)
    setIndex((i) => (i + step + count) % count)
  }
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1)
    else if (info.offset.x > 60) go(-1)
  }
  const frame = frames[index]
  const portrait = frame.slot ? images[frame.slot].aspectRatio === '4:5' : false

  return (
    <div>
      <div className="relative overflow-hidden bg-sand">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.7, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
            className="cursor-grab active:cursor-grabbing"
          >
            <EditorialPlaceholder ratio="3:2" label={frame.label} tone="stone" slot={frame.slot} fit={portrait ? 'contain' : 'cover'} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-between border-b border-hairline pb-4">
        <p className="eyebrow tabular-nums text-taupe" aria-live="polite">
          <span className="text-charcoal">{pad(index + 1)}</span> {t.ui.photoOf} {pad(count)}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.ui.previous}
            className="group flex size-10 cursor-pointer items-center justify-center border border-hairline transition-colors hover:border-charcoal"
          >
            <ArrowLeft aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.ui.next}
            className="group flex size-10 cursor-pointer items-center justify-center border border-hairline transition-colors hover:border-charcoal"
          >
            <ArrowRight aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

/** Slide-over editorial case study (full screen on mobile): story, gallery stepper, credit ledger, next celebration. */
export function WeddingDrawer({ wedding, next, onNext, onClose }: WeddingDrawerProps) {
  const { t } = useLanguage()
  const m = t.portfolioPage.modal
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useScrollLock(true)

  useEffect(() => {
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
  }, [onClose])

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [wedding.slug])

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
  const frames = [
    { slot: pics?.cover, label: wedding.image },
    ...wedding.gallery.map((label, i) => ({ slot: pics?.gallery[i], label })),
  ]
  const titleId = `wedding-${wedding.slug}-title`

  return createPortal(
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <motion.button
        type="button"
        aria-label={m.close}
        tabIndex={-1}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 cursor-default bg-olive/75 backdrop-blur-[2px]"
      />

      <motion.div
        ref={panelRef}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto bg-alabaster text-charcoal"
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
            <span aria-hidden className="relative size-5 transition-transform duration-500 group-hover:rotate-90">
              <span className="absolute left-0 top-1/2 h-px w-5 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-5 -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={wedding.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="px-6 pb-16 pt-10 md:px-12 md:pt-14"
          >
            <p className="eyebrow text-terracotta">
              {t.portfolioPage.filters[wedding.category]} · {wedding.location}
            </p>
            <h2 id={titleId} className="display-lg mt-5 font-light">
              {wedding.couple}
            </h2>
            <p className="mt-3 font-serif text-xl italic text-taupe">
              {m.from} {wedding.hometown}
            </p>

            <dl className="mt-10 grid grid-cols-2 border-y border-charcoal/15 sm:grid-cols-4">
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

            <section className="mt-12">
              <p className="eyebrow mb-5 text-terracotta">{m.gallery}</p>
              <GalleryStepper frames={frames} />
            </section>

            <section className="mt-14 grid gap-6 md:grid-cols-[10rem_1fr]">
              <p className="eyebrow text-terracotta">{m.story}</p>
              <div className="space-y-5 text-taupe">
                {wedding.story.map((para, i) => (
                  <p key={i} className={i === 0 ? 'font-serif text-2xl leading-snug text-charcoal' : ''}>
                    {para}
                  </p>
                ))}
              </div>
            </section>

            <section className="mt-14 grid gap-6 md:grid-cols-[10rem_1fr]">
              <p className="eyebrow text-terracotta">{m.credits}</p>
              <dl className="border-t border-charcoal/15">
                {credits.map((credit) => (
                  <div key={credit.label} className="flex items-baseline justify-between gap-6 border-b border-hairline py-4">
                    <dt className="eyebrow text-taupe">{credit.label}</dt>
                    <dd className="text-right font-serif text-lg">{credit.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="mt-14 bg-olive px-8 py-12 text-center text-alabaster md:px-12">
              <p className="font-serif text-3xl font-light leading-tight md:text-4xl">
                <RichText text={m.ctaTitle} emClassName="text-gold" />
              </p>
              <div className="mt-7">
                <Button to={routes.inquire}>{m.cta}</Button>
              </div>
            </div>

            {/* Next celebration */}
            <button
              type="button"
              onClick={() => onNext(next.slug)}
              className="group mt-12 flex w-full cursor-pointer items-end justify-between gap-6 border-t border-charcoal/15 pt-6 text-left"
            >
              <span>
                <span className="eyebrow block text-taupe">{t.ui.nextCelebration}</span>
                <span className="mt-2 block font-serif text-3xl leading-tight transition-colors group-hover:text-terracotta md:text-4xl">
                  {next.couple}
                </span>
                <span className="mt-1 block font-serif text-lg italic text-taupe">
                  {next.venue} · {next.location}
                </span>
              </span>
              <ArrowRight aria-hidden strokeWidth={1} className="mb-2 size-7 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5" />
            </button>
          </motion.article>
        </AnimatePresence>
      </motion.div>
    </div>,
    document.body,
  )
}
