import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, RotateCcw, UploadCloud, Zap } from 'lucide-react'
import { plans, sampleFiles } from './data.js'

const fmt = (mb) => (mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${Math.round(mb * 10) / 10} MB`)

// A tiny simulation of the server-side atomic quota reservation
export default function QuotaLab() {
  const [plan, setPlan] = useState('free')
  const [files, setFiles] = useState([])
  const [log, setLog] = useState([])
  const usedRef = useRef(0)
  const limit = plans[plan].gb * 1024
  const used = files.reduce((s, f) => s + f.mb, 0)
  const pct = Math.min(100, (used / limit) * 100)
  const state = pct > 90 ? 'danger' : pct > 65 ? 'warn' : 'ok'

  const push = (entry) => setLog((l) => [{ id: Math.random(), ...entry }, ...l].slice(0, 6))

  // Reserve-then-commit: the check and the increment happen as ONE step, never separately
  const reserve = (f, lim, who) => {
    if (usedRef.current + f.mb > lim) return false
    usedRef.current += f.mb
    setFiles((cur) => [...cur, { ...f, id: Math.random() }])
    return true
  }
  const upload = (f) => {
    const ok = reserve(f, limit, 'single')
    push(ok ? { ok, text: `${f.name} (${fmt(f.mb)}) uploaded` } : { ok, text: `${f.name} (${fmt(f.mb)}) rejected — would exceed the ${plans[plan].gb} GB quota` })
  }
  const parallel = () => {
    const batch = Array.from({ length: 5 }, (_, i) => ({ name: `part-${i + 1}.bin`, mb: 300 }))
    let accepted = 0
    batch.forEach((f) => { if (reserve(f, limit, 'parallel')) accepted++ })
    push({ ok: accepted > 0, text: `5 parallel uploads of 300 MB: ${accepted} accepted, ${5 - accepted} rejected. Quota never exceeded.` })
  }
  const reset = () => { usedRef.current = 0; setFiles([]); setLog([]) }
  const switchPlan = (p) => { setPlan(p); reset() }

  return (
    <div className="quota">
      <div className="quota-main">
        <div className="quota-plans" role="tablist">
          {Object.entries(plans).map(([k, p]) => (
            <button key={k} role="tab" aria-selected={plan === k} className={plan === k ? 'pill active' : 'pill'} onClick={() => switchPlan(k)}>{p.name} · {p.gb} GB</button>
          ))}
        </div>

        <div className="meter-head"><strong>{fmt(used)}</strong><span>of {plans[plan].gb} GB used</span><em>{Math.round(pct)}%</em></div>
        <div className={`meter ${state}`}><motion.i animate={{ width: `${pct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>

        <p className="quota-label">Try uploading a file</p>
        <div className="quota-files">
          {sampleFiles.map((f) => (
            <button key={f.name} className="file-chip" onClick={() => upload(f)}><UploadCloud size={15} />{f.name}<span>{fmt(f.mb)}</span></button>
          ))}
        </div>
        <div className="quota-actions">
          <button className="button button-primary small" onClick={parallel}><Zap size={15} /> Fire 5 parallel uploads</button>
          <button className="button button-quiet small" onClick={reset}><RotateCcw size={15} /> Reset</button>
        </div>
      </div>

      <div className="quota-side">
        <span className="eyebrow">SERVER RESPONSES</span>
        <ul className="quota-log" aria-live="polite">
          <AnimatePresence initial={false}>
            {log.length === 0 && <li className="log-empty">Upload something to see how the server decides.</li>}
            {log.map((l) => (
              <motion.li key={l.id} className={l.ok ? 'ok' : 'bad'} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                {l.ok ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}<span>{l.text}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <p className="quota-note">This is a simulation of the idea used in the real app: the quota check and the reservation happen as a single atomic step on the server, so parallel or dishonest uploads can never push an account over its limit.</p>
      </div>
    </div>
  )
}
