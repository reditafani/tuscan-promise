import { ChevronDown } from 'lucide-react'
import { Button } from '../components/Button'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { RichText } from '../components/RichText'
import { routes } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export function Hero() {
  const { t } = useLanguage()
  const h = t.home.hero

  return (
    <section id="top" className="relative isolate flex min-h-screen flex-col overflow-hidden bg-olive text-alabaster">
      {/* Framed 16:9 backdrop photo (placeholder until a file exists) */}
      <div className="absolute inset-0 -z-10 p-3 sm:p-5">
        <EditorialPlaceholder ratio="16:9" label={h.image} tone="olive" fill labelPosition="bottom" slot="hero" priority scrim />
      </div>
      {/* Legibility veil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(38,41,34,0.72)_0%,rgba(38,41,34,0.35)_55%,rgba(38,41,34,0.1)_100%)]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-36 pt-36 text-center md:px-10">
        <p className="eyebrow animate-rise text-gold" style={{ animationDelay: '150ms' }}>
          {h.eyebrow}
        </p>

        <h1
          className="animate-rise mt-7 text-[2.75rem] leading-[1.04] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          style={{ animationDelay: '300ms' }}
        >
          <RichText text={h.title} emClassName="text-gold" />
        </h1>

        <p
          className="animate-rise mx-auto mt-7 max-w-2xl text-[15px] leading-relaxed text-alabaster/75 md:text-base"
          style={{ animationDelay: '450ms' }}
        >
          {h.subtitle}
        </p>

        <div
          className="animate-rise mt-11 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          style={{ animationDelay: '600ms' }}
        >
          <Button to={routes.inquire} className="w-full sm:w-auto">
            {h.cta}
          </Button>
          <Button to={routes.services} variant="ghost-light" className="w-full sm:w-auto">
            {h.secondaryCta}
          </Button>
        </div>

        <ul
          className="animate-rise mt-14 hidden flex-wrap items-center justify-center gap-x-5 gap-y-2 text-alabaster/55 sm:flex"
          style={{ animationDelay: '750ms' }}
        >
          {h.regions.map((region, i) => (
            <li key={region} className="eyebrow flex items-center gap-5">
              {i > 0 && <span aria-hidden className="size-1 rotate-45 bg-gold/60" />}
              {region}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#press"
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-alabaster/60 transition-colors hover:text-alabaster md:flex"
      >
        <span className="eyebrow">{h.scroll}</span>
        <ChevronDown strokeWidth={1} className="animate-drift size-5" />
      </a>
    </section>
  )
}
