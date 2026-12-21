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
    <section aria-roledescription="carousel" aria-label={r.eyebrow} className="bg-alabaster py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal className="text-center">
          <Eyebrow className="text-terracotta" rule>
            {r.eyebrow}
          </Eyebrow>
          <h2 className="display-md mt-6 text-charcoal">
            <RichText text={r.title} emClassName="text-terracotta" />
          </h2>
        </Reveal>

        <Reveal delay={150} className="relative mt-16 border-y border-hairline py-16 md:mt-20 md:py-20">
          <span aria-hidden className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[38%] bg-alabaster px-6 font-serif text-[7rem] leading-none text-gold/40 md:text-[9rem]">
            “
          </span>

          <div className="grid" aria-live="polite">
            {r.items.map((item, i) => (
              <motion.figure
                key={item.couple}
                aria-hidden={i !== index}
                initial={false}
                animate={{ opacity: i === index ? 1 : 0, y: i === index ? 0 : 10 }}
                transition={{ duration: 0.9, ease: EASE }}
                className={`[grid-area:1/1] text-center ${i === index ? '' : 'pointer-events-none'}`}
              >
                <blockquote className="mx-auto max-w-3xl font-serif text-[1.6rem] font-light leading-[1.42] text-charcoal md:text-[2.15rem]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-10 flex flex-col items-center gap-2">
                  <span className="eyebrow text-charcoal">{item.couple}</span>
                  <span className="text-[13px] text-taupe">
                    {item.location} · <span className="font-serif text-[15px] italic">{item.detail}</span>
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
            className="group flex size-11 cursor-pointer items-center justify-center border border-hairline transition-colors hover:border-charcoal"
          >
            <ArrowLeft aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <p className="eyebrow tabular-nums text-taupe">
            <span className="text-charcoal">{pad(index + 1)}</span> / {pad(count)}
          </p>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.ui.next}
            className="group flex size-11 cursor-pointer items-center justify-center border border-hairline transition-colors hover:border-charcoal"
          >
            <ArrowRight aria-hidden strokeWidth={1} className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
