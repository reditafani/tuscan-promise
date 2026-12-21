import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { DualClock } from '../DualClock'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { Monogram } from '../Monogram'
import { contactLinks, routes, site, type RouteKey } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'

const FOOTER_LINKS: RouteKey[] = ['home', 'services', 'portfolio', 'about', 'inquire']

export function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-olive text-alabaster">
      <div className="mx-auto max-w-7xl px-6 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-14 border-b border-alabaster/10 pb-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 xl:gap-10">
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
            <Link to={routes.home} aria-label={t.nav.homeLabel} className="inline-flex items-center gap-4">
              <Monogram className="text-5xl text-alabaster" />
            </Link>
            <p className="mt-7 max-w-xs font-serif text-xl leading-snug text-alabaster/80">{f.tagline}</p>
          </div>

          <nav aria-label={f.exploreLabel} className="xl:col-span-2">
            <p className="eyebrow text-gold">{f.exploreLabel}</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((key, i) => (
                <li key={key}>
                  <Link to={routes[key]} className="group inline-flex items-baseline gap-3 text-[14px] text-alabaster/70 transition-colors hover:text-alabaster">
                    <span className="text-[10px] tracking-[0.2em] text-alabaster/30 transition-colors group-hover:text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {t.nav.links[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="xl:col-span-3">
            <p className="eyebrow text-gold">{f.baseLabel}</p>
            <p className="mt-4 font-serif text-xl">{f.base}</p>
            <p className="mt-2 text-[13px] text-alabaster/55">{f.regions}</p>
            <p className="eyebrow mt-8 text-gold">{f.contactLabel}</p>
            <a href={contactLinks.email} className="link-underline mt-4 inline-block text-[14px] text-alabaster/85">
              {site.contact.email}
            </a>
            {contactLinks.instagram && (
              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-[13px] text-alabaster/60 transition-colors hover:text-alabaster"
              >
                Instagram · @{site.contact.instagram}
              </a>
            )}
          </div>

          <div className="xl:col-span-3 xl:justify-self-end">
            <p className="eyebrow text-gold">{t.ui.liveTime}</p>
            <DualClock className="mt-4" />
            <p className="mt-4 max-w-[26ch] text-[13px] text-alabaster/50">{t.ui.clocks.note}</p>
            <p className="eyebrow mt-8 text-gold">{f.languageLabel}</p>
            <LanguageSwitcher className="mt-3" />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-6 py-8 text-[12px] text-alabaster/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {f.copyright}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="eyebrow group inline-flex cursor-pointer items-center gap-3 text-alabaster/60 transition-colors hover:text-alabaster"
          >
            {t.ui.backToTop}
            <span className="flex size-8 items-center justify-center border border-alabaster/20 transition-colors group-hover:border-gold">
              <ArrowUp aria-hidden strokeWidth={1.25} className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Tone-on-tone display wordmark, anchored to the bottom edge. */}
      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap pb-24 text-center font-serif font-light leading-[0.78] tracking-[0.04em] text-alabaster/[0.045] lg:pb-0"
        style={{ fontSize: 'clamp(2.6rem, 10vw, 11.5rem)' }}
      >
        TUSCAN PROMISE
      </p>
    </footer>
  )
}
