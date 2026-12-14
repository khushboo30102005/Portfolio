import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, Play, X } from 'lucide-react'
import Header from '../home/Header.jsx'
import Walkthrough from '../sfecapp/Walkthrough.jsx'
import { LIVE_URL } from '../sfecapp/data.js'
import '../home/home.css'
import '../sfecapp/case.css'

const highlights = [
  'Storage quotas are enforced on the server, so parallel uploads cannot exceed them.',
  'Sign-in by e-mail code, password plus code, or Google, with sessions you can revoke.',
  '80 automated server tests, all passing.',
]

const story = [
  { title: 'The problem', text: 'Files end up scattered across devices and inboxes. Temporary group access is awkward to give and take back, and finding a document by what it says is hard.' },
  { title: 'How it is built', text: 'A React 19 interface talks to an Express 5 API. MongoDB holds the records, Redis holds sessions and one-time codes, and Backblaze B2 holds the files. The server decides quotas, prices, roles and expiry.' },
  { title: 'What you get', text: 'One drive with folders, sharing, trash and restore. Workspaces that expire and clean up on their own, AI summaries and tags per file, and 1 GB free or 30 GB Premium for ₹49 per 30 days.' },
]

const others = [
  { dir: 'WhatsApp Order Bot', note: 'AI automation', href: '#/projects/whatsapp-bot' },
  { dir: 'Aven', note: 'AI assistant', href: 'https://github.com/khushboo30102005' },
  { dir: 'Rock One Solutions', note: 'Company website', href: 'https://github.com/khushboo30102005/Rock-One-Solutions' },
]

// Emblem: files circling a drive, inside a ring that counts down like a temporary workspace.
const Emblem = () => <svg viewBox="0 0 220 220" className="emblem" aria-hidden="true">
  <circle cx="110" cy="110" r="96" className="ring"/>
  <circle cx="110" cy="110" r="96" className="ring countdown"/>
  <circle cx="110" cy="110" r="68" className="ring faint"/>
  <g className="orbit">{[0, 120, 240].map(a => <g key={a} transform={`rotate(${a} 110 110) translate(110 42)`}><g className="upright"><path d="M-10 -13H4L10 -7V13H-10Z"/><path d="M-5 -1H5M-5 5H5"/></g></g>)}</g>
  <path className="cloud" d="M88 130C72 130 70 106 88 104C86 82 122 74 130 98C152 94 158 130 134 130Z"/>
</svg>

export default function Sfecapp() {
  const dialog = useRef(null)

  useEffect(() => {
    const prev = document.title
    document.title = 'SFECAPP — Case study · Khushboo Saini'
    return () => { document.title = prev }
  }, [])

  const close = () => dialog.current.close()

  return <div className="home case">
    <Header current="projects"/>
    <main className="h-wrap">
      <div className="case-top">
        <a className="back" href="#projects"><ArrowLeft size={16}/> Back to projects</a>
        <span className="live"><i/> Live project</span>
      </div>

      <section className="case-title">
        <ul>{['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Redis', 'Razorpay'].map(t => <li key={t}>{t}</li>)}</ul>
        <h1>SFECAPP</h1>
        <p className="sub">Smart File &amp; Ephemeral Collaboration System</p>
        <p className="quote">A secure cloud drive with sharing, and temporary workspaces that clean up after themselves.</p>
      </section>

      <div className="case-grid">
        <aside>
          <div className="panel emblem-card"><Emblem/><h2>Temporary by design</h2><p>Set a countdown on a shared workspace. When it runs out, the workspace locks, then gets archived or deleted.</p></div>
          <div className="panel"><h2>Highlights</h2><ul className="checks">{highlights.map(h => <li key={h}><CircleCheck size={18}/>{h}</li>)}</ul></div>
        </aside>
        <div className="story">
          {story.map(s => <article className="panel" key={s.title}><h2>{s.title}</h2><p>{s.text}</p></article>)}
          <div className="panel case-actions">
            <button className="button button-quiet" onClick={() => dialog.current.showModal()}><Play size={15} fill="currentColor"/> Watch walkthrough</button>
            <a className="button button-primary" href={LIVE_URL} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </div>

      <nav className="more" aria-label="Other projects">
        <h2>More projects</h2>
        <div>{others.map(o => <a className="panel" key={o.dir} href={o.href} {...(o.href.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}><span>{o.note}</span><strong>{o.dir}</strong><ArrowRight size={18}/></a>)}</div>
      </nav>
    </main>

    <dialog ref={dialog} className="video-dialog" aria-label="SFECAPP walkthrough" onClose={e => e.currentTarget.querySelector('video').pause()} onClick={e => e.target === dialog.current && close()}>
      <button className="close" onClick={close} aria-label="Close video"><X/></button>
      <Walkthrough/>
    </dialog>

    <footer className="h-wrap h-foot"><span>© {new Date().getFullYear()} Khushboo Saini</span><a href="#home">Back to home</a></footer>
  </div>
}
