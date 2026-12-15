import { TopBar } from './components/TopBar'
import { Hero } from './sections/Hero'
import { PressStrip } from './sections/PressStrip'
import { Manifesto } from './sections/Manifesto'
import { WeddingsPreview } from './sections/WeddingsPreview'
import { Services } from './sections/Services'
import { Testimonials } from './sections/Testimonials'
import { MeetThePlanner } from './sections/MeetThePlanner'
import { ClosingCta } from './sections/ClosingCta'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <PressStrip />
        <Manifesto />
        <WeddingsPreview />
        <Services />
        <Testimonials />
        <MeetThePlanner />
        <ClosingCta />
      </main>
      <Footer />
    </>
  )
}
