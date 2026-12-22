import type { Lang } from '../data/translations'
import { useLanguage } from '../i18n/LanguageContext'

const LANGS: Lang[] = ['en', 'it']

interface LanguageSwitcherProps {
  /** `light` text for dark backgrounds, `dark` text for light backgrounds. */
  tone?: 'light' | 'dark'
  className?: string
}

export function LanguageSwitcher({ tone = 'light', className = '' }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage()
  const colors =
    tone === 'light'
      ? { active: 'text-perla', idle: 'text-perla/75 hover:text-perla', divider: 'bg-perla/30' }
      : { active: 'text-inchiostro', idle: 'text-tortora-scuro hover:text-inchiostro', divider: 'bg-inchiostro/25' }

  return (
    <div role="group" aria-label={t.nav.languageLabel} className={`flex items-center ${className}`}>
      {LANGS.map((code, i) => {
        const active = code === lang
        return (
          <span key={code} className="flex items-center">
            {i > 0 && <span aria-hidden className={`mx-3 h-3 w-px transition-colors duration-500 ${colors.divider}`} />}
            <button
              type="button"
              lang={code}
              onClick={() => setLang(code)}
              aria-pressed={active}
              aria-label={t.nav.languages[code]}
              className={`relative cursor-pointer py-1 text-[11px] before:absolute before:-inset-x-3 before:-inset-y-2.5 before:content-[''] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accento ${
                active ? colors.active : colors.idle
              }`}
            >
              {code}
              <span
                aria-hidden
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-accento transition-transform duration-300 ${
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
