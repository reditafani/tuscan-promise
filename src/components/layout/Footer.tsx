import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { contactLinks, routes, site, type RouteKey } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

const FOOTER_LINKS: RouteKey[] = ['home', 'services', 'portfolio', 'about', 'inquire']

export function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const year = new Date().getFullYear()

  return (
    <footer className="bg-olive text-alabaster">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to={routes.home} className="font-serif text-2xl font-medium tracking-[0.28em]">
              {t.nav.brand}
            </Link>
            <p className="mt-4 max-w-sm text-[14px] text-alabaster/60">{f.tagline}</p>
          </div>

          <nav aria-label={f.exploreLabel} className="lg:col-span-2">
            <p className="eyebrow text-gold">{f.exploreLabel}</p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((key) => (
                <li key={key}>
                  <Link to={routes[key]} className="text-[14px] text-alabaster/75 transition-colors hover:text-alabaster">
                    {t.nav.links[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">{f.baseLabel}</p>
            <p className="mt-3 font-serif text-xl">{f.base}</p>
            <p className="eyebrow mt-7 text-gold">{f.regionsLabel}</p>
            <p className="mt-3 text-[14px] text-alabaster/70">{f.regions}</p>
            <p className="eyebrow mt-7 text-gold">{f.contactLabel}</p>
            <a href={contactLinks.email} className="mt-3 inline-block text-[14px] text-alabaster/80 underline decoration-gold/60 underline-offset-4 hover:text-alabaster">
              {site.contact.email}
            </a>
            {contactLinks.instagram && (
              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-[14px] text-alabaster/70 transition-colors hover:text-alabaster"
              >
                Instagram · @{site.contact.instagram}
              </a>
            )}
          </div>

          <div className="lg:col-span-2 lg:justify-self-end">
            <p className="eyebrow text-gold">{f.languageLabel}</p>
            <LanguageSwitcher className="mt-3" />
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-alabaster/10 pt-8 text-[12px] text-alabaster/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {f.copyright}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="eyebrow inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-alabaster"
          >
            {f.backToTop}
            <ArrowUp aria-hidden strokeWidth={1.25} className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
