import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './component/navbar'
import HeroSection from './component/heroSection'
import About from './component/about'
import Experience from './component/experience'
import Projects from './component/projects'
import Contact from './component/contact'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/heroSection" element={<HeroSection />} />
        </Routes>
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </BrowserRouter>
  )
}

export default App
