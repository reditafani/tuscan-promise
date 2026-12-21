import { Eye, HeartHandshake, Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CtaBanner } from '../components/CtaBanner'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { SectionHeading } from '../components/SectionHeading'
import { routes, site, withFounderName } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'

const valueIcons = [Eye, Sprout, HeartHandshake]

export default function AboutPage() {
  const { t } = useLanguage()
  const p = t.aboutPage
  useDocumentTitle(p.meta)

  return (
    <>
      {/* Split editorial hero */}
      <header className="border-b border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
          <nav aria-label="Breadcrumb" className="animate-rise">
            <ol className="eyebrow flex items-center gap-3 text-taupe">
              <li>
                <Link to={routes.home} className="transition-colors hover:text-charcoal">
                  {t.nav.links.home}
                </Link>
              </li>
              <li aria-hidden className="h-px w-5 bg-gold" />
              <li aria-current="page" className="text-charcoal">
                {t.nav.links.about}
              </li>
            </ol>
          </nav>

          <div className="mt-12 grid items-center gap-16 md:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="animate-rise relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" style={{ animationDelay: '120ms' }}>
              <div aria-hidden className="absolute -bottom-5 -right-5 hidden h-full w-full border border-terracotta/40 sm:block" />
              <EditorialPlaceholder ratio="4:5" label={p.hero.image} tone="stone" className="relative" slot="about-founder" priority />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="animate-rise" style={{ animationDelay: '220ms' }}>
                <Eyebrow className="text-terracotta" rule>
                  {p.hero.eyebrow}
                </Eyebrow>
                <h1 className="mt-6 text-[2.75rem] leading-[1.04] text-charcoal sm:text-6xl lg:text-[4.25rem]">
                  <RichText text={p.hero.title} emClassName="text-terracotta" />
                </h1>
                <p className="eyebrow mt-5 text-taupe">{withFounderName(p.hero.role)}</p>
              </div>

              <div className="mt-9 max-w-xl space-y-5 text-taupe">
                {p.hero.paragraphs.map((para, i) => (
                  <Reveal as="p" key={i} delay={i * 100} className={i === 0 ? 'font-serif text-[1.45rem] leading-snug text-charcoal' : ''}>
                    {para}
                  </Reveal>
                ))}
              </div>

              <Reveal delay={150}>
                {site.founderName && <p className="mt-9 font-serif text-4xl italic text-charcoal">{site.founderName}</p>}
                <dl className="mt-10 grid max-w-xl grid-cols-3 border-y border-hairline">
                  {p.hero.facts.map((fact) => (
                    <div key={fact.label} className="border-l border-hairline py-6 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="font-serif text-3xl leading-none text-charcoal md:text-4xl">{fact.value}</dd>
                      <dd className="mt-2 text-[12px] leading-snug text-taupe">{fact.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </header>

      {/* The Tuscan Promise Method */}
      <section className="bg-olive py-24 text-alabaster md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.method.eyebrow} title={p.method.title} intro={p.method.intro} tone="dark" />
          </Reveal>

          <ol className="relative mt-16 grid gap-0 md:mt-24 md:grid-cols-2 lg:grid-cols-4">
            {/* Horizontal rail with step markers (desktop) */}
            <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-alabaster/20 lg:block" />
            {p.method.steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.number}
                delay={i * 140}
                className="relative border-t border-alabaster/15 py-10 md:pr-8 lg:border-t-0 lg:pt-14 lg:pr-10"
              >
                <span aria-hidden className="absolute -top-[5px] left-0 hidden size-[9px] rotate-45 border border-gold bg-olive lg:block" />
                <p className="eyebrow text-alabaster/50">{step.timing}</p>
                <span className="mt-6 block font-serif text-6xl leading-none text-gold md:text-7xl">{step.number}</span>
                <h3 className="mt-6 text-[1.75rem] leading-tight">{step.title}</h3>
                <p className="mt-4 text-[14px] leading-relaxed text-alabaster/70">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Studio values */}
      <section className="bg-alabaster py-24 md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <SectionHeading eyebrow={p.values.eyebrow} title={p.values.title} intro={p.values.intro} />
          </Reveal>

          <Reveal className="mt-16 md:mt-20">
            <EditorialPlaceholder ratio="16:9" label={p.values.image} tone="stone" slot="about-values" />
          </Reveal>

          <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-0">
            {p.values.items.map((value, i) => {
              const Icon = valueIcons[i % valueIcons.length]
              return (
                <Reveal
                  as="li"
                  key={value.title}
                  delay={i * 120}
                  className="text-center md:border-l md:border-hairline md:px-10 md:first:border-l-0"
                >
                  <span className="mx-auto flex size-14 items-center justify-center border border-hairline text-terracotta">
                    <Icon aria-hidden strokeWidth={1} className="size-6" />
                  </span>
                  <h3 className="mt-7 text-[1.9rem] leading-tight text-charcoal">{value.title}</h3>
                  <p className="mx-auto mt-4 max-w-xs text-taupe">{value.text}</p>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      <CtaBanner eyebrow={p.cta.eyebrow} title={p.cta.title} text={p.cta.text} button={p.cta.button} note={p.cta.note} />
    </>
  )
}
