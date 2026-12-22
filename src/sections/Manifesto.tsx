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
    <section className="bg-calce section-y">
      <div className="mx-auto grid max-w-7xl gap-20 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-md self-start lg:sticky lg:top-28 lg:col-span-5 lg:mb-16 lg:max-w-none">
          <ImageReveal>
            <EditorialPlaceholder ratio="4:5" label={m.image} tone="light" slot="manifesto" />
          </ImageReveal>

          {/* Offset detail crop with a hairline caption (desktop). */}
          <Reveal delay={350} className="absolute -bottom-16 -right-14 hidden w-[44%] lg:block xl:-right-20">
            <div className="border border-calce bg-calce p-2">
              <EditorialPlaceholder ratio="4:5" label={m.image} tone="light" slot="service-partial" />
            </div>
            <p className="accent mt-3 flex items-center gap-3 text-[13.5px] text-tortora-scuro">
              <span aria-hidden className="h-px w-6 bg-vino" />
              {m.signature}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10 xl:col-span-5 xl:col-start-8">
          <Reveal>
            <Eyebrow className="text-vino" rule>
              {m.eyebrow}
            </Eyebrow>
            <h2 className="display-lg mt-7 text-inchiostro">
              <RichText text={m.title} emClassName="text-vino" />
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="lead mt-10 text-inchiostro">{m.paragraphs[0]}</p>
          </Reveal>
          <div className="mt-7 space-y-5 text-tortora-scuro">
            {m.paragraphs.slice(1).map((p, i) => (
              <Reveal as="p" key={i} delay={180 + i * 100}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <p className="accent mt-10 text-xl text-inchiostro lg:hidden">— {m.signature}</p>
            <ul className="mt-12 border-t border-inchiostro/15">
              {m.pillars.map((pillar, i) => (
                <li key={pillar.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-hairline py-5 sm:grid-cols-[2.5rem_1.15fr_1fr]">
                  <span className="index pt-1 text-tortora-scuro">{String(i + 1).padStart(2, '0')}</span>
                  <p className="heading-sm text-inchiostro">{pillar.title}</p>
                  <p className="meta col-start-2 mt-1 text-tortora-scuro sm:col-start-3 sm:mt-0">{pillar.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
