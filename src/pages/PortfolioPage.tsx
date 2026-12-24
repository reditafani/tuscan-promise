import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { CtaBanner } from '../components/CtaBanner'
import { EASE, ImageReveal, Reveal } from '../components/EditorialMotion'
import { EditorialPlaceholder } from '../components/EditorialPlaceholder'
import { PageHeader } from '../components/PageHeader'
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
  /** `feature`: wide 16:10 moment; `pair`: 4:5 frame in an offset pair. */
  variant: 'feature' | 'pair'
  flip?: boolean
}

function Entry({ wedding, index, variant, flip = false }: EntryProps) {
  const slot = weddingImages[wedding.slug]?.cover
  // Entries are read-only: no drawer, no link. The `id` lets Home deep-link to a wedding (/portfolio#slug).
  const caption = (
    <div className={variant === 'feature' ? 'lg:pb-2' : 'mt-6'}>
      <p className="eyebrow flex items-center gap-3 text-vino">
        <span className="text-tortora-scuro">{pad(index + 1)}</span>
        <span aria-hidden className="h-px w-6 bg-hairline" />
        {wedding.location} · {wedding.season}
      </p>
      <h2 className={`mt-4 text-inchiostro ${variant === 'feature' ? 'display-md' : 'heading-md'}`}>{wedding.couple}</h2>
      <p className="accent mt-1 text-tortora-scuro">{wedding.venue}</p>
      <p className="mt-4 max-w-sm text-[14px] text-tortora-scuro">{wedding.excerpt}</p>
    </div>
  )

  const frame = (ratio: string) => (
    <div className="overflow-hidden">
      <EditorialPlaceholder ratio={ratio} label={wedding.image} tone="light" slot={slot} />
    </div>
  )

  return (
    <article id={wedding.slug} className="relative scroll-mt-32">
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
    </article>
  )
}

export default function PortfolioPage() {
  const { t } = useLanguage()
  const p = t.portfolioPage
  useDocumentTitle(p.meta)

  // The filter lives in the URL, so a filtered view can be shared.
  const [params, setParams] = useSearchParams()
  const categoryParam = params.get('category')
  const filter: Filter = isFilter(categoryParam) ? categoryParam : 'all'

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

  const visible = filter === 'all' ? p.weddings : p.weddings.filter((w) => w.category === filter)
  const count = (f: Filter) => (f === 'all' ? p.weddings.length : p.weddings.filter((w) => w.category === f).length)

  // Magazine rhythm: a wide feature, then an offset pair, repeated. A lone leftover is promoted to a
  // feature so no half-width card is ever orphaned. Numbers follow the full collection, as on Home.
  const numbered = visible.map((wedding) => ({ wedding, index: p.weddings.indexOf(wedding) }))
  const rows: { kind: 'feature' | 'pair'; items: typeof numbered }[] = []
  for (let i = 0; i < numbered.length; ) {
    rows.push({ kind: 'feature', items: [numbered[i]] })
    i += 1
    const pair = numbered.slice(i, i + 2)
    if (pair.length === 2) rows.push({ kind: 'pair', items: pair })
    else if (pair.length === 1) rows.push({ kind: 'feature', items: pair })
    i += 2
  }

  return (
    <>
      <PageHeader eyebrow={p.header.eyebrow} title={p.header.title} intro={p.header.intro}>
        <LayoutGroup id="portfolio-filters">
          <div
            role="group"
            aria-label={p.filters.label}
            className="animate-rise -mx-6 mt-14 flex gap-8 overflow-x-auto pt-2 border-b border-inchiostro/15 px-6 [scrollbar-width:none] max-md:[mask-image:linear-gradient(90deg,#000_82%,transparent)] md:mx-0 md:gap-12 md:px-0"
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
                  className={`label-caps relative flex shrink-0 cursor-pointer items-baseline gap-2 pb-4 transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accento ${
                    active ? 'text-inchiostro' : 'text-tortora-scuro hover:text-inchiostro'
                  }`}
                >
                  {p.filters[f]}
                  <sup className={`font-sans text-[11px] font-medium leading-none tracking-normal lining-nums tabular-nums ${active ? 'text-vino' : 'text-tortora-scuro'}`}>{count(f)}</sup>
                  {active && (
                    <motion.span
                      layoutId="filter-underline"
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute inset-x-0 -bottom-px h-px bg-inchiostro"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </PageHeader>

      <section className="section-y bg-calce">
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
                      variant="feature"
                      flip={rows.slice(0, r).filter((row) => row.kind === 'feature').length % 2 === 1}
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
                        <Entry wedding={item.wedding} index={item.index} variant="pair" />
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
    </>
  )
}
