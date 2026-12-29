import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2, X } from 'lucide-react'

// Newest first. To add one: put its image in public/certificates/ and add a line here.
const certificates = [
  { title: 'Fundamentals of Computer Networking', issuer: 'ProCodrr', date: 'April 2026', file: 'networking', width: 1400, height: 989 },
  { title: 'Python Basic to Advance', issuer: 'Saumya Singh', date: 'January 2026', file: 'python', width: 704, height: 502 },
]

const src = file => `${import.meta.env.BASE_URL}certificates/${file}.webp`

export default function Certificates() {
  const dialog = useRef(null)
  const [active, setActive] = useState(null)
  const open = c => { setActive(c); dialog.current.showModal() }

  return <>
    <div className="certs">
      {certificates.map((c, i) => <motion.article className="cert" key={c.file} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .7, delay: i * .12, ease: [.16, 1, .3, 1] }}>
        <button type="button" className="cert-shot" onClick={() => open(c)} aria-label={`View the ${c.title} certificate`}>
          <img src={src(c.file)} width={c.width} height={c.height} loading="lazy" alt=""/>
          <span><Maximize2 size={14}/> View certificate</span>
        </button>
        <p className="kind">{c.issuer} · {c.date}</p>
        <h3>{c.title}</h3>
      </motion.article>)}
    </div>
    <dialog ref={dialog} className="cert-view" aria-label={active ? `${active.title} certificate` : 'Certificate'} onClick={e => e.target === dialog.current && dialog.current.close()}>
      {active && <img src={src(active.file)} width={active.width} height={active.height} alt={`${active.title} certificate awarded to Khushboo Saini by ${active.issuer}, ${active.date}`}/>}
      <button type="button" onClick={() => dialog.current.close()} aria-label="Close"><X size={20}/></button>
    </dialog>
  </>
}
