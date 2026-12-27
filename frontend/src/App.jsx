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
import Footer from "./components/Footer/Footer";
import CustomCursor from "./components/CustomCursor";

import Snowfall from './components/Snowfall/Snowfall'
import NewYearFireworks from "./components/NewYearFireworks/NewYearFireworks";

function App() {
  return (
    <>

      <Starfield />
      
      <Snowfall />

      {/* <NewYearFireworks /> */}

      <Navbar />

      <main>
        <Hero />

        <About />

        <Skills/>

        <Projects/>

        <Achievements/>

        <Certificates/>

        <Education/>

        <Contact/>

      </main>

      <Footer />

      <CustomCursor />

    </>
  )
}

export default App