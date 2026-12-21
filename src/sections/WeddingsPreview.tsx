import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { ImageReveal, Reveal } from '../components/EditorialMotion'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { TextLink } from '../components/TextLink'
import { routes, weddingHref } from '../data/site'
import { weddingImages } from '../data/images'
import { useLanguage } from '../i18n/LanguageContext'

/**
 * Selected celebrations as an editorial index.
 * Desktop: numbered list on the left; hovering or focusing a row crossfades the framed photo on the right.
 * Mobile: the featured celebrations as large stacked frames.
 */
export function WeddingsPreview() {
  const { t } = useLanguage()
  const w = t.home.weddings
  const all = t.portfolioPage.weddings
  const featured = all.filter((wedding) => wedding.featured).slice(0, 3)
  const [active, setActive] = useState(0)
  const current = all[active]

  return (
    <section className="border-y border-hairline bg-sand py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="text-terracotta" rule>
              {w.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7 text-charcoal">
              <RichText text={w.title} emClassName="text-terracotta" />
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-taupe">{w.intro}</p>
          </Reveal>
        </div>

        {/* Desktop index */}
        <div className="mt-20 hidden gap-10 lg:grid lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4 text-taupe">{t.ui.celebrationsIndex}</p>
            <ol className="border-t border-charcoal/20">
              {all.map((wedding, i) => {
                const on = i === active
                return (
                  <li key={wedding.slug} className="border-b border-hairline">
                    <Link
                      to={weddingHref(wedding.slug)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={on ? 'true' : undefined}
                      className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <span className={`text-[10.5px] font-medium tracking-[0.2em] transition-colors duration-500 ${on ? 'text-terracotta' : 'text-gold'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-serif text-[1.9rem] leading-none transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          on ? 'translate-x-2 italic text-charcoal' : 'text-charcoal/55 group-hover:text-charcoal'
                        }`}
                      >
                        {wedding.venue}
                      </span>
                      <span className={`eyebrow text-right transition-colors duration-500 ${on ? 'text-charcoal' : 'text-taupe/70'}`}>
                        {wedding.location} · {wedding.season}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ol>
            <div className="mt-10">
              <TextLink to={routes.portfolio}>{w.cta}</TextLink>
            </div>
          </Reveal>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="sticky top-28">
              <ImageReveal from="right">
                <div className="relative">
                  {/* All frames stacked; only the active one is visible, so swaps are instant and smooth. */}
                  {all.map((wedding, i) => (
                    <div
                      key={wedding.slug}
                      aria-hidden={i !== active}
                      className={`transition-opacity duration-700 ease-out ${i === 0 ? 'relative' : 'absolute inset-0'} ${
                        i === active ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <EditorialPlaceholder ratio="4:5" label={wedding.image} tone="stone" slot={weddingImages[wedding.slug]?.cover} />
                    </div>
                  ))}
                </div>
              </ImageReveal>
              <div className="mt-5 flex items-start justify-between gap-6 border-t border-hairline pt-4">
                <div aria-live="polite">
                  <p className="font-serif text-xl italic text-charcoal">{current.couple}</p>
                  <p className="mt-1 text-[13px] text-taupe">
                    {current.style} · {current.guests} {t.portfolioPage.modal.guests.toLowerCase()}
                  </p>
                </div>
                <Link
                  to={weddingHref(current.slug)}
                  className="group inline-flex shrink-0 items-center gap-2 pt-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-terracotta"
                >
                  <span className="link-underline">{t.ui.viewCelebration}</span>
                  <ArrowRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & tablet: curated stack */}
        <ul className="mt-14 space-y-16 lg:hidden">
          {featured.map((wedding, i) => (
            <li key={wedding.slug} className={i % 2 === 1 ? 'pl-10 sm:pl-24' : 'pr-10 sm:pr-24'}>
              <Link to={weddingHref(wedding.slug)} className="group block">
                <ImageReveal>
                  <EditorialPlaceholder ratio="4:5" label={wedding.image} tone="stone" slot={weddingImages[wedding.slug]?.cover} />
                </ImageReveal>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-hairline pt-4">
                  <div>
                    <p className="eyebrow text-terracotta">
                      {String(i + 1).padStart(2, '0')} · {wedding.location}
                    </p>
                    <h3 className="mt-2 text-[1.7rem] leading-tight text-charcoal">{wedding.venue}</h3>
                    <p className="font-serif text-lg italic text-taupe">{wedding.couple}</p>
                  </div>
                  <ArrowRight aria-hidden strokeWidth={1.25} className="size-5 shrink-0 text-charcoal transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 lg:hidden">
          <TextLink to={routes.portfolio}>{w.cta}</TextLink>
        </div>
      </div>
    </section>
  )
}
