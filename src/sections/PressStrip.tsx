import { Reveal } from '../components/Reveal'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

/** Each outlet gets its own typographic treatment, all in one muted ink. */
const wordmarkStyles = [
  'font-serif text-xl md:text-2xl font-medium uppercase tracking-[0.32em]',
  'font-serif text-2xl md:text-[1.7rem] italic',
  'font-sans text-[13px] md:text-sm font-semibold uppercase tracking-[0.34em]',
  'font-serif text-xl md:text-2xl font-normal uppercase tracking-[0.14em]',
]

/**
 * Sand credibility band under the Home hero.
 * Shows real press wordmarks when `site.showPressStrip` is true;
 * otherwise four editorial trust markers between hairline magazine rules.
 */
export function PressStrip() {
  const { t } = useLanguage()
  const showPress = site.showPressStrip
  const block = showPress ? t.home.press : t.home.highlights
  const items = showPress ? t.home.press.outlets : t.home.highlights.items

  return (
    <section id="press" aria-label={block.eyebrow} className="bg-sand">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-14">
        <div className="grid items-center gap-8 border-y border-charcoal/15 py-7 lg:grid-cols-12 lg:gap-0 lg:py-0">
          <Reveal className="lg:col-span-3 lg:py-9">
            <p className="eyebrow text-terracotta">{block.eyebrow}</p>
          </Reveal>
          <ul className="grid grid-cols-2 gap-y-6 lg:col-span-9 lg:grid-cols-4 lg:gap-y-0">
            {items.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 90}
                className={`flex items-baseline gap-3 border-hairline pr-4 lg:h-full lg:items-center lg:border-l lg:px-7 lg:py-9 ${
                  i % 2 === 1 ? 'border-l pl-5 lg:pl-7' : ''
                } ${showPress ? `text-charcoal/60 ${wordmarkStyles[i % wordmarkStyles.length]}` : ''}`}
              >
                {showPress ? (
                  item
                ) : (
                  <>
                    <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[11px] font-semibold uppercase leading-snug tracking-[0.2em] text-charcoal">{item}</span>
                  </>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
