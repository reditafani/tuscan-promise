import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Eyebrow } from './Eyebrow'
import { RichText } from './RichText'
import { routes } from '../data/site'
import { useLanguage } from '../i18n/LanguageContext'

interface PageHeaderProps {
  eyebrow: string
  title: string
  intro: string
  /** Rendered under the intro (e.g. filters or a wide image). */
  children?: ReactNode
  className?: string
}

/** Sand editorial header shared by internal pages. */
export function PageHeader({ eyebrow, title, intro, children, className = '' }: PageHeaderProps) {
  const { t } = useLanguage()

  return (
    <header className={`border-b border-hairline bg-sand ${className}`}>
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-14 md:px-10 md:pb-20 md:pt-20">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="eyebrow flex items-center gap-3 text-taupe">
            <li>
              <Link to={routes.home} className="transition-colors hover:text-charcoal">
                {t.nav.links.home}
              </Link>
            </li>
            <li aria-hidden className="h-px w-5 bg-gold" />
            <li aria-current="page" className="text-charcoal">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="animate-rise lg:col-span-7" style={{ animationDelay: '120ms' }}>
            <Eyebrow className="text-terracotta" rule>
              {eyebrow}
            </Eyebrow>
            <h1 className="mt-6 text-[2.75rem] leading-[1.04] text-charcoal sm:text-6xl lg:text-7xl">
              <RichText text={title} emClassName="text-terracotta" />
            </h1>
          </div>
          <p
            className="animate-rise text-taupe lg:col-span-5 lg:border-l lg:border-hairline lg:pl-8"
            style={{ animationDelay: '240ms' }}
          >
            {intro}
          </p>
        </div>
        {children}
      </div>
    </header>
  )
}
