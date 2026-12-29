import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { DualClock } from '../DualClock'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { Monogram } from '../Monogram'
import { contactLinks, routes, site, type RouteKey } from '../../data/site'
import { useLanguage } from '../../i18n/LanguageContext'
import { useSameRouteScroll } from '../../hooks/useSameRouteScroll'
import { scrollToTop } from '../../lib/scroll'

const FOOTER_LINKS: RouteKey[] = ['home', 'services', 'portfolio', 'about', 'inquire']

export function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  const sameRoute = useSameRouteScroll()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-cipria/20 bg-chianti text-perla">
      <div className="mx-auto max-w-7xl px-6 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-14 border-b border-perla/10 pb-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 xl:gap-10">
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
            <Link to={routes.home} onClick={sameRoute(routes.home)} aria-label={t.nav.homeLabel} className="inline-flex items-center gap-4">
              <Monogram className="text-5xl text-perla" />
            </Link>
            <p className="mt-7 max-w-xs font-serif text-lg leading-snug text-perla/80">{f.tagline}</p>
          </div>

          <nav aria-label={f.exploreLabel} className="xl:col-span-2">
            <p className="eyebrow text-cipria">{f.exploreLabel}</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((key, i) => (
                <li key={key}>
                  <Link to={routes[key]} onClick={sameRoute(routes[key])} className="group inline-flex items-baseline gap-3 text-[14px] text-perla/75 transition-colors hover:text-perla">
                    <span className="index text-cipria/80 transition-colors group-hover:text-cipria">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {t.nav.links[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="xl:col-span-3">
            <p className="eyebrow text-cipria">{f.baseLabel}</p>
            <p className="mt-4 font-serif text-lg">{f.base}</p>
            <p className="meta mt-2 text-perla/75">{f.regions}</p>
            <p className="eyebrow mt-8 text-cipria">{f.contactLabel}</p>
            <a href={contactLinks.email} className="link-underline relative mt-4 inline-block text-[14px] text-perla/85 before:absolute before:inset-x-0 before:-inset-y-3 before:content-['']">
              {site.contact.email}
            </a>
            {contactLinks.instagram && (
              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="meta relative mt-3 block text-perla/75 transition-colors before:absolute before:inset-x-0 before:-inset-y-2.5 before:content-[''] hover:text-perla"
              >
                Instagram · @{site.contact.instagram}
              </a>
            )}
          </div>

          <div className="xl:col-span-3 xl:justify-self-end">
            <p className="eyebrow text-cipria">{t.ui.liveTime}</p>
            <DualClock className="mt-4" />
            <p className="meta mt-4 max-w-[26ch] text-perla/75">{t.ui.clocks.note}</p>
            <p className="eyebrow mt-8 text-cipria">{f.languageLabel}</p>
            <LanguageSwitcher className="mt-3" />
          </div>
        </div>

        <div className="flex flex-col-reverse gap-6 py-8 text-[12px] text-perla/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {f.copyright}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="eyebrow group inline-flex cursor-pointer items-center gap-3 text-perla/75 transition-colors hover:text-perla"
          >
            {t.ui.backToTop}
            <span className="flex size-8 items-center justify-center border border-perla/20 transition-colors group-hover:border-cipria">
              <ArrowUp aria-hidden strokeWidth={1.25} className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Tone-on-tone display wordmark, anchored to the bottom edge. */}
      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap pb-24 text-center font-serif font-normal leading-[0.78] tracking-[0.04em] text-perla/[0.045] lg:pb-0"
        style={{ fontSize: 'clamp(2.25rem, 10.4vw, 12.5rem)' }}
      >
        LoVoglioWeddings
      </p>
    </footer>
  )
}
