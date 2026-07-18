import { Audience } from './components/Audience'
import { Benefits } from './components/Benefits'
import { Curriculum } from './components/Curriculum'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/LeadForm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LearningFormat } from './components/LearningFormat'
import { Pricing } from './components/Pricing'
import { Projects } from './components/Projects'
import { Results } from './components/Results'
import { Teachers } from './components/Teachers'
import { Testimonials } from './components/Testimonials'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <Header />
      <Hero />
      <Benefits />
      <Audience />
      <Results />
      <Curriculum />
      <Projects />
      <Teachers />
      <LearningFormat />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}
