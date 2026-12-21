import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { ImageReveal, Reveal } from '../components/EditorialMotion'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { useLanguage } from '../i18n/LanguageContext'

/** Asymmetric spread: tall photo with an offset detail crop, copy set in generous air. */
export function Manifesto() {
  const { t } = useLanguage()
  const m = t.home.manifesto

  return (
    <section className="bg-alabaster py-24 md:py-32 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-20 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-md self-start lg:col-span-5 lg:max-w-none">
          <ImageReveal>
            <EditorialPlaceholder ratio="4:5" label={m.image} tone="stone" slot="manifesto" />
          </ImageReveal>

          {/* Offset detail crop with a hairline caption (desktop). */}
          <Reveal delay={350} className="absolute -bottom-16 -right-14 hidden w-[44%] lg:block xl:-right-20">
            <div className="border border-alabaster bg-alabaster p-2">
              <EditorialPlaceholder ratio="4:5" label={m.image} tone="stone" slot="service-partial" />
            </div>
            <p className="mt-3 flex items-center gap-3 font-serif text-[15px] italic text-taupe">
              <span aria-hidden className="h-px w-6 bg-gold" />
              {m.signature}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10 xl:col-span-5 xl:col-start-8">
          <Reveal>
            <Eyebrow className="text-terracotta" rule>
              {m.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7 text-charcoal">
              <RichText text={m.title} emClassName="text-terracotta" />
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-10 font-serif text-[1.45rem] leading-[1.45] text-charcoal md:text-[1.6rem]">{m.paragraphs[0]}</p>
          </Reveal>
          <div className="mt-7 space-y-5 text-taupe">
            {m.paragraphs.slice(1).map((p, i) => (
              <Reveal as="p" key={i} delay={180 + i * 100}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <p className="mt-10 font-serif text-2xl italic text-charcoal lg:hidden">— {m.signature}</p>
            <ul className="mt-12 border-t border-charcoal/15">
              {m.pillars.map((pillar, i) => (
                <li key={pillar.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-hairline py-5 sm:grid-cols-[2.5rem_1fr_1.2fr]">
                  <span className="pt-1 text-[10px] font-medium tracking-[0.2em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <p className="font-serif text-xl leading-tight text-charcoal">{pillar.title}</p>
                  <p className="col-start-2 mt-1 text-[13px] leading-relaxed text-taupe sm:col-start-3 sm:mt-0">{pillar.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
