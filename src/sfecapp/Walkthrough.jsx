import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { chapters, POSTER, VIDEO } from './data.js'

// Native video + clickable chapters that seek and highlight as it plays
export default function Walkthrough() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  const onTime = () => {
    const t = ref.current.currentTime
    let a = 0
    chapters.forEach((c, i) => { if (t >= c.t - 0.05) a = i })
    if (a !== active) setActive(a)
  }
  const seek = (t) => {
    const v = ref.current
    v.currentTime = t
    v.play().catch(() => {})
  }

  return (
    <div className="walkthrough">
      <div className="video-frame">
        <video ref={ref} controls playsInline preload="metadata" poster={POSTER} onTimeUpdate={onTime} aria-label="SFECAPP walkthrough video">
          <source src={VIDEO} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="chapters" role="list" aria-label="Video chapters">
        <span className="chapters-title">CHAPTERS</span>
        {chapters.map((c, i) => (
          <button key={c.label} role="listitem" className={i === active ? 'chapter active' : 'chapter'} onClick={() => seek(c.t)}>
            <Play size={11} fill="currentColor" />
            <span className="chapter-time">{Math.floor(c.t / 60)}:{String(Math.floor(c.t % 60)).padStart(2, '0')}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
