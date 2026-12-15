import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { LanguageSwitcher } from './LanguageSwitcher'

/** Minimal overlay bar: wordmark left, EN | IT right. Full navigation comes later. */
export function TopBar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${
        scrolled
          ? 'border-b border-alabaster/10 bg-olive/92 py-4 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-9 md:px-10">
        <a
          href="#top"
          aria-label={t.topBar.homeLabel}
          className="font-serif text-lg font-medium tracking-[0.28em] text-alabaster md:text-xl"
        >
          {t.topBar.brand}
        </a>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
