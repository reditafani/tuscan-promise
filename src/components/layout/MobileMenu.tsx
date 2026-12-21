import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { X } from 'lucide-react'
import { LanguageSwitcher } from '../LanguageSwitcher'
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
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.primaryLabel}
      inert={!open}
      className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-alabaster text-charcoal transition-[opacity,visibility] duration-500 lg:hidden ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-hairline px-6">
        <Link to={routes.home} onClick={onClose} className="font-serif text-[15px] font-medium tracking-[0.18em] sm:text-lg sm:tracking-[0.28em]">
          {t.nav.brand}
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.nav.closeMenu}
          className="-mr-2 cursor-pointer p-2"
        >
          <X strokeWidth={1.25} className="size-6" />
        </button>
      </div>

      <nav aria-label={t.nav.primaryLabel} className="flex-1 px-6 pt-10 pb-8">
        <ul className="space-y-1">
          {MENU_LINKS.map((key, i) => (
            <li
              key={key}
              className={`transition-[opacity,transform] duration-700 ease-out ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
            >
              <NavLink
                to={routes[key]}
                end={key === 'home'}
                onClick={onClose}
                className="group flex items-baseline gap-5 border-b border-hairline/70 py-4"
              >
                {({ isActive }) => (
                  <>
                    <span className="w-6 font-sans text-[11px] font-medium tracking-[0.18em] text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-serif text-[2.6rem] leading-none transition-colors ${
                        isActive ? 'italic text-terracotta' : 'group-hover:text-terracotta'
                      }`}
                    >
                      {t.nav.links[key]}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-hairline bg-sand px-6 py-8">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-taupe">{t.footer.languageLabel}</p>
          <LanguageSwitcher tone="dark" />
        </div>
        <div className="mt-7 border-t border-hairline pt-6">
          <p className="eyebrow text-terracotta">{t.nav.menuNote.label}</p>
          <p className="mt-2 font-serif text-xl leading-snug">{t.nav.menuNote.text}</p>
          <p className="mt-2 text-[13px] text-taupe">{t.nav.menuNote.hours}</p>
          <a href={contactLinks.email} className="mt-4 inline-block text-[13px] text-charcoal underline decoration-gold underline-offset-4">
            {site.contact.email}
          </a>
        </div>
      </div>
    </div>
  )
}
