import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const text = "I studied mathematics, I'm doing an MCA, and I build for the web from end to end: the interface you see, the logic behind it, and the data underneath. Right now I'm exploring how AI can make software more useful."

function Word({ children, progress, from, to }) {
  const opacity = useTransform(progress, [from, to], [.16, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export default function Statement() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return <p className="statement" ref={ref}>{reduce ? text : words.map((w, i) => (
    <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>{w}</Word>
  ))}</p>
}
