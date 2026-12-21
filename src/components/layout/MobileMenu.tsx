import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { DualClock } from '../DualClock'
import { EASE, staggerChild, staggerParent } from '../EditorialMotion'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { Monogram } from '../Monogram'
import { contactLinks, routes, site, type RouteKey } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { useScrollLock } from '../../hooks/useScrollLock'

const MENU_LINKS: RouteKey[] = ['home', 'services', 'portfolio', 'about', 'inquire']

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

/** Full-screen editorial overlay for small screens. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { t } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.primaryLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-alabaster text-charcoal lg:hidden"
        >
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-hairline px-6">
            <Link to={routes.home} onClick={onClose} aria-label={t.nav.homeLabel} className="flex items-center gap-3">
              <Monogram className="text-[1.6rem]" />
              <span className="font-serif text-[13px] font-medium tracking-[0.3em]">{t.nav.brand}</span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.nav.closeMenu}
              className="relative -mr-2 size-11 cursor-pointer"
            >
              <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 rotate-45 bg-current" />
              <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -rotate-45 bg-current" />
            </button>
          </div>

          <nav aria-label={t.nav.primaryLabel} className="flex-1 px-6 pb-8 pt-8">
            <motion.ul variants={staggerParent} initial="hidden" animate="show">
              {MENU_LINKS.map((key, i) => (
                <motion.li key={key} variants={staggerChild}>
                  <NavLink
                    to={routes[key]}
                    end={key === 'home'}
                    onClick={onClose}
                    className="group flex items-baseline gap-5 border-b border-hairline/80 py-4"
                  >
                    {({ isActive }) => (
                      <>
                        <span className="w-6 font-sans text-[10.5px] font-medium tracking-[0.2em] text-gold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-serif text-[2.5rem] font-light leading-none transition-colors duration-300 ${
                            isActive ? 'italic text-terracotta' : 'group-hover:text-terracotta'
                          }`}
                        >
                          {t.nav.links[key]}
                        </span>
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
            className="border-t border-hairline bg-sand px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-7"
          >
            <div className="flex items-center justify-between">
              <p className="eyebrow text-taupe">{t.footer.languageLabel}</p>
              <LanguageSwitcher tone="dark" />
            </div>
            <div className="mt-6 border-t border-hairline pt-6">
              <p className="eyebrow text-terracotta">{t.ui.liveTime}</p>
              <DualClock tone="dark" className="mt-3" />
              <p className="mt-4 text-[13px] text-taupe">{t.nav.menuNote.hours}</p>
              <a href={contactLinks.email} className="link-underline mt-4 inline-block text-[13px] text-charcoal">
                {site.contact.email}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
