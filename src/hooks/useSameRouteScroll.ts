import type { MouseEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToTop } from '../lib/scroll'

/**
 * Route changes already start at the top (ScrollToTop), but a link to the page the visitor is
 * already on changes nothing. This returns a click handler that, for such links, brings the
 * page back to the top. Hash links and modified clicks (new tab, etc.) are left alone.
 */
export function useSameRouteScroll() {
  const { pathname } = useLocation()

  return (to: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (to.includes('#') || to.split('?')[0] !== pathname) return
    // Wait a frame so an overlay that closes on the same click has released its scroll lock.
    requestAnimationFrame(scrollToTop)
  }
}
