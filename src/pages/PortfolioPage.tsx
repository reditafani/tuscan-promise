import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { CtaBanner } from '../components/CtaBanner'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { PageHeader } from '../components/PageHeader'
import { WeddingDrawer } from '../components/WeddingDrawer'
import type { PortfolioCategory } from '../data/translations'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { weddingImages } from '../data/images'

type Filter = 'all' | PortfolioCategory
const FILTERS: Filter[] = ['all', 'villas', 'countryside', 'intimate']

const isFilter = (value: string | null): value is Filter => FILTERS.includes(value as Filter)

export default function PortfolioPage() {
  const { t } = useLanguage()
  const p = t.portfolioPage
  useDocumentTitle(p.meta)

  // Filter and open wedding live in the URL, so both can be shared and the back button closes the drawer.
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category')
  const filter: Filter = isFilter(categoryParam) ? categoryParam : 'all'
  const selected = p.weddings.find((w) => w.slug === params.get('wedding')) ?? null

  const setFilter = (next: Filter) => {
    setParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev)
        if (next === 'all') nextParams.delete('category')
        else nextParams.set('category', next)
        return nextParams
      },
      { replace: true, preventScrollReset: true },
    )
  }

  const openWedding = (slug: string) => {
    setParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev)
        nextParams.set('wedding', slug)
        return nextParams
      },
      { preventScrollReset: true },
    )
  }

  const closeWedding = useCallback(() => {
    setParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev)
        nextParams.delete('wedding')
        return nextParams
      },
      { preventScrollReset: true },
    )
  }, [setParams])

  const visible = filter === 'all' ? p.weddings : p.weddings.filter((w) => w.category === filter)
  const count = (f: Filter) => (f === 'all' ? p.weddings.length : p.weddings.filter((w) => w.category === f).length)

  return (
    <>
      <PageHeader eyebrow={p.header.eyebrow} title={p.header.title} intro={p.header.intro}>
        <div
          role="group"
          aria-label={p.filters.label}
          className="animate-rise -mx-6 mt-14 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:mt-16 md:flex-wrap md:px-0"
          style={{ animationDelay: '360ms' }}
        >
          {FILTERS.map((f) => {
            const active = f === filter
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  active
                    ? 'border-charcoal bg-charcoal text-alabaster'
                    : 'border-hairline bg-alabaster/40 text-taupe hover:border-charcoal/40 hover:text-charcoal'
                }`}
              >
                {p.filters[f]}
                <sup className={`font-serif text-[13px] tracking-normal ${active ? 'text-gold' : 'text-taupe/70'}`}>{count(f)}</sup>
              </button>
            )
          })}
        </div>
      </PageHeader>

      <section className="bg-alabaster py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ul key={filter} aria-live="polite" className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20">
            {visible.map((wedding, i) => (
              <li
                key={wedding.slug}
                className={`animate-rise ${i % 3 === 1 ? 'lg:mt-16' : ''}`}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <button
                  type="button"
                  onClick={() => openWedding(wedding.slug)}
                  aria-haspopup="dialog"
                  className="group block w-full cursor-pointer text-left focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-gold"
                >
                  <div className="relative transition-transform duration-700 ease-out group-hover:-translate-y-1">
                    <EditorialPlaceholder ratio="4:5" label={wedding.image} tone="stone" slot={weddingImages[wedding.slug]?.cover} />
                    <span className="absolute bottom-6 right-6 flex size-11 items-center justify-center bg-alabaster text-charcoal opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-8 sm:right-8">
                      <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-5" />
                    </span>
                  </div>
                  <div className="mt-6 border-t border-hairline pt-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="eyebrow flex items-center gap-2 text-terracotta">
                        <MapPin aria-hidden strokeWidth={1.25} className="size-3.5" />
                        {wedding.location}
                      </p>
                      <span className="border border-hairline px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-taupe">
                        {wedding.style}
                      </span>
                    </div>
                    <h2 className="mt-3 text-[1.9rem] leading-tight text-charcoal transition-colors group-hover:text-terracotta">
                      {wedding.couple}
                    </h2>
                    <p className="mt-1 font-serif text-lg italic text-taupe">{wedding.venue}</p>
                    <p className="mt-3 text-[14px] text-taupe">{wedding.excerpt}</p>
                    <span className="eyebrow mt-5 inline-flex items-center gap-2 text-charcoal">
                      {p.cardCta}
                      <span aria-hidden className="h-px w-6 bg-gold transition-all duration-500 group-hover:w-10" />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner eyebrow={p.cta.eyebrow} title={p.cta.title} text={p.cta.text} button={p.cta.button} note={p.cta.note} />

      <WeddingDrawer wedding={selected} onClose={closeWedding} />
    </>
  )
}
