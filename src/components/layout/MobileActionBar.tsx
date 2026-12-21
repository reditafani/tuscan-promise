import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EASE } from '../EditorialMotion'
import { Monogram } from '../Monogram'
import { routes } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

/**
 * Thumb-reach inquiry bar for small screens. Appears once the visitor has
 * scrolled past the opening screen, and never on /inquire itself.
 */
export function MobileActionBar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [past, setPast] = useState(false)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const show = past && pathname !== routes.inquire

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-alabaster/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4 px-5">
            <span className="flex min-w-0 items-center gap-3">
              <Monogram className="text-xl text-charcoal" />
              <span className="eyebrow hidden truncate text-taupe min-[440px]:block">{t.home.closing.eyebrow}</span>
            </span>
            <Link
              to={routes.inquire}
              className="inline-flex flex-1 shrink-0 items-center justify-center gap-2 rounded-none bg-terracotta px-4 min-[440px]:flex-none py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-terracotta-dark focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {t.ui.stickyCta}
              <ArrowRight aria-hidden strokeWidth={1.25} className="size-3.5" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
