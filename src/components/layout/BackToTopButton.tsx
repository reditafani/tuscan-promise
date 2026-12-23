import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { scrollToTop } from '../../lib/scroll'

const SHOW_AFTER = 500

/**
 * Desktop-only (≥1024px) floating return to the top, bottom-right. Appears once the visitor
 * is past the opening screen and steps aside while an overlay (drawer) is open, via
 * html[data-overlay] in index.css. Small screens keep the footer link and the action bar.
 * A Verde Bosco Notte tile with a perla hairline reads on light bands and on dark ones alike.
 */
export function BackToTopButton() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      data-back-to-top
      onClick={scrollToTop}
      aria-label={t.ui.backToTop}
      title={t.ui.backToTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed bottom-8 right-8 z-40 hidden size-12 cursor-pointer items-center justify-center rounded-none border border-perla/40 bg-bosco text-perla transition-[opacity,transform,visibility,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-vino hover:bg-vino focus-visible:border-vino focus-visible:bg-vino focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-vino lg:flex ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp aria-hidden strokeWidth={1.25} className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
    </button>
  )
}
