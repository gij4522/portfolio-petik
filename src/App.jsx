import './App.css'
import About from './component/About'
import Contact from './component/Contact'
import Education from './component/Education'
import Footer from './component/Footer'
import Hero from './component/Hero'
import Project from './component/Project'
import Skill from './component/Skill'

export default function App() {

  return (
    <div class="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Skill />
      <Education />
      <Project />
      <Contact />
      <Footer />
    </div>
  )
}
