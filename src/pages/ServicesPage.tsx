import { Compass, Languages, Luggage } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Accordion } from '../components/Accordion'
import { CtaBanner } from '../components/CtaBanner'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { ImageReveal, Reveal } from '../components/EditorialMotion'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { TextLink } from '../components/TextLink'
import { routes, site, type CollectionSlug } from '../data/site'
import { serviceImages } from '../data/images'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'

const supportIcons = [Compass, Languages, Luggage]
const SECTION_IDS = ['full-service', 'partial-planning', 'day-management', 'faq']

/** Highlights the jump-bar entry for the band currently under the header. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

export default function ServicesPage() {
  const { t } = useLanguage()
  const p = t.servicesPage
  useDocumentTitle(p.meta)
  const active = useActiveSection(SECTION_IDS)

  const jumps = [
    ...p.tiers.map((tier) => ({ id: tier.slug, number: tier.number, label: tier.title })),
    { id: 'faq', number: t.ui.faqShort, label: '' },
  ]

  return (
    <>
      <PageHeader eyebrow={p.header.eyebrow} title={p.header.title} intro={p.header.intro}>
        <ImageReveal className="mt-14 md:mt-20">
          <EditorialPlaceholder ratio="16:9" label={p.header.image} tone="light" slot="services-hero-terrace" priority />
        </ImageReveal>
      </PageHeader>

      {/* Sticky jump bar */}
      <nav aria-label={t.ui.onThisPage} className="sticky top-[68px] z-30 border-b border-hairline bg-calce/95 backdrop-blur-md lg:top-[76px]">
        <div className="mx-auto flex max-w-7xl items-center gap-10 overflow-x-auto px-6 [scrollbar-width:none] md:px-10">
          <p className="eyebrow hidden shrink-0 text-tortora-scuro md:block">{t.ui.onThisPage}</p>
          <ul className="flex shrink-0 items-center gap-7 md:gap-10">
            {jumps.map((jump) => {
              const on = active === jump.id
              return (
                <li key={jump.id}>
                  <a
                    href={`#${jump.id}`}
                    aria-current={on ? 'true' : undefined}
                    className={`label-caps group relative flex items-baseline gap-2.5 py-4 transition-colors ${
                      on ? 'text-inchiostro' : 'text-tortora-scuro hover:text-inchiostro'
                    }`}
                  >
                    <span className="lining-nums tabular-nums text-tortora-scuro">{jump.number}</span>
                    {jump.label && <span className="hidden whitespace-nowrap sm:inline">{jump.label}</span>}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 bottom-0 h-px origin-left bg-vino transition-transform duration-500 ${
                        on ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>

      {/* Planning collections: full-width alternating bands */}
      <section className="bg-calce pt-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.tiersIntro.eyebrow} title={p.tiersIntro.title} intro={p.tiersIntro.text} />
          </Reveal>
        </div>

        <div className="mt-20 md:mt-28">
          {p.tiers.map((tier, i) => {
            const flip = i % 2 === 1
            const fee = site.startingFees[tier.slug as CollectionSlug]
            return (
              <article
                key={tier.slug}
                id={tier.slug}
                className={`scroll-mt-36 border-t border-hairline py-20 md:py-28 ${flip ? 'bg-tortora' : 'bg-calce'}`}
              >
                <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
                  <div className={`mx-auto w-full max-w-md lg:sticky lg:top-40 lg:col-span-5 lg:max-w-none ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}>
                    <ImageReveal from={flip ? 'right' : 'left'}>
                      <EditorialPlaceholder ratio="4:5" label={tier.image} tone="light" slot={serviceImages[tier.slug]} />
                    </ImageReveal>
                  </div>

                  <div className={`lg:col-span-6 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
                    <Reveal>
                      <p className="flex items-center gap-5">
                        <span className="numeral text-5xl text-vino md:text-6xl">{tier.number}</span>
                        <span aria-hidden className="h-px flex-1 bg-hairline" />
                      </p>
                      <h2 className="display-md mt-8 text-inchiostro">{tier.title}</h2>
                      <p className="mt-6 text-tortora-scuro">{tier.overview}</p>
                    </Reveal>

                    <Reveal delay={100} className="mt-12 grid gap-10 border-t border-inchiostro/15 pt-10 sm:grid-cols-2 sm:gap-8">
                      <div>
                        <p className="eyebrow text-vino">{p.labels.idealFor}</p>
                        <ul className="mt-5 space-y-3">
                          {tier.idealFor.map((item) => (
                            <li key={item} className="accent text-inchiostro">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="eyebrow text-vino">{p.labels.deliverables}</p>
                        <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
                          {tier.deliverables.map((item) => (
                            <li key={item} className="py-2.5 text-[14px] leading-relaxed text-inchiostro/85">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    {/* Investment: a ruled line, not a box. */}
                    <Reveal delay={160} className="mt-12 flex flex-col gap-6 border-y border-inchiostro/15 py-7 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="eyebrow text-tortora-scuro">{p.labels.investment}</p>
                        {fee ? (
                          <>
                            <p className="heading-md mt-2 text-inchiostro">
                              {p.labels.from} {fee}
                            </p>
                            <p className="mt-1 text-[12px] text-tortora-scuro">{p.labels.feeNote}</p>
                          </>
                        ) : (
                          <>
                            <p className="heading-md mt-2 italic text-inchiostro">{p.labels.proposal}</p>
                            <p className="mt-1 max-w-xs text-[12px] leading-relaxed text-tortora-scuro">{p.labels.proposalNote}</p>
                          </>
                        )}
                      </div>
                      <TextLink to={`${routes.inquire}?service=${tier.slug}`} className="shrink-0">
                        {p.labels.cta}
                      </TextLink>
                    </Reveal>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Destination support */}
      <section className="section-y bg-bosco text-perla">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.support.eyebrow} title={p.support.title} intro={p.support.intro} tone="dark" />
          </Reveal>
          <ul className="mt-16 grid border-t border-perla/15 md:mt-20 lg:grid-cols-3">
            {p.support.items.map((item, i) => {
              const Icon = supportIcons[i % supportIcons.length]
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 120}
                  className="flex flex-col border-b border-perla/15 py-12 lg:border-b-0 lg:border-l lg:px-10 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                >
                  <Icon aria-hidden strokeWidth={1} className="size-6 text-cipria" />
                  <h3 className="heading-md mt-8 lg:min-h-[2.3em]">{item.title}</h3>
                  <p className="mt-4 text-perla/75 lg:mb-8">{item.text}</p>
                  <ul className="mt-6 divide-y divide-perla/10 border-t border-perla/10 lg:mt-auto lg:pt-0">
                    {item.points.map((point) => (
                      <li key={point} className="py-2.5 text-[14px] text-perla/85">
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-y scroll-mt-36 bg-calce">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:sticky lg:top-44 lg:col-span-4 lg:self-start">
            <SectionHeading eyebrow={p.faq.eyebrow} title={p.faq.title} intro={p.faq.intro} align="left" />
            <p className="accent mt-10 text-lg text-inchiostro">{p.faq.moreText}</p>
            <div className="mt-4">
              <TextLink to={routes.inquire}>{p.faq.moreCta}</TextLink>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
            <Accordion items={p.faq.items} />
          </Reveal>
        </div>
      </section>

      <CtaBanner eyebrow={p.cta.eyebrow} title={p.cta.title} text={p.cta.text} button={p.cta.button} note={p.cta.note} />
    </>
  )
}
