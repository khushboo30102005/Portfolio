import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react'

const EMAIL = 'khushboo30102005@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState('')
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Copied') } catch { setCopied('Select the address to copy it') }
    setTimeout(() => setCopied(''), 2500)
  }
  // No backend: the form hands the message to the visitor's own email app.
  const send = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${f.get('name')}`)}&body=${encodeURIComponent(f.get('message'))}`
  }
  return <div className="h-wrap contact-grid">
    <div>
      <h2>Let's build something.</h2>
      <p className="lead">I'm happy to connect, exchange ideas and explore opportunities to build and learn together.</p>
      <div className="mail-card"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><button onClick={copy}>{copied === 'Copied' ? <Check size={16}/> : <Copy size={16}/>} Copy email</button></div>
      <p className="copied" role="status">{copied}</p>
      <div className="socials">
        <a href="https://github.com/khushboo30102005" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a>
        <a href="https://www.linkedin.com/in/khushboo-saini-819241389/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a>
      </div>
    </div>
    <form className="form" onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name"/></label>
      <label>Message<textarea name="message" required rows="5" placeholder="What would you like to talk about?"/></label>
      <button className="button button-primary" type="submit">Open in your email app</button>
    </form>
  </div>
}
