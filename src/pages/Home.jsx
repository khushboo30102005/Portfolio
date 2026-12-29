import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import Intro, { introSeen } from '../home/Intro.jsx'
import Header from '../home/Header.jsx'
import Skyline from '../home/Skyline.jsx'
import Statement from '../home/Statement.jsx'
import Towers from '../home/Towers.jsx'
import Work from '../home/Work.jsx'
import Journey from '../home/Journey.jsx'
import Certificates from '../home/Certificates.jsx'
import Contact from '../home/Contact.jsx'
import '../home/home.css'

const rise = { off: { opacity: 0, y: 26 }, on: { opacity: 1, y: 0, transition: { duration: .9, ease: [.16, 1, .3, 1] } } }

export default function Home() {
  return <div className="home">
    <Intro/>
    <Header/>

    <main>
      <section className="h-hero" id="home">
        <Skyline/>
        <motion.div className="h-wrap h-hero-copy" initial="off" animate="on" transition={{ staggerChildren: .14, delayChildren: introSeen() ? .2 : 1.7 }}>
          <motion.p className="role" variants={rise}>Full-stack developer, exploring AI</motion.p>
          <motion.h1 variants={rise}>Khushboo Saini</motion.h1>
          <motion.p className="intro-text" variants={rise}>I turn ideas into useful things for the web, from the interface to the data, one solid floor at a time.</motion.p>
          <motion.div className="actions" variants={rise}><a className="button button-primary" href="#projects">See my work <ArrowDownRight size={18}/></a><a className="button button-quiet" href="#contact">Get in touch</a></motion.div>
          <motion.span className="open-to" variants={rise}><i/> Open to opportunities</motion.span>
        </motion.div>
      </section>

      <section className="h-wrap h-section" id="about">
        <h2 className="sr-only">About me</h2>
        <Statement/>
        <div className="principles">
          <div><h3>Build with intent</h3><p>Useful features over unnecessary complexity.</p></div>
          <div><h3>Learn by doing</h3><p>Hands-on projects, iteration and curiosity.</p></div>
          <div><h3>Think end to end</h3><p>From user experience to backend reliability.</p></div>
        </div>
      </section>

      <section className="h-wrap h-section" id="skills">
        <div className="h-head"><h2>What I build with</h2><p>Pick a building to see what it's for.</p></div>
        <Towers/>
      </section>

      <Work/>

      <section className="h-section h-journey" id="experience">
        <span className="ghost" aria-hidden="true">Journey</span>
        <div className="h-wrap"><div className="h-head"><h2>Floor by floor</h2><p>Education and experience so far.</p></div><Journey/></div>
      </section>

      <section className="h-wrap h-section" id="certificates">
        <div className="h-head"><h2>Certificates</h2><p>Courses I've completed.</p></div>
        <Certificates/>
      </section>

      <section className="h-section h-contact" id="contact"><Contact/></section>
    </main>

    <footer className="h-wrap h-foot"><span>© {new Date().getFullYear()} Khushboo Saini</span><a href="#home">Back to the top</a></footer>
  </div>
}
