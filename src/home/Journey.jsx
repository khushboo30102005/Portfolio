import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { Briefcase, GraduationCap, Hammer, Sigma } from 'lucide-react'

const steps = [
  { when: 'Completed', title: 'BSc in Mathematics', text: 'Analytical thinking, structured problem-solving and a strong quantitative foundation.', tags: ['Mathematics', 'Problem-solving'], Icon: Sigma },
  { when: '2025 to now', title: 'Master of Computer Applications', text: 'A stronger foundation in software development and applied computing.', tags: ['Software development', 'Applied computing'], Icon: GraduationCap },
  { when: 'September 2026 to now', title: 'AI Engineer Intern, Rock One Solutions', text: 'Working across AI engineering and software engineering: exploring how AI can add to real products, building for the web, and learning how a team takes an idea through to release.', tags: ['AI engineering', 'Software engineering', 'Web development', 'Team collaboration'], Icon: Briefcase },
  { when: 'Next floor', title: 'Still building', text: 'Going deeper into the things that make software hold up.', tags: ['TypeScript', 'System design', 'DSA', 'Practical AI'], Icon: Hammer },
]

// A winding route through the milestones; a paper plane follows it as you scroll.
function buildRoute(points) {
  return points.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = points[i], mid = (py + y) / 2
    return `${d}C${px} ${mid} ${x} ${mid} ${x} ${y}`
  }, `M${points[0][0]} ${points[0][1]}`)
}

export default function Journey() {
  const box = useRef(null), path = useRef(null), plane = useRef(null), trail = useRef(null)
  const reduce = useReducedMotion()
  const [geo, setGeo] = useState(null)
  const [reached, setReached] = useState(0)
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.6', 'end 0.6'] })

  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current, narrow = el.clientWidth < 760
      const mid = narrow ? 18 : el.clientWidth / 2, swing = narrow ? 9 : 62
      const nodes = [...el.querySelectorAll('ol > li')].map((li, i) => [mid + (i % 2 ? swing : -swing), li.offsetTop + li.offsetHeight / 2])
      setGeo({ w: el.clientWidth, h: el.clientHeight, nodes, d: buildRoute([[mid, 0], ...nodes, [mid, el.clientHeight]]) })
    }
    const watch = new ResizeObserver(measure)
    watch.observe(box.current)
    measure()
    return () => watch.disconnect()
  }, [])

  const fly = p => {
    const line = path.current
    if (!line || !geo) return
    const total = line.getTotalLength()
    // find the point on the route level with the scroll position, so the plane stays on screen
    let lo = 0, hi = total
    for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; line.getPointAtLength(m).y < p * geo.h ? lo = m : hi = m }
    const at = line.getPointAtLength(lo), next = line.getPointAtLength(Math.min(total, lo + 2)), back = line.getPointAtLength(Math.max(0, lo - 2))
    plane.current.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${Math.atan2(next.y - back.y, next.x - back.x) * 180 / Math.PI})`)
    trail.current.style.strokeDasharray = `${lo} ${total}`
    setReached(geo.nodes.filter(([, y]) => y <= at.y + 4).length)
  }
  useMotionValueEvent(scrollYProgress, 'change', p => !reduce && fly(p))
  useEffect(() => { fly(reduce ? 1 : scrollYProgress.get()) }, [geo, reduce])

  return <div className="journey" ref={box}>
    {geo && <svg className="route" width={geo.w} height={geo.h} aria-hidden="true">
      <path ref={path} d={geo.d} className="route-plan"/>
      <path ref={trail} d={geo.d} className="route-flown"/>
      {geo.nodes.map(([x, y], i) => <g key={y} className={i < reached ? 'stop on' : 'stop'}><circle cx={x} cy={y} r="15"/><circle cx={x} cy={y} r="5"/></g>)}
      <g ref={plane}><circle r="26" className="plane-glow"/><path className="plane" d="M18 0L-14 -13L-7 0L-14 13Z"/></g>
    </svg>}
    <ol>{steps.map(({ Icon, ...s }, i) => <li key={s.title} className={i < reached ? 'on' : undefined}>
      <article>
        <header><Icon size={20}/><span>{s.when}</span></header>
        <h3>{s.title}</h3><p>{s.text}</p>
        <ul>{s.tags.map(t => <li key={t}>{t}</li>)}</ul>
      </article>
    </li>)}</ol>
  </div>
}
