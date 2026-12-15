import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { useLanguage } from '../i18n/LanguageContext'

export function Services() {
  const { t } = useLanguage()
  const s = t.services

  return (
    <section id="approach" className="bg-olive py-24 text-alabaster md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="text-gold" rule>
            {s.eyebrow}
          </Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.08] md:text-5xl lg:text-[3.5rem]">
            <RichText text={s.title} emClassName="text-gold" />
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-alabaster/70">{s.intro}</p>
        </Reveal>

        <ol className="mt-16 grid border-t border-alabaster/15 md:mt-20 lg:grid-cols-3">
          {s.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.number}
              delay={i * 140}
              className="group flex flex-col border-b border-alabaster/15 py-12 lg:border-b-0 lg:border-l lg:px-10 lg:py-14 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="font-serif text-6xl leading-none text-gold transition-transform duration-500 group-hover:-translate-y-1 md:text-7xl">
                {item.number}
              </span>
              <h3 className="mt-8 text-[1.9rem] leading-tight">{item.title}</h3>
              <p className="mt-4 text-alabaster/70">{item.text}</p>
              <ul className="mt-8 space-y-3 border-t border-alabaster/10 pt-6">
                {item.features.map((feature) => (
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

        <Reveal className="mt-14 text-center">
          <p className="eyebrow mx-auto max-w-2xl text-alabaster/55">{s.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
