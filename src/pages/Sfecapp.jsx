import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Brain, Cloud, CreditCard, ExternalLink, FolderKanban, Hourglass, Lock, Menu, Play, Search, ShieldCheck, Share2, X } from 'lucide-react'
import Tilt from '../sfecapp/Tilt.jsx'
import Showcase from '../sfecapp/Showcase.jsx'
import Walkthrough from '../sfecapp/Walkthrough.jsx'
import Architecture from '../sfecapp/Architecture.jsx'
import Flows from '../sfecapp/Flows.jsx'
import QuotaLab from '../sfecapp/QuotaLab.jsx'
import { GITHUB_URL, img, LIVE_URL } from '../sfecapp/data.js'

const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' } } }
const reveal = { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: .2 }, variants: fade }

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.3, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

function Heading({ eyebrow, title, note }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><div className="heading-row"><h2>{title}</h2>{note && <p>{note}</p>}</div></div>
}

const problems = [
  { icon: FolderKanban, problem: 'Files scattered across devices and inboxes are hard to manage and easy to lose.', solution: 'One secure drive with folders, previews, trash and restore, and a storage meter you can trust.' },
  { icon: Hourglass, problem: 'Temporary group access is awkward to grant, track and take back.', solution: 'Ephemeral workspaces with roles that expire on their own, then archive or clean up automatically.' },
  { icon: Search, problem: 'Finding a document by what it says, rather than what it is called, is hard.', solution: 'AI insights summarise and tag each file, and smart search finds them by meaning.' },
]

const features = [
  { icon: Cloud, title: 'Smart drive', text: 'Streaming uploads, folders, rename and move, in-app viewer, bulk actions and a Ctrl + K command search.' },
  { icon: Share2, title: 'Sharing & notifications', text: 'Viewer or editor access per file, with a notification bell that is stored on the server.' },
  { icon: Hourglass, title: 'Ephemeral workspaces', text: 'Invitations, roles, an activity log and automatic expiry with archive or delete clean-up.' },
  { icon: Brain, title: 'AI file insights', text: 'Summaries, categories and tags per file, and smart search, powered by a local language model.' },
  { icon: Lock, title: 'Secure by design', text: 'E-mail OTP, password + OTP or Google sign-in, with revocable server-side sessions.' },
  { icon: CreditCard, title: 'Free & Premium', text: '1 GB free, or 30 GB Premium for ₹49 per 30 days, with Razorpay checkout and server-verified payments.' },
]

const highlights = [
  { title: 'Atomic storage quotas', text: 'Quota is enforced on the server in one atomic step. Parallel and dishonest uploads cannot exceed it.' },
  { title: 'OTP brute-force protection', text: 'One-time codes are stored as a keyed HMAC hash with a maximum of 5 attempts, in Redis.' },
  { title: 'Revocable sessions', text: 'Sessions live on the server, so they can be revoked, and sessions of deleted accounts stop working.' },
  { title: 'Verified payments', text: 'Premium activates only after the signature is verified. Webhooks are idempotent, so there is no double activation.' },
  { title: 'The server is the authority', text: 'Quotas, prices, roles and expiry are decided on the server, never trusted from the browser.' },
  { title: 'Hardened API', text: 'helmet, CORS, rate limiters and Zod validation on every request.' },
]

const suites = [['Auth', 32], ['Storage', 25], ['Payments', 15], ['Workspace', 8]]

