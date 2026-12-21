import { useEffect } from 'react'

/** Prevents the page behind an overlay from scrolling while `locked` is true. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    // Lets fixed chrome (the mobile action bar) step aside while an overlay is open.
    document.documentElement.dataset.overlay = 'open'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      delete document.documentElement.dataset.overlay
    }
  }, [locked])
}
