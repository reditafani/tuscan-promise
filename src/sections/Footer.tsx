import { ArrowUp } from 'lucide-react'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { useLanguage } from '../i18n/LanguageContext'

export function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const year = new Date().getFullYear()

  return (
    <footer className="bg-olive text-alabaster">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-[0.28em]">{t.topBar.brand}</p>
            <p className="mt-4 max-w-sm text-[14px] text-alabaster/60">{f.tagline}</p>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-gold">{f.baseLabel}</p>
            <p className="mt-3 font-serif text-xl">{f.base}</p>
            <p className="eyebrow mt-7 text-gold">{f.regionsLabel}</p>
            <p className="mt-3 text-[14px] text-alabaster/70">{f.regions}</p>
          </div>

          <div className="md:col-span-3 md:justify-self-end">
            <p className="eyebrow text-gold">{f.languageLabel}</p>
            <LanguageSwitcher className="mt-3" />
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-alabaster/10 pt-8 text-[12px] text-alabaster/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {f.copyright}
          </p>
          <a href="#top" className="eyebrow inline-flex items-center gap-2 transition-colors hover:text-alabaster">
            {f.backToTop}
            <ArrowUp aria-hidden strokeWidth={1.25} className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
