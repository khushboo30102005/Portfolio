import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import { img, LIVE_URL } from '../sfecapp/data.js'
import Chat from '../bot/Chat.jsx'

const AvenArt = () => <svg viewBox="0 0 420 320" className="art" role="img" aria-label="Diagram of an assistant choosing between tools">
  <g className="wires"><path d="M70 160H170M250 140L330 70M250 160H340M250 180L330 250M210 200C200 290 90 270 70 185"/></g>
  {[[50,160,'You'],[350,60,'Search'],[365,160,'Tools'],[350,260,'Reply']].map(([x,y,l]) => <g key={l}><circle cx={x} cy={y} r="30" className="node"/><text x={x} y={y+5}>{l}</text></g>)}
  <circle cx="210" cy="160" r="46" className="node core"/><text x="210" y="166" className="core-t">Aven</text>
</svg>

const SiteArt = () => <svg viewBox="0 0 420 320" className="art" role="img" aria-label="Sketch of a website being assembled">
  <rect x="30" y="30" width="360" height="260" rx="14" className="node"/><path className="wires solid" d="M30 74H390"/>
  {[56,76,96].map(x => <circle key={x} cx={x} cy="52" r="5" className="dot"/>)}
  <rect className="block b1" x="56" y="96" width="190" height="22" rx="5"/><rect className="block b2" x="56" y="130" width="150" height="12" rx="4"/>
  <rect className="block b3 lime" x="56" y="160" width="84" height="28" rx="6"/><rect className="block b2" x="264" y="96" width="102" height="92" rx="8"/>
  {[56,162,268].map((x,i) => <rect key={x} className={`block b${i+1}`} x={x} y="212" width="98" height="56" rx="8"/>)}
</svg>

const BotArt = () => <a href="#/projects/whatsapp-bot" className="bot-peek" aria-label="Open the WhatsApp Order Bot case study"><Chat limit={4}/></a>

const projects = [
  { name: 'SFECAPP', kind: 'Cloud drive, live', text: 'A secure drive with per-user storage limits, file sharing, temporary workspaces that clean up after themselves, AI file insights and verified Premium payments.', stack: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Redis', 'Backblaze B2', 'Razorpay'] },
  { name: 'WhatsApp Order Bot', kind: 'AI automation, working prototype', text: 'A restaurant assistant on WhatsApp. Customers see the menu, ask questions and order in plain messages, and an AI agent replies for the staff.', stack: ['n8n', 'WhatsApp Cloud API', 'Google Gemini', 'Google Sheets'], Art: BotArt, link: '#/projects/whatsapp-bot', label: 'View case study', internal: true },
  { name: 'Aven', kind: 'AI assistant, experimental', text: 'An assistant for exploring conversational workflows, tool calling and practical problem-solving on a Python stack.', stack: ['Python', 'LangChain', 'LangGraph', 'Hugging Face'], Art: AvenArt, link: 'https://github.com/khushboo30102005', label: 'Explore GitHub' },
  { name: 'Rock One Solutions', kind: 'Company website, team project', text: 'A responsive website presenting technology services. I contribute to its development and write technical blog content with the team.', stack: ['JavaScript', 'React', 'Responsive UI', 'Technical writing'], Art: SiteArt, link: 'https://github.com/khushboo30102005/Rock-One-Solutions', label: 'View repository' },
]

const pinnable = () => window.matchMedia('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)').matches

export default function Work() {
  const outer = useRef(null), track = useRef(null)
  const [pin, setPin] = useState(pinnable)
  const [dist, setDist] = useState(0)
  const distance = useRef(0)
  distance.current = dist
  useEffect(() => {
    const check = () => setPin(pinnable())
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  // Measure only once the sideways layout is in place.
  useLayoutEffect(() => {
    if (!pin) return setDist(0)
    const measure = () => setDist(Math.max(0, track.current.scrollWidth - document.documentElement.clientWidth))
    const watch = new ResizeObserver(measure)
    watch.observe(track.current)
    watch.observe(document.documentElement)
    measure()
    return () => watch.disconnect()
  }, [pin])
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform(() => -scrollYProgress.get() * distance.current)

  // Keyboard users: bring a focused off-screen project into view.
  const reveal = i => {
    if (!dist) return
    const top = outer.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + dist * (i / (projects.length - 1)) })
  }

  return <section id="projects" ref={outer} className={pin ? 'work pinned' : 'work'} style={pin ? { height: `calc(100vh + ${dist}px)` } : undefined}>
    <div className="work-stick">
      <div className="h-wrap work-head"><h2>Things I've built</h2>{pin && <p>Keep scrolling to move sideways.</p>}</div>
      <motion.div className="work-track" ref={track} style={{ x: pin ? x : 0 }}>
        {projects.map(({ Art, ...p }, i) => <article className="slide" key={p.name} onFocus={() => reveal(i)}>
          <div className="slide-visual">{Art ? <Art/> : <a href="#/projects/sfecapp" className="shot" aria-label="Open the SFECAPP case study"><img src={img('drive-dark')} alt="SFECAPP My Drive screen in dark mode"/><span><Play size={14} fill="currentColor"/> Watch the walkthrough</span></a>}</div>
          <div className="slide-copy">
            <p className="kind">{p.kind}</p><h3>{p.name}</h3><p>{p.text}</p>
            <ul>{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
            <div className="actions">{Art
              ? p.internal ? <a className="button button-primary" href={p.link}>{p.label}</a> : <a className="button button-quiet" href={p.link} target="_blank" rel="noreferrer">{p.label} <ArrowUpRight size={17}/></a>
              : <><a className="button button-primary" href="#/projects/sfecapp">View case study</a><a className="button button-quiet" href={LIVE_URL} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={17}/></a></>}</div>
          </div>
        </article>)}
      </motion.div>
      {pin && <div className="work-bar"><motion.i style={{ scaleX: scrollYProgress }}/></div>}
    </div>
  </section>
}
