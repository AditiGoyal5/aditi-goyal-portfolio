import { Footer } from '../components/Footer.tsx'
import { Navbar } from '../components/Navbar.tsx'
import { About } from '../sections/About.tsx'
import { Architecture } from '../sections/Architecture.tsx'
import { Certifications } from '../sections/Certifications.tsx'
import { Contact } from '../sections/Contact.tsx'
import { Experience } from '../sections/Experience.tsx'
import { Focus } from '../sections/Focus.tsx'
import { Hero } from '../sections/Hero.tsx'
import { Projects } from '../sections/Projects.tsx'
import { Resume } from '../sections/Resume.tsx'
import { Skills } from '../sections/Skills.tsx'
import { Timeline } from '../sections/Timeline.tsx'

export function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Skills />
        <Focus />
        <Architecture />
        <Timeline />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
