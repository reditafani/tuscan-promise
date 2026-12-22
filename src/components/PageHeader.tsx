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
    <header className={`border-b border-hairline bg-tortora ${className}`}>
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16">
        <nav aria-label={t.ui.breadcrumb} className="animate-rise">
          <ol className="eyebrow flex items-center gap-3 text-tortora-scuro">
            <li>
              <Link to={routes.home} className="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-4 before:content-[''] hover:text-inchiostro">
                {t.nav.links.home}
              </Link>
            </li>
            <li aria-hidden className="h-px w-5 bg-vino" />
            <li aria-current="page" className="text-inchiostro">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <div className="mt-14 grid gap-8 md:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="animate-rise lg:col-span-7" style={{ animationDelay: '120ms' }}>
            <Eyebrow className="text-vino" rule>
              {eyebrow}
            </Eyebrow>
            <h1 className="display-xl mt-7 text-inchiostro">
              <RichText text={title} emClassName="text-vino" />
            </h1>
          </div>
          <p
            className="animate-rise text-tortora-scuro lg:col-span-4 lg:col-start-9 lg:border-l lg:border-hairline lg:pl-8"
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
