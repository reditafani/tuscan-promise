import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

interface AccordionItem {
  q: string
  a: string
}

/** Single-open FAQ accordion with animated height (grid-rows trick). */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="border-t border-hairline">
      {items.map((item, i) => {
        const isOpen = open === i
        const buttonId = `${baseId}-q-${i}`
        const panelId = `${baseId}-a-${i}`
        return (
          <div key={i} className="border-b border-hairline">
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold md:py-7"
              >
                <span className={`font-serif text-[1.45rem] leading-snug transition-colors md:text-2xl ${isOpen ? 'text-terracotta' : 'text-charcoal group-hover:text-terracotta'}`}>
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={`mt-1 flex size-8 shrink-0 items-center justify-center border transition-all duration-500 ${
                    isOpen ? 'rotate-45 border-terracotta bg-terracotta text-alabaster' : 'border-hairline text-charcoal group-hover:border-terracotta'
                  }`}
                >
                  <Plus strokeWidth={1.25} className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-2xl pb-7 pr-12 text-taupe">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
