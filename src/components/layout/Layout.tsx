import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollToTop } from './ScrollToTop'
import { routes } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

export function Layout() {
  const { t } = useLanguage()
  const isHome = useLocation().pathname === routes.home

  return (
    <>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only z-[80] bg-terracotta px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-alabaster focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      {/* Internal pages start below the solid header; Home's hero sits underneath it. */}
      <main id="main" className={isHome ? '' : 'pt-[72px] lg:pt-20'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
