import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router-dom'
import { pageVariants } from '../EditorialMotion'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileActionBar } from './MobileActionBar'
import { ScrollToTop } from './ScrollToTop'
import { routes } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

export function Layout() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const isHome = pathname === routes.home

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] bg-terracotta px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-alabaster focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      {/* Internal pages start below the solid header; Home's hero sits underneath it. */}
      <main id="main" className={isHome ? '' : 'pt-[68px] lg:pt-[76px]'}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={pathname} variants={pageVariants} initial="initial" animate="enter" exit="exit">
            {/* Inside the keyed page so it scrolls once the new page has mounted. */}
            <ScrollToTop />
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <MobileActionBar />
    </>
  )
}
