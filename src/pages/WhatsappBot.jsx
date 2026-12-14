import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react'
import Header from '../home/Header.jsx'
import Chat from '../bot/Chat.jsx'
import { BASE } from '../sfecapp/data.js'
import '../home/home.css'
import '../sfecapp/case.css'
import '../bot/bot.css'

const steps = [
  ['Receive', 'The WhatsApp Cloud API passes each incoming message to n8n.'],
  ['Filter', 'Only real customer messages continue to the agent.'],
  ['Think', 'A Gemini-powered agent reads the message with short-term memory of the chat.'],
  ['Act', 'It reads the inventory and FAQ sheets, and can add orders to the order sheet.'],
  ['Reply', 'The answer goes back to the customer on WhatsApp.'],
]

const features = [
  'Shows the menu with the quantity left, read from a Google Sheet.',
  'Answers restaurant questions such as timings, location, delivery and offers from an FAQ sheet.',
  'Collects name, dish and quantity, then confirms the order in the chat.',
  'Remembers the conversation, so "Chole Bhature" is understood as an order choice.',
]

export default function WhatsappBot() {
  useEffect(() => {
    const prev = document.title
    document.title = 'WhatsApp Order Bot — Case study · Khushboo Saini'
    return () => { document.title = prev }
  }, [])

  return <div className="home case">
    <Header current="projects"/>
    <main className="h-wrap">
      <div className="case-top">
        <a className="back" href="#projects"><ArrowLeft size={16}/> Back to projects</a>
        <span className="live"><i/> Working prototype</span>
      </div>

      <section className="case-title bot-title">
        <div>
          <ul>{['n8n', 'WhatsApp Cloud API', 'Google Gemini', 'Google Sheets'].map(t => <li key={t}>{t}</li>)}</ul>
          <h1>WhatsApp Order Bot</h1>
          <p className="sub">AI ordering assistant for restaurants</p>
          <p className="quote">Customers order, check the menu and ask questions in a chat they already use.</p>
          <h2>The problem</h2>
          <p className="lede">Restaurant staff answer the same questions and take orders by hand, often at their busiest hours. This assistant replies automatically and keeps orders in one sheet.</p>
        </div>
        <Chat/>
      </section>

      <section className="bot-section">
        <h2>How a message travels</h2>
        <ol className="steps">{steps.map(([title, text], i) => <li className="panel" key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <figure className="panel flow">
          <a href={`${BASE}whatsapp-bot/workflow.webp`} target="_blank" rel="noreferrer"><img src={`${BASE}whatsapp-bot/workflow.webp`} alt="n8n workflow: WhatsApp trigger, message filter, AI agent with Gemini, memory and Google Sheets tools, then send message"/></a>
          <figcaption>The workflow in n8n. Select the image to view it full size.</figcaption>
        </figure>
      </section>

      <section className="bot-section panel">
        <h2>What it handles</h2>
        <ul className="checks">{features.map(f => <li key={f}><CircleCheck size={18}/>{f}</li>)}</ul>
      </section>

      <nav className="more" aria-label="Other projects">
        <h2>More projects</h2>
        <div>
          <a className="panel" href="#/projects/sfecapp"><span>Cloud drive</span><strong>SFECAPP</strong><ArrowRight size={18}/></a>
          <a className="panel" href="https://github.com/khushboo30102005/Rock-One-Solutions" target="_blank" rel="noreferrer"><span>Company website</span><strong>Rock One Solutions</strong><ArrowRight size={18}/></a>
        </div>
      </nav>
    </main>
    <footer className="h-wrap h-foot"><span>© {new Date().getFullYear()} Khushboo Saini</span><a href="#home">Back to home</a></footer>
  </div>
}
