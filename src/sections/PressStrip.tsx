import { CalendarRange, Languages, MapPin, Sprout } from 'lucide-react'
import { Eyebrow } from '../components/Eyebrow'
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

const highlightIcons = [MapPin, Languages, CalendarRange, Sprout]

const itemClass =
  'flex items-center justify-center px-4 text-center leading-tight md:border-l md:border-hairline md:first:border-l-0'

/**
 * Sand credibility band under the Home hero.
 * Shows real press wordmarks when `site.showPressStrip` is true;
 * otherwise four editorial trust markers in the same geometry.
 */
export function PressStrip() {
  const { t } = useLanguage()
  const showPress = site.showPressStrip
  const block = showPress ? t.home.press : t.home.highlights
  const items = showPress ? t.home.press.outlets : t.home.highlights.items

  return (
    <section id="press" className="border-b border-hairline bg-sand py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="text-center">
          <Eyebrow className="text-taupe">{block.eyebrow}</Eyebrow>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
          {items.map((item, i) => {
            if (showPress) {
              return (
                <Reveal
                  as="li"
                  key={item}
                  delay={i * 100}
                  className={`${itemClass} text-charcoal/60 transition-colors duration-300 hover:text-charcoal ${wordmarkStyles[i % wordmarkStyles.length]}`}
                >
                  {item}
                </Reveal>
              )
            }
            const Icon = highlightIcons[i % highlightIcons.length]
            return (
              <Reveal as="li" key={item} delay={i * 100} className={`${itemClass} flex-col gap-3 text-charcoal`}>
                <Icon aria-hidden strokeWidth={1} className="size-5 text-terracotta" />
                <span className="max-w-[14ch] font-serif text-xl md:text-[1.4rem]">{item}</span>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
