import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Myservice from './Components/Myservice/Myservice'
import Portifolio from './Components/Portifolio/Portifolio'
import Contact from './Components/Contact/Contact'

function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Myservice />
      </section>

      <section id="portfolio">
        <Portifolio />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  )
}

export default App