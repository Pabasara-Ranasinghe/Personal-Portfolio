import { useEffect, useState } from 'react'
import './App.css'

import Starfield from './components/Starfield/Starfield'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Achievements from './components/Achievements/Achievements'
import Certificates from './components/Certificates/Certificates'
import Education from './components/Education/Education'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import CustomCursor from './components/CustomCursor'

import Snowfall from './components/Snowfall/Snowfall'
import NewYearFireworks from './components/NewYearFireworks/NewYearFireworks'

// Check the date using Sri Lanka time
function getSeasonalEffect() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    month: 'numeric',
    day: 'numeric'
  }).formatToParts(new Date())

  const month = Number(parts.find(p => p.type === 'month').value)
  const day = Number(parts.find(p => p.type === 'day').value)

  if (month === 12) return 'snow'
  if (month === 1 && day === 1) return 'fireworks'

  return 'none'
}

function App() {
  const [season, setSeason] = useState(getSeasonalEffect)

  useEffect(() => {
    // Recheck the date every minute
    const timer = setInterval(() => {
      setSeason(getSeasonalEffect())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <Starfield />

      {season === 'snow' && <Snowfall />}
      {season === 'fireworks' && <NewYearFireworks />}

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certificates />
        <Education />
        <Contact />
      </main>

      <Footer />
      <CustomCursor />
    </>
  )
}

export default App
