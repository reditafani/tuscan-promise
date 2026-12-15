import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n/LanguageContext'

/** Each outlet gets its own typographic treatment, all in one muted ink. */
const wordmarkStyles = [
  'font-serif text-xl md:text-2xl font-medium uppercase tracking-[0.32em]',
  'font-serif text-2xl md:text-[1.7rem] italic',
  'font-sans text-[13px] md:text-sm font-semibold uppercase tracking-[0.34em]',
  'font-serif text-xl md:text-2xl font-normal uppercase tracking-[0.14em]',
]

export function PressStrip() {
  const { t } = useLanguage()

  return (
    <section id="press" className="border-b border-hairline bg-sand py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="text-center">
          <Eyebrow className="text-taupe">{t.home.press.eyebrow}</Eyebrow>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0">
          {t.home.press.outlets.map((outlet, i) => (
            <Reveal
              as="li"
              key={outlet}
              delay={i * 100}
              className={`flex items-center justify-center px-4 text-center leading-tight text-charcoal/60 transition-colors duration-300 hover:text-charcoal md:border-l md:border-hairline md:first:border-l-0 ${wordmarkStyles[i % wordmarkStyles.length]}`}
            >
              {outlet}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