const stack = [
  ['Frontend', ['React 19', 'Vite', 'React Router', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Express 5', 'Mongoose', 'Zod']],
  ['Data', ['MongoDB Atlas', 'Redis Cloud', 'Backblaze B2']],
  ['Services', ['Razorpay', 'Google Sign-in', 'Nodemailer', 'Ollama']],
  ['Hosting', ['Vercel', 'Render']],
]

const nextUp = ['Folder sharing', 'Share links', 'Hosted AI with user consent', 'Custom domain and live-mode payments', 'Real-time collaboration']

const navItems = [['Demo', 'demo'], ['Explore', 'explore'], ['Features', 'features'], ['Try it', 'try'], ['Architecture', 'architecture'], ['Security', 'security']]

export default function Sfecapp() {
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = 'SFECAPP — Case study · Khushboo Saini'
    return () => { document.title = prev }
  }, [])

  const go = (id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <div className="site-shell case-page">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />

      <header className="topbar">
        <a className="back-link" href="#/"><ArrowLeft size={17} /> Portfolio</a>
        <nav className={menu ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, id]) => <button key={id} className="nav-btn" onClick={() => go(id)}>{label}</button>)}
          <a className="nav-cta" href={LIVE_URL} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={16} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X /> : <Menu />}</button>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="case-hero section-wrap">
          <motion.div className="case-hero-copy" initial="hidden" animate="visible" variants={fade}>
            <span className="feature-badge"><span className="pulse-dot" /> CASE STUDY · LIVE PROJECT</span>
            <h1>SFECAPP<span className="hero-period">.</span></h1>
            <p className="case-lead"><span className="gradient-text">Smart File &amp; Ephemeral Collaboration System</span></p>
            <p className="hero-description">A secure cloud drive where you store and organise files, share them with exactly the right people, and open temporary workspaces that clean up after themselves. Protected by two-step sign-in and server-side checks on every request.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={LIVE_URL} target="_blank" rel="noreferrer">Open live app <ExternalLink size={17} /></a>
              <button className="button button-quiet" onClick={() => go('demo')}><Play size={15} fill="currentColor" /> Watch walkthrough</button>
            </div>
            <div className="tag-row">{['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Redis', 'Backblaze B2', 'Razorpay'].map((t) => <span key={t}>{t}</span>)}</div>
          </motion.div>
          <motion.div className="case-hero-art" initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <Tilt className="tilt-card">
              <img src={img('drive-dark')} alt="SFECAPP My Drive screen" />
            </Tilt>
            <div className="floating-card float-a"><span className="stack-label">AI INSIGHT</span><strong>Invoice · billing</strong><span className="stack-mini">Summary and tags, generated per file</span></div>
            <div className="floating-card float-b"><span className="stack-label">WORKSPACE</span><strong>Launch review</strong><span className="chip-warn">Expires in 2 days · auto-cleanup</span></div>
          </motion.div>
        </section>

        {/* ---------- Stats ---------- */}
        <section className="section-wrap stats-strip">
          <div className="stat"><strong><CountUp to={80} /></strong><span>automated server tests, all passing</span></div>
          <div className="stat"><strong><CountUp to={7} /></strong><span>app areas: Drive, Trash, Shared, Workspaces, Settings, Pricing, Admin</span></div>
          <div className="stat"><strong><CountUp to={30} suffix=" GB" /></strong><span>Premium storage, with quotas enforced atomically</span></div>
          <div className="stat"><strong><CountUp to={3} /></strong><span>ways to sign in: e-mail OTP, password + OTP, Google</span></div>
        </section>

        {/* ---------- Video ---------- */}
        <section className="section-wrap case-section" id="demo">
          <Heading eyebrow="01 / SEE IT IN ACTION" title="A one-minute walkthrough." note="From sign-in to Premium payments. Jump to any chapter with a click." />
          <motion.div {...reveal}><Walkthrough /></motion.div>
        </section>

        {/* ---------- Showcase ---------- */}
        <section className="section-wrap case-section" id="explore">
          <Heading eyebrow="02 / EXPLORE THE APP" title="Click through every screen." note="Pick a section, flip between views, or let it autoplay. Click any screenshot to enlarge it." />
          <motion.div {...reveal}><Showcase /></motion.div>
        </section>

        {/* ---------- Problem / solution ---------- */}
        <section className="section-wrap case-section">
          <Heading eyebrow="03 / WHY IT EXISTS" title={'Three everyday problems,\none focused product.'} />
          <div className="ps-grid">
            {problems.map((p, i) => (
              <motion.div className="ps-card" key={p.problem} {...reveal} transition={{ delay: i * .08 }}>
                <span className="skill-icon"><p.icon size={22} /></span>
                <span className="ps-label">THE PROBLEM</span><p className="ps-problem">{p.problem}</p>
                <span className="ps-label good">THE ANSWER</span><p>{p.solution}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section className="section-wrap case-section" id="features">
          <Heading eyebrow="04 / WHAT IT DOES" title="Everything a modern drive needs." note="Built end-to-end: interface, API, database, storage, payments and AI." />
          <div className="feature-grid">
            {features.map((f, i) => (
              <motion.div className="feature-card" key={f.title} {...reveal} transition={{ delay: (i % 3) * .08 }}>
                <span className="skill-icon"><f.icon size={22} /></span>
                <h3>{f.title}</h3><p>{f.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ---------- Quota lab ---------- */}
        <section className="section-wrap case-section" id="try">
          <Heading eyebrow="05 / TRY IT YOURSELF" title="Can you break the storage quota?" note="Upload files, or fire five uploads at once. See how the server decides." />
          <motion.div {...reveal}><QuotaLab /></motion.div>
        </section>

        {/* ---------- Architecture ---------- */}
        <section className="section-wrap case-section" id="architecture">
          <Heading eyebrow="06 / HOW IT IS BUILT" title="A three-tier architecture." note="React on Vercel, an Express API on Render, and managed data services behind it." />
          <motion.div {...reveal}><Architecture /></motion.div>
        </section>

        {/* ---------- Flows ---------- */}
        <section className="section-wrap case-section" id="security">
          <Heading eyebrow="07 / SECURITY IN MOTION" title="Step through the critical flows." note="Press play, or click any step, to follow sign-in and payments." />
          <motion.div {...reveal}><Flows /></motion.div>
          <div className="highlight-grid">
            {highlights.map((h, i) => (
              <motion.div className="highlight" key={h.title} {...reveal} transition={{ delay: (i % 3) * .06 }}>
                <ShieldCheck size={20} /><div><strong>{h.title}</strong><p>{h.text}</p></div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ---------- Testing ---------- */}
        <section className="section-wrap case-section">
          <Heading eyebrow="08 / TESTED" title="80 tests, all passing." note="Tests run against in-memory fakes of MongoDB, Redis and Backblaze B2, so they are fast and repeatable." />
          <motion.div className="tests" {...reveal}>
            {suites.map(([name, n]) => (
              <div className="test-row" key={name}>
                <span>{name}</span>
                <div className="test-bar"><motion.i initial={{ width: 0 }} whileInView={{ width: `${(n / 32) * 100}%` }} viewport={{ once: true }} transition={{ duration: .9, ease: 'easeOut' }} /></div>
                <strong>{n}</strong>
              </div>
            ))}
            <p className="tests-note">Regression tests cover quota bypass, OTP brute force and sessions of deleted accounts. Payments were also checked manually in Razorpay test mode: success, failure, cancel, duplicate webhook and refund.</p>
          </motion.div>
        </section>

        {/* ---------- Stack + roadmap ---------- */}
        <section className="section-wrap case-section">
          <Heading eyebrow="09 / STACK & WHAT'S NEXT" title="Tools used, and where it goes next." />
          <div className="stack-grid">
            <motion.div className="stack-card" {...reveal}>
              {stack.map(([k, items]) => (
                <div className="stack-row" key={k}><span>{k}</span><div className="project-tags">{items.map((i) => <span key={i}>{i}</span>)}</div></div>
              ))}
            </motion.div>
            <motion.div className="stack-card roadmap" {...reveal} transition={{ delay: .08 }}>
              <span className="eyebrow">ROADMAP</span>
              <ul>{nextUp.map((n) => <li key={n}><span className="meta-dot" />{n}</li>)}</ul>
              <p className="tests-note">Current scope: only files can be shared (not folders), AI runs on a local model server, and payments are in test mode with no auto-renewal.</p>
            </motion.div>
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="contact-section">
          <div className="section-wrap contact-inner">
            <div>
              <span className="eyebrow">TRY SFECAPP</span>
              <h2>See it running<br /><span className="gradient-text">for yourself.</span></h2>
              <p>Open the live app, or head back to the portfolio for more of my work.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={LIVE_URL} target="_blank" rel="noreferrer">Open live app <ExternalLink size={17} /></a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
              <a href="#projects">Back to projects <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#/"><span className="brand-mark">K<span>.</span></span><span>KHUSHBOO <i>SAINI</i></span></a><span>SFECAPP case study</span><span>© {new Date().getFullYear()} Khushboo Saini</span></footer>
    </div>
  )
}
