import { CalendarHeart } from 'lucide-react'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { Reveal } from '../components/Reveal'
import { RichText } from '../components/RichText'
import { site } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

export function ClosingCta() {
  const { t } = useLanguage()
  const c = t.closing

  return (
    <section id="inquire" className="relative overflow-hidden bg-espresso py-24 text-alabaster md:py-32 lg:py-36">
      {/* Fine architectural frame */}
      <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold/20 md:inset-8" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(196,154,91,0.12),transparent_70%)]"
      />

      <Reveal className="relative mx-auto max-w-3xl px-8 text-center md:px-10">
        <span aria-hidden className="mx-auto mb-8 block h-14 w-px bg-gold/60" />
        <Eyebrow className="text-gold">{c.eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[2.6rem] leading-[1.05] md:text-6xl lg:text-7xl">
          <RichText text={c.title} emClassName="text-gold" />
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-alabaster/75">{c.text}</p>
        <div className="mt-11">
          <Button href={site.inquiryHref}>{c.cta}</Button>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-[13px] text-alabaster/60">
          <CalendarHeart aria-hidden strokeWidth={1.25} className="size-4 text-gold" />
          {c.note}
        </p>
      </Reveal>
    </section>
  )
}
