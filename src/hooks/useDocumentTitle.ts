import { useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

interface PageMeta {
  title?: string
  description?: string
}

/**
 * Sets the tab title ("Services — LoVoglioWeddings") and meta description for
 * the current page. Pass nothing for the Home defaults.
 */
export function useDocumentTitle(meta: PageMeta = {}) {
  const { t } = useLanguage()
  const { title, description } = meta

  useEffect(() => {
    document.title = title ? `${title} — ${t.meta.siteName}` : t.meta.title
    const content = description ?? t.meta.description
    document.querySelector('meta[name="description"]')?.setAttribute('content', content)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', content)
  }, [title, description, t])
}
