import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { routes } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/** Home overview of the three planning collections (detail lives on /services). */
export function Services() {
  const { t } = useLanguage()
  const s = t.home.services
  const tiers = t.servicesPage.tiers

  return (
    <section id="approach" className="bg-olive py-24 text-alabaster md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow={s.eyebrow} title={s.title} intro={s.intro} tone="dark" />
        </Reveal>

        <ol className="mt-16 grid border-t border-alabaster/15 md:mt-20 lg:grid-cols-3">
          {tiers.map((item, i) => (
            <Reveal
              as="li"
              key={item.number}
              delay={i * 140}
              className="group flex flex-col border-b border-alabaster/15 py-12 lg:border-b-0 lg:border-l lg:px-10 lg:py-14 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-serif text-6xl leading-none text-gold transition-transform duration-500 group-hover:-translate-y-1 md:text-7xl">
                {item.number}
              </span>
              <h3 className="mt-8 text-[1.9rem] leading-tight">
                <Link to={`${routes.services}#${item.slug}`} className="transition-colors hover:text-gold">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-4 text-alabaster/70">{item.summary}</p>
              <ul className="mt-8 space-y-3 border-t border-alabaster/10 pt-6">
                {item.highlights.map((feature) => (
                  <li key={feature} className="flex items-baseline gap-3 text-[14px] text-alabaster/85">
                    <span aria-hidden className="h-px w-4 shrink-0 translate-y-[-3px] bg-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-8 font-serif text-lg italic text-gold/90">{item.ideal}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 flex flex-col items-center gap-8 text-center">
          <p className="eyebrow mx-auto max-w-2xl text-alabaster/55">{s.note}</p>
          <Button to={routes.services} variant="ghost-light">
            {s.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
