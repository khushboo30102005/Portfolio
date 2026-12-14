import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Sfecapp from './pages/Sfecapp.jsx'

// Tiny hash router so the site stays 100% static (works on Vercel, Netlify, GitHub Pages…)
//   #/projects/sfecapp  -> project case-study page
//   anything else       -> home page (#about, #skills … still work as anchors)
const parse = () => (window.location.hash.startsWith('#/projects/sfecapp') ? 'sfecapp' : 'home')

export default function App() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onChange = () => {
      const next = parse()
      setRoute(next)
      if (next === 'sfecapp') return window.scrollTo(0, 0)
      const id = window.location.hash.slice(1)
      // wait for the home page to mount, then jump to the requested section
      requestAnimationFrame(() => {
        const el = id && !id.startsWith('/') && document.getElementById(id)
        if (el) el.scrollIntoView()
        else window.scrollTo(0, 0)
      })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route === 'sfecapp' ? <Sfecapp /> : <Home />
}
