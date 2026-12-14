import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

// Short opening screen: blocks stack up, then the curtain lifts. Shown once per visit.
export const introSeen = () => { try { return sessionStorage.getItem('intro') === '1' } catch { return false } }

export default function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !introSeen())
  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => {
      try { sessionStorage.setItem('intro', '1') } catch { /* storage blocked: intro just replays */ }
      setShow(false)
    }, reduce ? 0 : 1700)
    return () => clearTimeout(t)
  }, [show, reduce])

  return <AnimatePresence>{show && !reduce && (
    <motion.div className="intro" onClick={() => setShow(false)} exit={{ y: '-100%' }} transition={{ duration: .75, ease: [.76, 0, .24, 1] }}>
      <div className="intro-blocks" aria-hidden="true">{[0, 1, 2].map(i => (
        <motion.i key={i} initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 + i * .22, type: 'spring', stiffness: 320, damping: 22 }} />
      ))}</div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>Khushboo Saini is building…</motion.p>
    </motion.div>
  )}</AnimatePresence>
}
