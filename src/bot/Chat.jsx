import { motion } from 'framer-motion'
import './chat.css'

// Replay of a real test conversation with the bot.
const messages = [
  { me: true, text: 'Hello' },
  { text: 'Welcome to ROCK Restaurant 🍽️\nHow can I help you today?\n🛒 Place an order\nℹ️ FAQ / Information\n📦 Check order / stock' },
  { me: true, text: 'Do you have vegetarian options?' },
  { text: 'Yes, we serve a variety of vegetarian thalis and meals 🥗\nWould you like to place an order or check our stock?' },
  { me: true, text: 'yes show me menu please' },
  { text: 'Here is our current menu:\n• Veg Thali (10 left)\n• Paneer Thali (15 left)\n• Dal Tadka Meal (12 left)\n• Chole Bhature (8 left)\n• Rajma Chawal (20 left)' },
  { me: true, text: 'Chole Bhature' },
  { text: 'Great choice! 😋\nCan you please tell me your name and the quantity you’d like to order?' },
  { me: true, text: 'my name is khushboo and order 1 plate' },
  { text: 'Your order for Chole Bhature (x1) is confirmed ✅\nThank you, Khushboo! It will be ready soon. 🍽️✨' },
  { me: true, text: 'okay thanks' },
  { text: 'You’re welcome! 😊\nLet me know if you need anything else. Have a great meal! 🍽️✨' },
]

export default function Chat({ limit = messages.length }) {
  return <div className="chat">
    <div className="chat-head"><i>R</i><span><strong>ROCK Restaurant</strong><small>Automated assistant</small></span></div>
    <div className="chat-body" tabIndex={limit === messages.length ? 0 : undefined}>
      {messages.slice(0, limit).map((m, i) => <motion.p key={i} className={m.me ? 'bubble me' : 'bubble'}
        initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * .25 }}>{m.text}</motion.p>)}
    </div>
  </div>
}
