import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CtaBanner } from '../components/CtaBanner'
import { EASE, ImageReveal, Reveal } from '../components/EditorialMotion'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { PageHeader } from '../components/PageHeader'
import { WeddingDrawer } from '../components/WeddingDrawer'
import type { PortfolioCategory, Translation } from '../data/translations'
import { weddingImages } from '../data/images'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'

type Filter = 'all' | PortfolioCategory
type Wedding = Translation['portfolioPage']['weddings'][number]
const FILTERS: Filter[] = ['all', 'villas', 'countryside', 'intimate']

const isFilter = (value: string | null): value is Filter => FILTERS.includes(value as Filter)
const pad = (n: number) => String(n).padStart(2, '0')

interface EntryProps {
  wedding: Wedding
  index: number
  cta: string
  onOpen: (slug: string) => void
  /** `feature`: wide 16:10 moment; `pair`: 4:5 frame in an offset pair. */
  variant: 'feature' | 'pair'
  flip?: boolean
}

function Entry({ wedding, index, cta, onOpen, variant, flip = false }: EntryProps) {
  const slot = weddingImages[wedding.slug]?.cover
  const caption = (
    <div className={variant === 'feature' ? 'lg:pb-2' : 'mt-6'}>
      <p className="eyebrow flex items-center gap-3 text-terracotta">
        <span className="text-gold">{pad(index + 1)}</span>
        <span aria-hidden className="h-px w-6 bg-hairline" />
        {wedding.location} · {wedding.season}
      </p>
      <h2 className={`mt-4 leading-[1.05] text-charcoal transition-colors duration-500 group-hover:text-terracotta ${variant === 'feature' ? 'display-md' : 'text-[2rem]'}`}>
        {wedding.couple}
      </h2>
      <p className="mt-1 font-serif text-lg italic text-taupe">{wedding.venue}</p>
      <p className="mt-4 max-w-sm text-[14px] text-taupe">{wedding.excerpt}</p>
      <span className="mt-6 inline-flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-charcoal">
        <span className="link-underline">{cta}</span>
        <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </div>
  )

  const frame = (ratio: string) => (
    <div className="overflow-hidden">
      <div className="transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
        <EditorialPlaceholder ratio={ratio} label={wedding.image} tone="stone" slot={slot} />
      </div>
    </div>
  )

  return (
    <button
      type="button"
      onClick={() => onOpen(wedding.slug)}
      aria-haspopup="dialog"
      className="group block w-full cursor-pointer text-left focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-gold"
    >
      {variant === 'feature' ? (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <ImageReveal from={flip ? 'right' : 'left'} className={`lg:col-span-8 ${flip ? 'lg:order-2 lg:col-start-5' : ''}`}>
            <div className="hidden lg:block">{frame('16:10')}</div>
            <div className="lg:hidden">{frame('4:5')}</div>
          </ImageReveal>
          <div className={`border-t border-hairline pt-6 lg:col-span-4 lg:border-t-0 lg:pt-0 ${flip ? 'lg:order-1 lg:col-start-1' : ''}`}>{caption}</div>
        </div>
      ) : (
        <>
          <ImageReveal>{frame('4:5')}</ImageReveal>
          <div className="border-t border-hairline">{caption}</div>
        </>
      )}
    </button>
  )
}

export default function PortfolioPage() {
  const { t } = useLanguage()
  const p = t.portfolioPage
  useDocumentTitle(p.meta)

  // Filter and open wedding live in the URL, so both can be shared and the back button closes the drawer.
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category')
  const filter: Filter = isFilter(categoryParam) ? categoryParam : 'all'
  const selectedIndex = p.weddings.findIndex((w) => w.slug === params.get('wedding'))
  const selected = selectedIndex >= 0 ? p.weddings[selectedIndex] : null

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

  const openWedding = (slug: string, replace = false) => {
    setParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev)
        nextParams.set('wedding', slug)
        return nextParams
      },
      { preventScrollReset: true, replace },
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

  // Magazine rhythm: a wide feature, then an offset pair, repeated.
  const rows: { kind: 'feature' | 'pair'; items: { wedding: Wedding; index: number }[] }[] = []
  for (let i = 0; i < visible.length; ) {
    rows.push({ kind: 'feature', items: [{ wedding: visible[i], index: i }] })
    i += 1
    const pair = visible.slice(i, i + 2).map((wedding, k) => ({ wedding, index: i + k }))
    if (pair.length) rows.push({ kind: 'pair', items: pair })
    i += 2
  }

  return (
    <>
      <PageHeader eyebrow={p.header.eyebrow} title={p.header.title} intro={p.header.intro}>
        <LayoutGroup id="portfolio-filters">
          <div
            role="group"
            aria-label={p.filters.label}
            className="animate-rise -mx-6 mt-16 flex gap-8 overflow-x-auto border-b border-charcoal/15 px-6 [scrollbar-width:none] md:mx-0 md:gap-12 md:px-0"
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
                  className={`relative flex shrink-0 cursor-pointer items-baseline gap-2 pb-4 text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    active ? 'text-charcoal' : 'text-taupe hover:text-charcoal'
                  }`}
                >
                  {p.filters[f]}
                  <sup className={`font-serif text-[13px] tracking-normal ${active ? 'text-terracotta' : 'text-taupe/70'}`}>{count(f)}</sup>
                  {active && (
                    <motion.span
                      layoutId="filter-underline"
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute inset-x-0 -bottom-px h-px bg-charcoal"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </PageHeader>

      <section className="bg-alabaster py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              aria-live="polite"
              className="space-y-24 md:space-y-32"
            >
              {rows.map((row, r) =>
                row.kind === 'feature' ? (
                  <Reveal key={row.items[0].wedding.slug}>
                    <Entry
                      wedding={row.items[0].wedding}
                      index={row.items[0].index}
                      cta={p.cardCta}
                      onOpen={openWedding}
                      variant="feature"
                      flip={r % 4 === 2}
                    />
                  </Reveal>
                ) : (
                  <div key={row.items[0].wedding.slug} className="grid gap-20 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
                    {row.items.map((item, k) => (
                      <Reveal
                        key={item.wedding.slug}
                        delay={k * 140}
                        className={k === 0 ? 'lg:col-span-5 lg:col-start-2' : 'sm:mt-24 lg:col-span-4 lg:col-start-8 lg:mt-40'}
                      >
                        <Entry wedding={item.wedding} index={item.index} cta={p.cardCta} onOpen={openWedding} variant="pair" />
                      </Reveal>
                    ))}
                  </div>
                ),
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CtaBanner eyebrow={p.cta.eyebrow} title={p.cta.title} text={p.cta.text} button={p.cta.button} note={p.cta.note} />

      <AnimatePresence>
        {selected && (
          <WeddingDrawer
            key="wedding-drawer"
            wedding={selected}
            next={p.weddings[(selectedIndex + 1) % p.weddings.length]}
            onNext={(slug) => openWedding(slug, true)}
            onClose={closeWedding}
          />
        )}
      </AnimatePresence>
    </>
  )
}
