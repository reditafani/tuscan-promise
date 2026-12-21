import { Compass, Languages, Luggage } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { CtaBanner } from '../components/CtaBanner'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { routes, site, type CollectionSlug } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { serviceImages } from '../data/images'

const supportIcons = [Compass, Languages, Luggage]

export default function ServicesPage() {
  const { t } = useLanguage()
  const p = t.servicesPage
  useDocumentTitle(p.meta)

  return (
    <>
      <PageHeader eyebrow={p.header.eyebrow} title={p.header.title} intro={p.header.intro}>
        <Reveal className="mt-14 md:mt-20">
          <EditorialPlaceholder ratio="16:9" label={p.header.image} tone="stone" slot="services-hero" priority />
        </Reveal>
      </PageHeader>

      {/* Planning collections */}
      <section className="bg-alabaster py-24 md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.tiersIntro.eyebrow} title={p.tiersIntro.title} intro={p.tiersIntro.text} />
          </Reveal>

          <div className="mt-20 space-y-24 md:mt-24 lg:space-y-32">
            {p.tiers.map((tier, i) => {
              const flip = i % 2 === 1
              return (
                <article
                  key={tier.slug}
                  id={tier.slug}
                  className="grid items-start gap-12 border-t border-hairline pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16"
                >
                  <Reveal
                    className={`relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none ${
                      flip ? 'lg:order-2 lg:col-start-8' : ''
                    }`}
                  >
                    <EditorialPlaceholder ratio="4:5" label={tier.image} tone="stone" slot={serviceImages[tier.slug]} />
                  </Reveal>

                  <div className={`lg:col-span-6 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}>
                    <Reveal>
                      <span className="font-serif text-6xl leading-none text-gold md:text-7xl">{tier.number}</span>
                      <h2 className="mt-6 text-4xl leading-[1.08] text-charcoal md:text-5xl">{tier.title}</h2>
                      <p className="mt-6 text-taupe">{tier.overview}</p>
                    </Reveal>

                    <Reveal delay={100} className="mt-10 grid gap-10 border-t border-hairline pt-10 sm:grid-cols-2 sm:gap-8">
                      <div>
                        <p className="eyebrow text-terracotta">{p.labels.idealFor}</p>
                        <ul className="mt-4 space-y-3">
                          {tier.idealFor.map((item) => (
                            <li key={item} className="font-serif text-lg italic leading-snug text-charcoal">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="eyebrow text-terracotta">{p.labels.deliverables}</p>
                        <ul className="mt-4 space-y-3">
                          {tier.deliverables.map((item) => (
                            <li key={item} className="flex items-baseline gap-3 text-[14px] leading-relaxed text-charcoal/85">
                              <span aria-hidden className="h-px w-3 shrink-0 translate-y-[-4px] bg-gold" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    <Reveal
                      delay={160}
                      className="mt-10 flex flex-col gap-6 border border-hairline bg-sand/60 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8"
                    >
                      <div>
                        <p className="eyebrow text-taupe">{p.labels.investment}</p>
                        {site.startingFees[tier.slug as CollectionSlug] ? (
                          <>
                            <p className="mt-2 font-serif text-3xl text-charcoal">
                              {p.labels.from} {site.startingFees[tier.slug as CollectionSlug]}
                            </p>
                            <p className="mt-1 text-[12px] text-taupe">{p.labels.feeNote}</p>
                          </>
                        ) : (
                          <>
                            <p className="mt-2 font-serif text-3xl text-charcoal">{p.labels.proposal}</p>
                            <p className="mt-1 max-w-xs text-[12px] leading-relaxed text-taupe">{p.labels.proposalNote}</p>
                          </>
                        )}
                      </div>
                      <Button to={`${routes.inquire}?service=${tier.slug}`} variant="ghost-dark" size="sm" arrow>
                        {p.labels.cta}
                      </Button>
                    </Reveal>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Destination support */}
      <section className="bg-olive py-24 text-alabaster md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.support.eyebrow} title={p.support.title} intro={p.support.intro} tone="dark" />
          </Reveal>
          <ul className="mt-16 grid border-t border-alabaster/15 md:mt-20 lg:grid-cols-3">
            {p.support.items.map((item, i) => {
              const Icon = supportIcons[i % supportIcons.length]
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={i * 120}
                  className="border-b border-alabaster/15 py-12 lg:border-b-0 lg:border-l lg:px-10 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
                >
                  <span className="flex size-12 items-center justify-center border border-gold/40 text-gold">
                    <Icon aria-hidden strokeWidth={1} className="size-6" />
                  </span>
                  <h3 className="mt-8 text-[1.9rem] leading-tight">{item.title}</h3>
                  <p className="mt-4 text-alabaster/70">{item.text}</p>
                  <ul className="mt-6 space-y-2 border-t border-alabaster/10 pt-5">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-baseline gap-3 text-[14px] text-alabaster/85">
                        <span aria-hidden className="h-px w-4 shrink-0 translate-y-[-3px] bg-gold" />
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
      <section className="bg-alabaster py-24 md:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <SectionHeading eyebrow={p.faq.eyebrow} title={p.faq.title} intro={p.faq.intro} align="left" />
            <p className="mt-10 font-serif text-xl italic text-charcoal">{p.faq.moreText}</p>
            <Link
              to={routes.inquire}
              className="eyebrow mt-3 inline-block text-terracotta underline decoration-gold underline-offset-[6px] hover:text-terracotta-dark"
            >
              {p.faq.moreCta}
            </Link>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
            <Accordion items={p.faq.items} />
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow={p.cta.eyebrow}
        title={p.cta.title}
        text={p.cta.text}
        button={p.cta.button}
        note={p.cta.note}
      />
    </>
  )
}
