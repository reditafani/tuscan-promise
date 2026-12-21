import { AnimatePresence, motion } from 'framer-motion'
import { useId, useState } from 'react'
import { EASE } from './EditorialMotion'

interface AccordionItem {
  q: string
  a: string
}

/** Single-open FAQ accordion: hairline rows, a thin rotating plus, smooth height. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <div className="border-t border-charcoal/15">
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
                aria-controls={isOpen ? panelId : undefined}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-7 text-left focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <span className="text-[10.5px] font-medium tracking-[0.2em] text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span
                  className={`font-serif text-[1.4rem] leading-snug transition-colors duration-300 md:text-[1.6rem] ${
                    isOpen ? 'text-terracotta' : 'text-charcoal group-hover:text-terracotta'
                  }`}
                >
                  {item.q}
                </span>
                <span aria-hidden className="relative mt-1 size-5 self-center">
                  <span className="absolute left-0 top-1/2 h-px w-5 bg-charcoal" />
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute left-1/2 top-0 h-5 w-px bg-charcoal"
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 pl-[3.5rem] pr-10 text-taupe">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
