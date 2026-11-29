import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Brain, CreditCard, Database, Globe, HardDrive, KeyRound, Layers, Mail, RefreshCw, Server, Zap } from 'lucide-react'
import { nodes, tiers } from './data.js'

const nodeIcons = { spa: Globe, api: Server, sweepers: RefreshCw, ai: Brain, mongo: Database, redis: Zap, b2: HardDrive, razorpay: CreditCard, google: KeyRound, ollama: Layers, smtp: Mail }

// Clickable three-tier architecture diagram
export default function Architecture() {
  const [sel, setSel] = useState('api')
  const n = nodes[sel]
  const Icon = nodeIcons[sel]
  return (
    <div className="arch">
      <div className="arch-diagram">
        {tiers.map((tier, ti) => (
          <div key={tier.id}>
            <div className={`tier tier-${tier.id}`}>
              <div className="tier-head"><strong>{tier.name}</strong><span>{tier.host}</span></div>
              <div className="tier-nodes">
                {tier.nodes.map((id) => {
                  const I = nodeIcons[id]
                  return (
                    <button key={id} className={sel === id ? 'node active' : 'node'} onClick={() => setSel(id)} onMouseEnter={() => setSel(id)} aria-pressed={sel === id}>
                      <I size={18} /><span>{nodes[id].title}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            {ti < tiers.length - 1 && <div className="tier-link"><ArrowDown size={18} /><span>{ti === 0 ? 'HTTPS /api proxy' : 'queries · cache · files · payments'}</span></div>}
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.aside key={sel} className="arch-detail" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <span className="skill-icon"><Icon size={24} /></span>
          <h3>{n.title}</h3>
          <span className="arch-sub">{n.sub}</span>
          <p>{n.text}</p>
          <span className="arch-tip">Hover or tap any block to explore</span>
        </motion.aside>
      </AnimatePresence>
    </div>
  )
}
