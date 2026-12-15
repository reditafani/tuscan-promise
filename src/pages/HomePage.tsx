import { CtaBanner } from '../components/CtaBanner'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'
import { Hero } from '../sections/Hero'
import { Manifesto } from '../sections/Manifesto'
import { MeetThePlanner } from '../sections/MeetThePlanner'
import { PressStrip } from '../sections/PressStrip'
import { Services } from '../sections/Services'
import { Testimonials } from '../sections/Testimonials'
import { WeddingsPreview } from '../sections/WeddingsPreview'

export default function HomePage() {
  const { t } = useLanguage()
  const c = t.home.closing
  useDocumentTitle()

  return (
    <>
      <Hero />
      <PressStrip />
      <Manifesto />
      <WeddingsPreview />
      <Services />
      <Testimonials />
      <MeetThePlanner />
      <CtaBanner eyebrow={c.eyebrow} title={c.title} text={c.text} button={c.cta} note={c.note} />
    </>
  )
}
