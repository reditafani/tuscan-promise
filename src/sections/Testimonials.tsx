import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { EASE, Reveal } from '../components/EditorialMotion'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { useLanguage } from '../i18n/LanguageContext'

/** One spacious pull-quote at a time, crossfaded. All quotes share one grid cell, so the height never jumps. */
export function Testimonials() {
  const { t } = useLanguage()
  const r = t.home.testimonials
  const [index, setIndex] = useState(0)
  const count = r.items.length
  const go = (step: number) => setIndex((i) => (i + step + count) % count)
  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section aria-roledescription="carousel" aria-label={r.eyebrow} className="bg-calce section-y">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal className="text-center">
          <Eyebrow className="text-vino" rule>
            {r.eyebrow}
          </Eyebrow>
          <h2 className="display-md mt-6 text-inchiostro">
            <RichText text={r.title} emClassName="text-vino" />
          </h2>
        </Reveal>

        <Reveal delay={150} className="relative mt-16 border-y border-hairline py-16 md:mt-20 md:py-20">
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[38%] bg-calce px-6 font-serif text-[6rem] leading-none text-vino/25 md:text-[7.5rem]">
            “
          </span>

          <div className="grid" aria-live="polite" data-crossfade>
            {r.items.map((item, i) => (
              <motion.figure
                key={item.couple}
                aria-hidden={i !== index}
                initial={false}
                animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 10 }}
                transition={{ duration: 0.9, ease: EASE }}
                className={`[grid-area:1/1] text-center ${i === index ? '' : 'pointer-events-none'}`}
              >
                <blockquote className="quote mx-auto max-w-3xl text-inchiostro">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-10 flex flex-col items-center gap-2">
                  <span className="eyebrow text-inchiostro">{item.couple}</span>
                  <span className="meta text-tortora-scuro">
                    {item.location} · <span className="accent text-[13.5px]">{item.detail}</span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.ui.previous}
            className="group flex size-11 cursor-pointer items-center justify-center border border-inchiostro/30 transition-colors hover:border-inchiostro"
          >
            <ArrowLeft aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <p className="eyebrow lining-nums tabular-nums text-tortora-scuro">
            <span className="text-inchiostro">{pad(index + 1)}</span> / {pad(count)}
          </p>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.ui.next}
            className="group flex size-11 cursor-pointer items-center justify-center border border-inchiostro/30 transition-colors hover:border-inchiostro"
          >
            <ArrowRight aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
