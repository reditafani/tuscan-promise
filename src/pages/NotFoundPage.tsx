import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { routes } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'

export default function NotFoundPage() {
  const { t } = useLanguage()
  const n = t.notFound
  useDocumentTitle(n.meta)

  return (
    <section className="flex min-h-[70vh] items-center bg-tortora py-24">
      <div className="animate-rise mx-auto max-w-2xl px-6 text-center">
        <Eyebrow className="text-vino" rule>{n.eyebrow}</Eyebrow>
        <h1 className="display-xl mt-6 text-inchiostro">
          <RichText text={n.title} emClassName="text-vino" />
        </h1>
        <p className="mx-auto mt-6 max-w-md text-tortora-scuro">{n.text}</p>
        <div className="mt-10">
          <Button to={routes.home}>{n.cta}</Button>
        </div>
      </div>
    </section>
  )
}
