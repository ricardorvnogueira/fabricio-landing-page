import {
  Navbar,
  Hero,
  About,
  Highlight,
  Certifications,
  Skills,
  Education,
  Contact,
  Footer,
} from './sections'

const App = () => (
  <div className="relative min-h-screen bg-canvas">
    <Navbar />
    <main>
      <Hero />
      <About />
      <Highlight />
      <Certifications />
      <Skills />
      <Education />
      <Contact />
    </main>
    <Footer />
  </div>
)

export default App
