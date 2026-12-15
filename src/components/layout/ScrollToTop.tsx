import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Every route change starts at the top (query-only changes, e.g. opening a wedding, keep position). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
