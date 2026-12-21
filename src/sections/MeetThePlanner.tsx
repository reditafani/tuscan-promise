import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { ImageReveal, Reveal } from '../components/EditorialMotion'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { TextLink } from '../components/TextLink'
import { routes, site, withFounderName } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/** Off-centre spread: framed portrait with a detached hairline accent, calm bio, underline link. */
export function MeetThePlanner() {
  const { t } = useLanguage()
  const p = t.home.planner

  return (
    <section className="border-t border-hairline bg-sand py-24 md:py-32 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <figure className="relative mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-2 lg:max-w-none">
          <div aria-hidden className="absolute -right-6 -top-6 hidden h-full w-full border border-gold/50 sm:block" />
          <ImageReveal className="relative">
            <EditorialPlaceholder ratio="4:5" label={p.image} tone="stone" slot="about-founder" />
          </ImageReveal>
          <figcaption className="mt-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-taupe">
            <span aria-hidden className="h-px w-8 bg-gold" />
            {t.ui.plannerCaption}
          </figcaption>
        </figure>

        <div className="lg:col-span-5 lg:col-start-7">
          <Reveal>
            <Eyebrow className="text-terracotta" rule>
              {p.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7 text-charcoal">
              <RichText text={p.title} emClassName="text-terracotta" />
            </h2>
            <p className="eyebrow mt-5 text-taupe">{withFounderName(p.role)}</p>
          </Reveal>

          <div className="mt-9 space-y-5 text-taupe">
            {p.paragraphs.map((para, i) => (
              <Reveal as="p" key={i} delay={i * 120}>
                {para}
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-3 border-y border-charcoal/15">
              {p.facts.map((fact) => (
                <div key={fact.label} className="border-l border-hairline py-6 pl-4 first:border-l-0 first:pl-0 sm:pl-6">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="font-serif text-2xl leading-none text-charcoal md:text-3xl">{fact.value}</dd>
                  <dd className="mt-2 text-[12px] leading-snug text-taupe">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={260} className="mt-10 flex flex-wrap items-center justify-between gap-8">
            {site.founderName && <p className="font-serif text-4xl italic text-charcoal">{site.founderName}</p>}
            <TextLink to={routes.about}>{p.cta}</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
