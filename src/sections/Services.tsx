import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { TextLink } from '../components/TextLink'
import { routes } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/** Home overview of the three planning collections: sticky heading, ledger rows. */
export function Services() {
  const { t } = useLanguage()
  const s = t.home.services
  const tiers = t.servicesPage.tiers

  return (
    <section id="approach" className="bg-bosco section-y text-perla">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow className="text-cipria" rule>
              {s.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7">
              <RichText text={s.title} emClassName="text-cipria" />
            </h2>
            <p className="mt-7 text-perla/75">{s.intro}</p>
            <p className="accent mt-8 border-l border-cipria/50 pl-5 text-perla/80">{s.note}</p>
            <div className="mt-10">
              <TextLink to={routes.services} tone="light">
                {s.cta}
              </TextLink>
            </div>
          </Reveal>
        </div>

        <ol className="border-t border-perla/15 lg:col-span-7 lg:col-start-6">
          {tiers.map((item, i) => (
            <Reveal as="li" key={item.number} delay={i * 120} className="border-b border-perla/15">
              <Link
                to={`${routes.services}#${item.slug}`}
                className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] gap-x-4 py-10 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-5 transition-colors duration-500 hover:bg-perla/[0.025] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accento md:grid-cols-[5rem_minmax(0,1fr)_auto] md:py-12"
              >
                <span className="numeral text-3xl text-cipria md:text-4xl">{item.number}</span>
                <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                  <h3 className="heading-md">{item.title}</h3>
                  <p className="mt-3 max-w-lg text-[14px] text-perla/75">{item.summary}</p>
                  <p className="label-caps mt-5 leading-loose text-perla/80">
                    {item.highlights.join('  ·  ')}
                  </p>
                  <p className="accent mt-4 text-cipria">{item.ideal}</p>
                </div>
                <span className="flex size-10 items-center sm:size-11 justify-center border border-perla/20 transition-colors duration-500 group-hover:border-cipria group-hover:bg-cipria group-hover:text-bosco">
                  <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
