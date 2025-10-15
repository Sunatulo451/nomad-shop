// Простой скрипт для настройки webhook
// Запустите: node setup-webhook-simple.js YOUR_RAILWAY_URL

const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args))

const BOT_TOKEN = '8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4'
const webhookUrl = process.argv[2]

if (!webhookUrl) {
  console.log('❌ Укажите URL вашего Railway приложения')
  console.log('Пример: node setup-webhook-simple.js https://nomad-shop-production.railway.app')
  process.exit(1)
}

async function setupWebhook() {
  try {
    console.log('🔧 Настройка webhook...')
    console.log('URL:', webhookUrl + '/webhook')
    
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl + '/webhook' })
    })
    
    const data = await response.json()
    
    if (data.ok) {
      console.log('✅ Webhook установлен успешно!')
      console.log('🤖 Теперь бот @fashionkiiiillllabot будет отвечать на команды!')
      console.log('📱 Попробуйте написать боту: /start')
    } else {
      console.log('❌ Ошибка:', data.description)
    }
  } catch (error) {
    console.error('❌ Ошибка:', error.message)
  }
}

setupWebhook()
