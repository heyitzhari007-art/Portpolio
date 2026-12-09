import Hero from './Hero'
import About from './About'
import Skill from './Skill'
import Project from './Project'
import Footer from './Footer'
import Navbar from './Navbar'

function PageSections() {
  return (
    <main className="bg-gradient-to-r  from-olive-900 to-orange-600">
      <Navbar />
      <section id="home" className="scroll-mt-28">
        <Hero />
      </section>

      <section id="about" className="scroll-mt-28">
        <About />
      </section>

      <section id="skills" className="scroll-mt-28">
        <Skill />
      </section>

      <section id="projects" className="scroll-mt-28">
        <Project />
      </section>

      <footer id="contact" className="scroll-mt-28">
        <Footer />
      </footer>
    </main>
  )
}

export default PageSections
