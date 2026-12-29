import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CtaBanner } from '../components/CtaBanner'
import { EASE, ImageReveal, Reveal, VIEWPORT } from '../components/EditorialMotion'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { SectionHeading } from '../components/SectionHeading'
import { routes, site, withFounderName } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()
  const p = t.aboutPage
  useDocumentTitle(p.meta)

  return (
    <>
      {/* Asymmetric split hero */}
      <header className="border-b border-hairline bg-tortora">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
          <nav aria-label={t.ui.breadcrumb} className="animate-rise">
            <ol className="eyebrow flex items-center gap-3 text-tortora-scuro">
              <li>
                <Link to={routes.home} className="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-4 before:content-[''] hover:text-inchiostro">
                  {t.nav.links.home}
                </Link>
              </li>
              <li aria-hidden className="h-px w-5 bg-vino" />
              <li aria-current="page" className="text-inchiostro">
                {t.nav.links.about}
              </li>
            </ol>
          </nav>

          <div className="mt-14 grid items-start gap-16 md:mt-20 lg:grid-cols-12 lg:gap-10">
            <div className="relative mx-auto flex w-full max-w-md gap-5 lg:col-span-5 lg:max-w-none">
              {/* Vertical micro-caption */}
              <p
                aria-hidden
                className="hidden shrink-0 index self-end uppercase tracking-[0.3em] text-tortora-scuro [writing-mode:vertical-rl] sm:block"
                style={{ transform: 'rotate(180deg)' }}
              >
                {t.ui.plannerCaption} · {t.ui.heroRail.coordinates}
              </p>
              <div className="relative flex-1">
                <div aria-hidden className="absolute -bottom-6 -right-6 hidden h-full w-full border border-vino/30 sm:block" />
                <ImageReveal className="relative">
                  <EditorialPlaceholder ratio="4:5" label={p.hero.image} tone="light" slot="about-founder" priority />
                </ImageReveal>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
              <div className="animate-rise" style={{ animationDelay: '220ms' }}>
                <Eyebrow className="text-vino" rule>
                  {p.hero.eyebrow}
                </Eyebrow>
                <h1 className="display-xl mt-7 text-inchiostro">
                  <RichText text={p.hero.title} emClassName="text-vino" />
                </h1>
                <p className="eyebrow mt-6 text-tortora-scuro">{withFounderName(p.hero.role)}</p>
              </div>

              <div className="mt-10 max-w-xl space-y-5 text-tortora-scuro">
                {p.hero.paragraphs.map((para, i) => (
                  <Reveal as="p" key={i} delay={i * 100} className={i === 0 ? 'lead text-inchiostro' : ''}>
                    {para}
                  </Reveal>
                ))}
              </div>

              <Reveal delay={150}>
                {site.founderName && <p className="accent mt-9 text-3xl text-inchiostro">{site.founderName}</p>}
                <dl className="mt-12 grid max-w-xl grid-cols-3 border-y border-inchiostro/15">
                  {p.hero.facts.map((fact) => (
                    <div key={fact.label} className="border-l border-hairline py-6 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="stat text-inchiostro">{fact.value}</dd>
                      <dd className="mt-2 text-[12px] leading-snug text-tortora-scuro">{fact.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* The LoVoglioWeddings Method: architectural timeline */}
      <section className="bg-bosco section-y text-perla">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.method.eyebrow} title={p.method.title} intro={p.method.intro} tone="dark" />
          </Reveal>

          <ol className="relative mt-20 grid md:mt-28 lg:grid-cols-4">
            {/* Rail that draws itself in: horizontal on desktop, vertical on mobile */}
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.8, ease: EASE }}
              className="absolute inset-x-0 top-0 hidden h-px origin-left bg-cipria/60 lg:block"
            />
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.8, ease: EASE }}
              className="absolute bottom-0 left-[4px] top-0 w-px origin-top bg-cipria/40 lg:hidden"
            />
            {p.method.steps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={250 + i * 220} className="relative pb-14 pl-10 lg:pb-0 lg:pl-0 lg:pr-10 lg:pt-14">
                <span aria-hidden className="absolute left-0 top-2 size-[9px] rotate-45 border border-cipria bg-bosco lg:-top-[5px]" />
                <p className="eyebrow text-perla/75">{step.timing}</p>
                <span className="numeral mt-6 block text-5xl text-cipria md:text-6xl">{step.number}</span>
                <h3 className="heading-md mt-6 lg:min-h-[2.3em]">{step.title}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-perla/75">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Studio values: hairline-ruled editorial columns */}
      <section className="bg-calce section-y">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.values.eyebrow} title={p.values.title} intro={p.values.intro} />
          </Reveal>

          <ImageReveal className="mt-16 md:mt-24">
            <div className="md:hidden">
              <EditorialPlaceholder ratio="3:2" label={p.values.image} tone="light" slot="about-values" />
            </div>
            <div className="hidden md:block">
              <EditorialPlaceholder ratio="21:9" label={p.values.image} tone="light" slot="about-values" />
            </div>
          </ImageReveal>

          <ul className="mt-16 grid border-t border-inchiostro/15 md:mt-20 md:grid-cols-3">
            {p.values.items.map((value, i) => (
              <Reveal
                as="li"
                key={value.title}
                delay={i * 120}
                className="border-b border-hairline py-10 md:border-b-0 md:border-l md:px-10 md:py-12 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <span className="index text-tortora-scuro">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="heading-md mt-6 text-inchiostro">{value.title}</h3>
                <p className="mt-4 max-w-xs text-tortora-scuro">{value.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner eyebrow={p.cta.eyebrow} title={p.cta.title} text={p.cta.text} button={p.cta.button} note={p.cta.note} />
    </>
  )
}
