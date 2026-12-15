import type { Lang } from '../data/translations'
import { useLanguage } from '../i18n/LanguageContext'

const LANGS: Lang[] = ['en', 'it']

/** `EN | IT` toggle — designed for dark backgrounds. */
export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div role="group" aria-label={t.topBar.languageLabel} className={`flex items-center ${className}`}>
      {LANGS.map((code, i) => {
        const active = code === lang
        return (
          <span key={code} className="flex items-center">
            {i > 0 && <span aria-hidden className="mx-3 h-3 w-px bg-alabaster/30" />}
            <button
              type="button"
              lang={code}
              onClick={() => setLang(code)}
              aria-pressed={active}
              aria-label={t.topBar.languages[code]}
              className={`relative cursor-pointer py-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                active ? 'text-alabaster' : 'text-alabaster/45 hover:text-alabaster/80'
              }`}
            >
              {code}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-gold transition-transform duration-300 ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          </span>
        )
      })}
    </div>
  )
}
