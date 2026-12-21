import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { useLanguage } from '../i18n/LanguageContext'

export function Manifesto() {
  const { t } = useLanguage()
  const m = t.home.manifesto

  return (
    <section className="bg-alabaster py-24 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div aria-hidden className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold/50 sm:block" />
          <EditorialPlaceholder ratio="4:5" label={m.image} tone="stone" className="relative" slot="manifesto" />
        </Reveal>

        <div className="text-center lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Eyebrow className="text-terracotta" rule>
              {m.eyebrow}
            </Eyebrow>
            <h2 className="mt-6 text-4xl leading-[1.08] text-charcoal md:text-5xl lg:text-[3.5rem]">
              <RichText text={m.title} emClassName="text-terracotta" />
            </h2>
          </Reveal>

          <div className="mx-auto mt-9 max-w-xl space-y-5 text-taupe">
            {m.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 120}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <p className="mt-8 font-serif text-2xl italic text-charcoal">— {m.signature}</p>
          </Reveal>

          <Reveal delay={250}>
            <ul className="mt-12 grid gap-8 border-t border-hairline pt-10 sm:grid-cols-3 sm:gap-6">
              {m.pillars.map((pillar) => (
                <li key={pillar.title}>
                  <p className="font-serif text-xl leading-tight text-charcoal">{pillar.title}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-taupe">{pillar.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
