import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, Cloud, Crown, Hourglass, LogIn, Maximize2, Pause, Play, Settings, Share2, Sparkles, Trash2, X } from 'lucide-react'
import { CLIP, img, screens } from './data.js'

const icons = { LogIn, Cloud, Share2, Hourglass, Trash2, Sparkles, Settings, Crown }
const STEP_MS = 5500

// Interactive screenshot explorer: tabs + view pills + autoplay + keyboard + full-screen viewer
export default function Showcase() {
  const wrapRef = useRef(null)
  const inView = useInView(wrapRef, { amount: 0.35 })
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [group, setGroup] = useState(0)
  const [view, setView] = useState(0)
  const [auto, setAuto] = useState(!reduced)
  const [zoom, setZoom] = useState(false)
  const screen = screens[group]
  const current = screen.views[view]

  const goGroup = useCallback((g) => { setGroup((g + screens.length) % screens.length); setView(0) }, [])
  const advance = useCallback(() => {
    if (view < screen.views.length - 1) setView(view + 1)
    else goGroup(group + 1)
  }, [view, screen, group, goGroup])
  const back = () => {
    if (view > 0) setView(view - 1)
    else { const g = (group - 1 + screens.length) % screens.length; setGroup(g); setView(screens[g].views.length - 1) }
  }

  // autoplay timer (restarts whenever the visible view changes)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (!auto || !inView || paused || zoom || current.video) return
    const id = setTimeout(advance, STEP_MS)
    return () => clearTimeout(id)
  }, [auto, inView, paused, zoom, advance, group, view, current])

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (zoom && e.key === 'Escape') return setZoom(false)
      if (!inView && !zoom) return
      if (e.key === 'ArrowRight') { setAuto(false); advance() }
      if (e.key === 'ArrowLeft') { setAuto(false); back() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const pick = (g) => { setAuto(false); goGroup(g) }
  const isLight = ['drive-light', 'register', 'login', 'pricing'].includes(current.key)

  return (
    <div className="showcase" ref={wrapRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="showcase-tabs" role="tablist" aria-label="App sections">
        {screens.map((s, i) => {
          const Icon = icons[s.icon]
          return (
            <button key={s.id} role="tab" aria-selected={i === group} className={i === group ? 'tab active' : 'tab'} onClick={() => pick(i)}>
              <Icon size={18} /><span>{s.label}</span>
              {i === group && auto && inView && !paused && !zoom && !current.video && <i key={`${group}-${view}`} className="tab-progress" style={{ animationDuration: `${STEP_MS}ms` }} />}
            </button>
          )
        })}
      </div>

      <div className="showcase-stage">
        <div className="showcase-viewport">
          <div className={isLight ? 'browser light' : 'browser'}>
            <div className="browser-bar"><i /><i /><i /><span>sfecapp</span>
              <button className="icon-btn" onClick={() => setZoom(true)} aria-label="View full size"><Maximize2 size={15} /></button>
            </div>
            <button className={current.video ? 'browser-body is-video' : 'browser-body'} onClick={() => setZoom(true)} aria-label="Open full size">
              <AnimatePresence mode="wait">
                {current.video ? (
                  <motion.video key={current.key} src={CLIP(current.video)} poster={img(current.key)} autoPlay muted playsInline loop={!auto}
                    onEnded={() => auto && advance()}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }} />
                ) : (
                  <motion.img key={current.key} src={img(current.key)} alt={`${screen.label}: ${current.label}`}
                    initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }} />
                )}
              </AnimatePresence>
            </button>
          </div>
          <div className="viewport-controls">
            <button className="icon-btn" onClick={() => { setAuto(false); back() }} aria-label="Previous"><ChevronLeft size={18} /></button>
            <button className="icon-btn" onClick={() => setAuto(!auto)} aria-label={auto ? 'Pause autoplay' : 'Start autoplay'}>{auto ? <Pause size={16} /> : <Play size={16} />}</button>
            <button className="icon-btn" onClick={() => { setAuto(false); advance() }} aria-label="Next"><ChevronRight size={18} /></button>
            <span className="hint">Use ← → keys · click the screen to enlarge</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div className="showcase-info" key={screen.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <span className="eyebrow">{String(group + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}</span>
            <h3>{screen.title}</h3>
            <p>{screen.text}</p>
            {screen.views.length > 1 && (
              <div className="view-pills" role="group" aria-label="Screens">
                {screen.views.map((v, i) => (
                  <button key={v.key} className={i === view ? 'pill active' : 'pill'} onClick={() => { setAuto(false); setView(i) }}>{v.label}</button>
                ))}
              </div>
            )}
            <ul className="check-list">{screen.points.map((p) => <li key={p}><Check size={16} />{p}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {zoom && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(false)} role="dialog" aria-modal="true" aria-label="Full size screenshot">
            <button className="lightbox-close" onClick={() => setZoom(false)} aria-label="Close"><X size={22} /></button>
            {current.video
              ? <motion.video src={CLIP(current.video)} autoPlay muted loop controls playsInline initial={{ scale: 0.96 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} />
              : <motion.img src={img(current.key)} alt={`${screen.label}: ${current.label}`} initial={{ scale: 0.96 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
