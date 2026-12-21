import { CalendarHeart } from 'lucide-react'
import { Button } from './Button'
import { Reveal } from './EditorialMotion'
import { Monogram } from './Monogram'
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

/** Closing espresso chapter used at the end of every page. */
export function CtaBanner({ eyebrow, title, text, button, note, to = routes.inquire, id }: CtaBannerProps) {
  return (
    <section id={id} className="relative overflow-hidden bg-espresso px-4 py-4 text-alabaster md:px-8 md:py-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_0%,rgba(196,154,91,0.13),transparent_70%)]"
      />
      <div className="relative border border-gold/25 px-6 py-24 md:py-32 lg:py-40">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Monogram className="text-4xl text-gold/80" />
          <p className="eyebrow mt-8 text-gold">{eyebrow}</p>
          <h2 className="display-lg mt-6 font-light">
            <RichText text={title} emClassName="text-gold" />
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-alabaster/75">{text}</p>
          <div className="mt-11">
            <Button to={to}>{button}</Button>
          </div>
          {note && (
            <p className="mt-7 inline-flex items-center gap-2 text-[13px] text-alabaster/55">
              <CalendarHeart aria-hidden strokeWidth={1.25} className="size-4 text-gold" />
              {note}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
