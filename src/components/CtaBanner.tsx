import { CalendarHeart } from 'lucide-react'
import { Button } from './Button'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'
import { RichText } from './RichText'
import { routes } from '../data/site'

interface CtaBannerProps {
  eyebrow: string
  title: string
  text: string
  button: string
  note?: string
  to?: string
  id?: string
}

/** High-contrast espresso invitation used at the end of every page. */
export function CtaBanner({ eyebrow, title, text, button, note, to = routes.inquire, id }: CtaBannerProps) {
  return (
    <section id={id} className="relative overflow-hidden bg-espresso py-24 text-alabaster md:py-32 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-4 border border-gold/20 md:inset-8" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(196,154,91,0.12),transparent_70%)]"
      />

      <Reveal className="relative mx-auto max-w-3xl px-8 text-center md:px-10">
        <span aria-hidden className="mx-auto mb-8 block h-14 w-px bg-gold/60" />
        <Eyebrow className="text-gold">{eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[2.6rem] leading-[1.05] md:text-6xl lg:text-7xl">
          <RichText text={title} emClassName="text-gold" />
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-alabaster/75">{text}</p>
        <div className="mt-11">
          <Button to={to}>{button}</Button>
        </div>
        {note && (
          <p className="mt-6 inline-flex items-center gap-2 text-[13px] text-alabaster/60">
            <CalendarHeart aria-hidden strokeWidth={1.25} className="size-4 text-gold" />
            {note}
          </p>
        )}
      </Reveal>
    </section>
  )
}
