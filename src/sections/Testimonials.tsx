import { Quote } from 'lucide-react'
import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { useLanguage } from '../i18n/LanguageContext'

export function Testimonials() {
  const { t } = useLanguage()
  const r = t.home.testimonials

  return (
    <section className="bg-alabaster py-24 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="text-center">
          <Eyebrow className="text-terracotta" rule>
            {r.eyebrow}
          </Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.08] text-charcoal md:text-5xl lg:text-[3.5rem]">
            <RichText text={r.title} emClassName="text-terracotta" />
          </h2>
        </Reveal>

        <div className="mt-16 grid md:mt-20 md:grid-cols-2">
          {r.items.map((item, i) => (
            <Reveal
              key={item.couple}
              delay={i * 160}
              className="flex flex-col border-hairline py-10 first:pt-0 md:px-12 md:py-0 md:first:border-r md:first:pl-0 md:last:pr-0 lg:px-16 [&+&]:border-t md:[&+&]:border-t-0"
            >
              <figure className="flex h-full flex-col">
                <Quote aria-hidden strokeWidth={1} className="size-9 text-gold" />
                <blockquote className="mt-6 flex-1 font-serif text-[1.55rem] leading-[1.4] text-charcoal md:text-[1.75rem]">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span aria-hidden className="h-px w-10 bg-terracotta" />
                  <span>
                    <span className="eyebrow block text-charcoal">{item.couple}</span>
                    <span className="block text-[13px] text-taupe">
                      {item.location} · <span className="font-serif text-[15px] italic">{item.detail}</span>
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
