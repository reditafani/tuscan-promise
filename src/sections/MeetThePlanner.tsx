import { Button } from '../components/Button'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { routes, site, withFounderName } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export function MeetThePlanner() {
  const { t } = useLanguage()
  const p = t.home.planner

  return (
    <section className="border-t border-hairline bg-sand py-24 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div aria-hidden className="absolute -left-5 -top-5 hidden h-full w-full border border-terracotta/40 sm:block" />
          <EditorialPlaceholder ratio="4:5" label={p.image} tone="stone" className="relative" slot="about-founder" />
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Eyebrow className="text-terracotta" rule>
              {p.eyebrow}
            </Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.08] text-charcoal md:text-5xl lg:text-[3.5rem]">
              <RichText text={p.title} emClassName="text-terracotta" />
            </h2>
            <p className="eyebrow mt-4 text-taupe">{withFounderName(p.role)}</p>
          </Reveal>

          <div className="mt-8 max-w-xl space-y-5 text-taupe">
            {p.paragraphs.map((para, i) => (
              <Reveal as="p" key={i} delay={i * 120}>
                {para}
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <dl className="mt-10 grid max-w-xl grid-cols-3 border-y border-hairline">
              {p.facts.map((fact) => (
                <div key={fact.label} className="border-l border-hairline py-6 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="font-serif text-3xl leading-none text-charcoal md:text-4xl">{fact.value}</dd>
                  <dd className="mt-2 text-[12px] leading-snug text-taupe">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={260} className="mt-10 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            {site.founderName && <p className="font-serif text-4xl italic text-charcoal">{site.founderName}</p>}
            <Button to={routes.about} variant="ghost-dark">
              {p.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
