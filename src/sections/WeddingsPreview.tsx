import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { Button } from '../components/Button'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { routes, weddingHref } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'
import { weddingImages } from '../data/images'

const stagger = ['', 'md:mt-24', 'md:mt-12']

/** Home preview of the weddings flagged `featured` in the portfolio copy. */
export function WeddingsPreview() {
  const { t } = useLanguage()
  const w = t.home.weddings
  const featured = t.portfolioPage.weddings.filter((wedding) => wedding.featured).slice(0, 3)

  return (
    <section className="border-y border-hairline bg-sand py-24 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <SectionHeading eyebrow={w.eyebrow} title={w.title} align="left" />
          </Reveal>
          <Reveal delay={120} className="md:col-span-5">
            <p className="text-taupe md:border-l md:border-hairline md:pl-8">{w.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-14 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-12">
          {featured.map((card, i) => (
            <Reveal as="li" key={card.slug} delay={i * 140} className={stagger[i % stagger.length]}>
              <Link to={weddingHref(card.slug)} className="group block focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-gold">
                <div className="transition-transform duration-700 ease-out group-hover:-translate-y-1">
                  <EditorialPlaceholder ratio="4:5" label={card.image} tone="stone" slot={weddingImages[card.slug]?.cover} />
                </div>
                <div className="mt-6 border-t border-hairline pt-5">
                  <p className="eyebrow flex items-center gap-2 text-terracotta">
                    <MapPin aria-hidden strokeWidth={1.25} className="size-3.5" />
                    {card.location}
                  </p>
                  <h3 className="mt-3 text-[1.75rem] leading-tight text-charcoal transition-colors group-hover:text-terracotta">
                    {card.venue}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-taupe">{card.couple}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-hairline bg-alabaster/50 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-taupe"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-16 text-center md:mt-20">
          <Button to={routes.portfolio} variant="ghost-dark">
            {w.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
