import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Mouse-driven 3D tilt. Falls back to a flat card on touch devices (no mouse events fire).
export default function Tilt({ children, className = '', max = 8 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 160, damping: 18 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max * 1.2, max * 1.2]), spring)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.div ref={ref} className={className} style={{ rotateX, rotateY, transformPerspective: 1100 }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.div>
  )
}
