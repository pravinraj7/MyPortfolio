import { useState } from 'react';
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import FadeInSection from './components/FadeInSection'
import Loader from './components/Loader'
import BackgroundParticles from './components/BackgroundParticles'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="app">
      {loading && <Loader onLoadingComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <BackgroundParticles />
          <Navbar />
          <Hero />
          <FadeInSection delay={0.2}><About /></FadeInSection>
          <FadeInSection delay={0.2}><Skills /></FadeInSection>
          <FadeInSection delay={0.2}><Projects /></FadeInSection>
          <FadeInSection delay={0.2}><Education /></FadeInSection>
          <FadeInSection delay={0.2}><Certifications /></FadeInSection>
          <FadeInSection delay={0.2}><Contact /></FadeInSection>
        </>
      )}
    </div>
  )
}

export default App
