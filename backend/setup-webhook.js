const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args))

const BOT_TOKEN = '8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4'

async function setupWebhook(webhookUrl) {
  try {
    console.log('Setting up webhook...')
    console.log('Webhook URL:', webhookUrl)
    
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: webhookUrl })
    })
    
    const data = await response.json()
    console.log('Webhook setup result:', data)
    
    if (data.ok) {
      console.log('✅ Webhook установлен успешно!')
    } else {
      console.log('❌ Ошибка установки webhook:', data.description)
    }
  } catch (error) {
    console.error('Error:', error.message)
  }
}

// Get webhook URL from command line argument
const webhookUrl = process.argv[2]

if (!webhookUrl) {
  console.log('Usage: node setup-webhook.js <webhook-url>')
  console.log('Example: node setup-webhook.js https://your-app.railway.app/webhook')
  process.exit(1)
}

setupWebhook(webhookUrl)
