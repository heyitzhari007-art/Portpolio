import Hero from './Hero'
import About from './About'
import Skill from './Skill'
import Project from './Project'
import Footer from './Footer'

function PageSections() {
  return (
    <main>
      <section id="home" className="scroll-mt-28 sm:scroll-mt-16">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-28 sm:scroll-mt-16">
        <About />
      </section>

      <section id="skills" className="scroll-mt-28 sm:scroll-mt-16">
        <Skill />
      </section>

      <section id="projects" className="scroll-mt-28 sm:scroll-mt-16">
        <Project />
      </section>

      <footer id="contact" className="scroll-mt-28 sm:scroll-mt-16">
        <Footer />
      </footer>
    </main>
  )
}

export default PageSections
