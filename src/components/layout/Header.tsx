import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Button } from '../Button'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { navOrder, routes } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

/** Header height, shared with <Layout> so internal pages clear the fixed bar. */
export const HEADER_HEIGHT = 'h-[72px] lg:h-20'

export function Header() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const isHome = pathname === routes.home
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname])

  const transparent = isHome && !scrolled

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ${
          transparent
            ? 'border-transparent bg-transparent text-alabaster'
            : 'border-hairline bg-alabaster/95 text-charcoal backdrop-blur-md'
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 md:px-10 ${HEADER_HEIGHT}`}>
          <Link
            to={routes.home}
            aria-label={t.nav.homeLabel}
            className="shrink-0 font-serif text-[15px] font-medium tracking-[0.18em] sm:text-lg sm:tracking-[0.28em] lg:text-xl"
          >
            {t.nav.brand}
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-10 lg:flex">
            <nav aria-label={t.nav.primaryLabel}>
              <ul className="flex items-center gap-9">
                {navOrder.map((key) => (
                  <li key={key}>
                    <NavLink
                      to={routes[key]}
                      className={({ isActive }) =>
                        `group relative py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {t.nav.links[key]}
                          <span
                            aria-hidden
                            className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-300 ${
                              isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <span aria-hidden className={`h-4 w-px ${transparent ? 'bg-alabaster/25' : 'bg-hairline'}`} />
            <LanguageSwitcher tone={transparent ? 'light' : 'dark'} />
            <Button to={routes.inquire} size="sm" className="whitespace-nowrap">
              {t.nav.cta}
            </Button>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            <Button to={routes.inquire} size="sm" className="whitespace-nowrap px-3.5 max-[339px]:hidden sm:px-5">
              {t.nav.cta}
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-mr-2 cursor-pointer p-2"
            >
              <Menu strokeWidth={1.25} className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
