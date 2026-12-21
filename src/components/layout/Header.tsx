import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import { navOrder, routes } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

export function Header() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const isHome = pathname === routes.home
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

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
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
          transparent
            ? 'bg-transparent text-alabaster'
            : 'bg-alabaster/95 text-charcoal shadow-[inset_0_-1px_0_var(--color-hairline)] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-6 md:px-10 lg:h-[76px]">
          <Link
            to={routes.home}
            aria-label={t.nav.homeLabel}
            className="shrink-0 font-serif text-[13px] font-medium tracking-[0.3em] sm:text-[15px] sm:tracking-[0.34em]"
          >
            {t.nav.brand}
          </Link>

          {/* Desktop */}
          <div className="hidden items-center gap-9 lg:flex">
            <nav aria-label={t.nav.primaryLabel}>
              <ul className="flex items-center gap-8">
                {navOrder.map((key) => (
                  <li key={key}>
                    <NavLink
                      to={routes[key]}
                      className={({ isActive }) =>
                        `group relative py-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {t.nav.links[key]}
                          <span
                            aria-hidden
                            className={`absolute inset-x-0 bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <span aria-hidden className={`h-3.5 w-px ${transparent ? 'bg-alabaster/25' : 'bg-hairline'}`} />
            <LanguageSwitcher tone={transparent ? 'light' : 'dark'} />
            <Link
              to={routes.inquire}
              className={`whitespace-nowrap rounded-none border px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                transparent
                  ? 'border-alabaster/50 text-alabaster hover:border-alabaster hover:bg-alabaster hover:text-charcoal'
                  : 'border-terracotta bg-terracotta text-alabaster hover:border-terracotta-dark hover:bg-terracotta-dark'
              }`}
            >
              {t.nav.cta}
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-3 lg:hidden">
            <LanguageSwitcher tone={transparent ? 'light' : 'dark'} className="max-[359px]:hidden" />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="-mr-2 flex cursor-pointer flex-col items-end gap-[7px] p-3"
            >
              <span aria-hidden className="block h-px w-7 bg-current" />
              <span aria-hidden className="block h-px w-5 bg-current" />
            </button>
          </div>
        </div>

        {/* Reading progress */}
        <motion.span
          aria-hidden
          style={{ scaleX: progress }}
          className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold/80 transition-opacity duration-500 ${transparent ? 'opacity-0' : 'opacity-100'}`}
        />
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
