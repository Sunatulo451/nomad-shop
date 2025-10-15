const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args))
const bodyParser = require('body-parser')
const { Low } = require('lowdb')
const { JSONFile } = require('lowdb/node')
const path = require('path')

const app = express()
const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })

app.use(cors())
app.use(bodyParser.json())

// Serve frontend built files when available
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')))

// Lowdb setup
const adapter = new JSONFile(path.join(__dirname, 'data', 'db.json'))
const db = new Low(adapter, { products: [], messages: [] })

async function initDB(){
  await db.read()
  db.data = db.data || { products: [], messages: [] }
  if(!db.data.products.length){
    db.data.products.push(...require('./data/products.json'))
    await db.write()
  }
}
initDB()

app.get('/api/products', async (req, res)=>{
  await db.read()
  res.json(db.data.products)
})

// Telegram webhook endpoint
app.post('/webhook', async (req, res) => {
  const { message } = req.body
  
  if (message) {
    const chatId = message.chat.id
    const text = message.text
    const token = process.env.TELEGRAM_BOT_TOKEN || '8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4'
    
    let responseText = ''
    
    if (text === '/start') {
      responseText = `👋 Привет! Добро пожаловать в Nomad Clothing!

🛍️ Наш магазин: ${process.env.RAILWAY_PUBLIC_DOMAIN || 'http://localhost:4000'}

📱 Здесь вы можете:
• Посмотреть каталог товаров
• Связаться с нами
• Получить консультацию

💬 Напишите /help для получения помощи`
    } else if (text === '/help') {
      responseText = `🆘 Помощь по боту:

/start - Начать работу с ботом
/help - Показать это сообщение
/catalog - Посмотреть каталог товаров
/contact - Связаться с нами

🌐 Наш сайт: ${process.env.RAILWAY_PUBLIC_DOMAIN || 'http://localhost:4000'}`
    } else if (text === '/catalog') {
      responseText = `🛍️ Наш каталог:

🧥 Nomad Jacket — Midnight - 149€
👕 Nomad Shirt — Sand - 69€

🌐 Полный каталог: ${process.env.RAILWAY_PUBLIC_DOMAIN || 'http://localhost:4000'}`
    } else if (text === '/contact') {
      responseText = `📞 Связаться с нами:

🌐 Сайт: ${process.env.RAILWAY_PUBLIC_DOMAIN || 'http://localhost:4000'}
💬 Форма обратной связи на сайте
📧 Или просто напишите ваш вопрос здесь!`
    } else {
      responseText = `🤔 Не понимаю команду "${text}"

Напишите /help для получения списка команд`
    }
    
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          chat_id: chatId, 
          text: responseText,
          parse_mode: 'HTML'
        })
      })
    } catch (e) {
      console.error('Error sending message:', e)
    }
  }
  
  res.json({ ok: true })
})

app.post('/api/contact', async (req,res)=>{
  const { name, email, message } = req.body
  const token = process.env.TELEGRAM_BOT_TOKEN || '8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4'
  const chatId = process.env.TELEGRAM_CHAT_ID || '1111128814'
  const text = `Новое сообщение с сайта:\nИмя: ${name}\nEmail: ${email}\nСообщение: ${message}`
  try{
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ chat_id: chatId, text })
    })
  }catch(e){ console.error(e) }

  res.json({ ok:true })
})

// Socket.IO chat
io.on('connection', socket =>{
  console.log('socket connected', socket.id)
  socket.on('join', ({room})=> socket.join(room))
  socket.on('message', async (m)=>{
    io.emit('message', m)
    await db.read()
    db.data.messages.push({ ...m, time: Date.now() })
    await db.write()
  })
})

const PORT = process.env.PORT || 4000
server.listen(PORT, ()=> console.log('Server listening', PORT))
