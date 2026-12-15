import { useEffect } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

/** Sets the tab title, e.g. "Services — Tuscan Promise". Omit for the home title. */
export function useDocumentTitle(pageTitle?: string) {
  const { t } = useLanguage()
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${t.meta.siteName}` : t.meta.title
  }, [pageTitle, t])
}
