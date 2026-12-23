import { AnimatePresence, motion } from 'framer-motion'
import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { pageVariants } from '../EditorialMotion'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileActionBar } from './MobileActionBar'
import { BackToTopButton } from './BackToTopButton'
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
        className="sr-only z-[80] bg-vino px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-perla focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      {/* Internal pages start below the solid header; Home's hero sits underneath it. */}
      <main id="main" className={isHome ? '' : 'pt-[68px] lg:pt-[76px]'}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={pathname} variants={pageVariants} initial="initial" animate="enter" exit="exit">
            {/* Inner pages are code-split; their space is held while the chunk loads. ScrollToTop sits inside
                the boundary so it runs once the page has really mounted (hash targets exist by then). */}
            <Suspense fallback={<div className="min-h-[80vh]" />}>
              <ScrollToTop />
              {outlet}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <MobileActionBar />
      <BackToTopButton />
    </>
  )
}
