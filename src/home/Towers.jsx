import { useState } from 'react'

// Each skill area is a building; each floor is one tool.
const towers = [
  { name: 'Frontend', floors: ['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS'], note: 'Interfaces that are clear and responsive. Used in SFECAPP and the Rock One Solutions website.' },
  { name: 'Backend', floors: ['Node.js', 'Express.js', 'REST APIs', 'Authentication'], note: 'The logic behind the screen. SFECAPP runs on Node.js and Express 5.' },
  { name: 'Data', full: 'Data & infrastructure', floors: ['MongoDB', 'Redis', 'Cloud storage', 'Git & GitHub'], note: 'Where things are kept and how they ship. SFECAPP uses MongoDB, Redis and Backblaze B2.' },
  { name: 'AI / ML', floors: ['Python', 'LangChain', 'LangGraph', 'RAG basics'], note: 'My current focus. Aven, my AI assistant, is built with these.' },
]

export default function Towers() {
  const [active, setActive] = useState(0)
  const t = towers[active]
  return <div className="city">
    <div className="towers">{towers.map((tower, i) => (
      <button key={tower.name} className={`tower tower-${i}${i === active ? ' is-lit' : ''}`} aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
        <span className="antenna" aria-hidden="true"/>
        <span className="floors">{[...tower.floors].reverse().map((f, k) => <span className="floor" key={f} style={{ transitionDelay: `${(tower.floors.length - 1 - k) * 70}ms` }}>{f}</span>)}</span>
        <span className="tower-name">{tower.name}</span>
      </button>
    ))}</div>
    <div className="tower-panel" aria-live="polite"><h3>{t.full || t.name}</h3><p>{t.note}</p></div>
  </div>
}
