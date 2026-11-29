import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { flows } from './data.js'

const LANE_GAP = 230
const TOP = 70
const ROW = 46

// Step-through sequence diagrams (sign-in and payment)
export default function Flows() {
  const [key, setKey] = useState('login')
  const flow = flows[key]
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const total = flow.steps.length

  useEffect(() => { setStep(0); setPlaying(false) }, [key])
  useEffect(() => {
    if (!playing) return
    if (step >= total - 1) { setPlaying(false); return }
    const id = setTimeout(() => setStep((s) => s + 1), 1700)
    return () => clearTimeout(id)
  }, [playing, step, total])

  const lanes = flow.lanes
  const laneX = (i) => 115 + i * LANE_GAP
  const width = laneX(lanes.length - 1) + 115
  const height = TOP + total * ROW + 40
  const rowY = (i) => TOP + 24 + i * ROW

  return (
    <div className="flows">
      <div className="flow-tabs" role="tablist">
        {Object.entries(flows).map(([k, f]) => (
          <button key={k} role="tab" aria-selected={k === key} className={k === key ? 'pill active' : 'pill'} onClick={() => setKey(k)}>{f.label}</button>
        ))}
        <span className="flow-note">{flow.note}</span>
      </div>

      <div className="flow-card">
        <div className="flow-scroll">
          <svg viewBox={`0 0 ${width} ${height}`} className="flow-svg" role="img" aria-label={`${flow.label} sequence diagram`} style={{ minWidth: 760 }}>
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker>
            </defs>
            {lanes.map((l, i) => (
              <g key={l}>
                <rect x={laneX(i) - 70} y={8} width={140} height={38} rx={9} className="lane-box" />
                <text x={laneX(i)} y={32} textAnchor="middle" className="lane-label">{l}</text>
                <line x1={laneX(i)} y1={50} x2={laneX(i)} y2={height - 12} className="lane-line" />
              </g>
            ))}
            {flow.steps.map((s, i) => {
              const y = rowY(i)
              const visible = i <= step
              const cls = `seq ${i === step ? 'current' : ''} ${visible ? 'shown' : ''} ${s.dashed ? 'dashed' : ''}`
              const x1 = laneX(s.from), x2 = laneX(s.to)
              return (
                <g key={i} className={cls} onClick={() => { setStep(i); setPlaying(false) }} style={{ cursor: 'pointer' }}>
                  {s.from === s.to
                    ? <path d={`M${x1} ${y - 10}h46q16 0 16 12t-16 12h-44`} fill="none" markerEnd="url(#arr)" />
                    : <line x1={x1} y1={y} x2={x2 + (x2 > x1 ? -3 : 3)} y2={y} markerEnd="url(#arr)" />}
                  <text x={s.from === s.to ? x1 + 70 : (x1 + x2) / 2} y={s.from === s.to ? y + 4 : y - 9} textAnchor={s.from === s.to ? 'start' : 'middle'} className="seq-label">{`${i + 1}. ${s.label}`}</text>
                  <rect x={Math.min(x1, x2) - 10} y={y - 22} width={Math.abs(x2 - x1) + 20 + (s.from === s.to ? 260 : 0)} height={ROW - 4} fill="transparent" />
                </g>
              )
            })}
          </svg>
        </div>

        <div className="flow-panel">
          <div className="flow-step-text">
            <span className="eyebrow">STEP {step + 1} OF {total}</span>
            <strong>{flow.steps[step].label}</strong>
            <p>{flow.steps[step].text}</p>
          </div>
          <div className="flow-controls">
            <button className="icon-btn" onClick={() => { setPlaying(false); setStep(Math.max(0, step - 1)) }} aria-label="Previous step"><ChevronLeft size={18} /></button>
            <button className="button button-primary small" onClick={() => { if (step >= total - 1) setStep(0); setPlaying(!playing) }}>
              {playing ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Play flow</>}
            </button>
            <button className="icon-btn" onClick={() => { setPlaying(false); setStep(Math.min(total - 1, step + 1)) }} aria-label="Next step"><ChevronRight size={18} /></button>
            <button className="icon-btn" onClick={() => { setPlaying(false); setStep(0) }} aria-label="Restart"><RotateCcw size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}
