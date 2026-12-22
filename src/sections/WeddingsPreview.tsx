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
    <section className="section-y border-y border-hairline bg-tortora">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow className="text-vino" rule>
              {w.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7 text-inchiostro">
              <RichText text={w.title} emClassName="text-vino" />
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <p className="text-tortora-scuro">{w.intro}</p>
          </Reveal>
        </div>

        {/* Desktop index */}
        <div className="mt-20 hidden gap-10 lg:grid lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow mb-4 text-tortora-scuro">{t.ui.celebrationsIndex}</p>
            <ol className="border-t border-inchiostro/20">
              {all.map((wedding, i) => {
                const on = i === active
                return (
                  <li key={wedding.slug} className="border-b border-hairline">
                    <Link
                      to={weddingHref(wedding.slug)}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-current={on ? 'true' : undefined}
                      className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-4 py-5 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accento"
                    >
                      <span className={`index transition-colors duration-500 ${on ? 'text-vino' : 'text-tortora-scuro'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`heading-md truncate leading-tight transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          on ? 'translate-x-2 italic text-inchiostro' : 'text-inchiostro/65 group-hover:text-inchiostro'
                        }`}
                      >
                        {wedding.venue}
                      </span>
                      <span aria-hidden className={`size-4 self-center transition-[opacity,transform] duration-500 ${on ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}>
                        <ArrowRight strokeWidth={1.25} className="size-4 text-vino" />
                      </span>
                      <span className={`eyebrow col-start-2 -mt-2 truncate transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? 'translate-x-2 text-inchiostro' : 'text-tortora-scuro'}`}>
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
                      <EditorialPlaceholder ratio="4:5" label={wedding.image} tone="light" slot={weddingImages[wedding.slug]?.cover} />
                    </div>
                  ))}
                </div>
              </ImageReveal>
              <div className="mt-5 flex items-start justify-between gap-6 border-t border-hairline pt-4">
                <div aria-live="polite">
                  <p className="accent text-lg text-inchiostro">{current.couple}</p>
                  <p className="meta mt-1 text-tortora-scuro">
                    {current.style} · {current.guests} {t.portfolioPage.modal.guests.toLowerCase()}
                  </p>
                </div>
                <Link
                  to={weddingHref(current.slug)}
                  className="label-caps group inline-flex shrink-0 items-center gap-2 pt-1 text-vino"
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
                  <EditorialPlaceholder ratio="4:5" label={wedding.image} tone="light" slot={weddingImages[wedding.slug]?.cover} />
                </ImageReveal>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-hairline pt-4">
                  <div>
                    <p className="eyebrow text-vino">
                      {String(i + 1).padStart(2, '0')} · {wedding.location}
                    </p>
                    <h3 className="heading-md mt-2 text-inchiostro">{wedding.venue}</h3>
                    <p className="accent mt-1 text-tortora-scuro">{wedding.couple}</p>
                  </div>
                  <ArrowRight aria-hidden strokeWidth={1.25} className="size-5 shrink-0 text-inchiostro transition-transform group-hover:translate-x-1" />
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
