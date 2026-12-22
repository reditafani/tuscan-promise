import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '../components/Button'
import { EASE } from '../components/EditorialMotion'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { RichText } from '../components/RichText'
import { TextLink } from '../components/TextLink'
import { routes } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE, delay },
})

export function Hero() {
  const { t } = useLanguage()
  const h = t.home.hero
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 96])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2])

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-bosco text-perla">
      {/* Full-bleed photo with slow parallax; 96px of overscan above keeps the edge covered. */}
      <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-24 bottom-0 -z-10">
        <EditorialPlaceholder ratio="16:9" label={h.image} tone="dark" fill labelPosition="bottom" slot="hero" priority scrim />
      </motion.div>
      {/* Side veil so the left-aligned type always reads. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(24,38,31,0.55)_0%,rgba(24,38,31,0.2)_55%,rgba(24,38,31,0)_100%)]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-16 pt-32 md:px-10 md:pb-24"
      >
        <motion.p {...rise(0.15)} className="eyebrow flex items-center gap-4 text-cipria">
          <span aria-hidden className="hidden h-px w-10 shrink-0 bg-cipria/70 sm:block" />
          {h.eyebrow}
        </motion.p>

        <motion.h1 {...rise(0.3)} className="display-xl mt-7 max-w-[19ch]">
          <RichText text={h.title} emClassName="text-cipria" />
        </motion.h1>

        <motion.div {...rise(0.45)} className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p className="max-w-xl text-perla/85 lg:col-span-6">{h.subtitle}</p>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-9 lg:col-span-6 lg:justify-end">
            <Button to={routes.inquire} className="w-full sm:w-auto">
              {h.cta}
            </Button>
            <TextLink to={routes.services} tone="light">
              {h.secondaryCta}
            </TextLink>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom editorial rail */}
      <motion.div {...rise(0.7)} className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="flex items-center justify-between gap-6 border-t border-perla/20 py-5 text-perla/75">
          <p className="eyebrow lining-nums tabular-nums">
            {t.ui.heroRail.coordinates}
            <span className="hidden sm:inline"> · {t.ui.heroRail.place}</span>
          </p>

          <a href="#press" className="group relative flex items-center gap-3 transition-colors before:absolute before:-inset-x-5 before:-inset-y-1.5 before:content-[''] hover:text-perla">
            <span className="eyebrow hidden md:inline">{h.scroll}</span>
            <span aria-hidden className="relative block h-8 w-px overflow-hidden bg-perla/20">
              <span className="animate-drift absolute inset-x-0 top-0 h-1/2 bg-cipria" />
            </span>
            <span className="sr-only md:hidden">{h.scroll}</span>
          </a>

          <ul className="hidden items-center gap-4 lg:flex">
            {h.regions.map((region, i) => (
              <li key={region} className="eyebrow flex items-center gap-4">
                {i > 0 && <span aria-hidden className="size-[3px] rotate-45 bg-cipria/70" />}
                {region}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
