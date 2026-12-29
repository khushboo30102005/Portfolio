import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const nav = [['About', 'about'], ['Skills', 'skills'], ['Work', 'projects'], ['Journey', 'experience'], ['Certificates', 'certificates'], ['Contact', 'contact']]

export default function Header({ current }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return <header className={solid || open ? 'h-bar solid' : 'h-bar'}>
    <a className="brand" href="#home"><span className="brand-mark">K<span>.</span></span><span>Buildfolio</span></a>
    <nav className={open ? 'h-nav open' : 'h-nav'}>{nav.map(([l, id]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'page' : undefined} onClick={() => setOpen(false)}>{l}</a>)}</nav>
    <button className="h-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
  </header>
}
