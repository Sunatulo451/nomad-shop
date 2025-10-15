#!/bin/bash

echo "🚀 Деплой Nomad Shop на Railway..."

# Проверяем, установлен ли Railway CLI
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI не установлен. Установите: npm install -g @railway/cli"
    exit 1
fi

# Проверяем авторизацию
if ! railway whoami &> /dev/null; then
    echo "🔐 Войдите в Railway:"
    railway login
fi

echo "📦 Инициализация проекта..."
railway init

echo "🔧 Настройка переменных окружения..."
railway variables set TELEGRAM_BOT_TOKEN=8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4
railway variables set TELEGRAM_CHAT_ID=1111128814

echo "🚀 Деплой приложения..."
railway up

echo "🌐 Получение URL приложения..."
APP_URL=$(railway domain)

if [ -n "$APP_URL" ]; then
    echo "✅ Приложение развернуто: https://$APP_URL"
    echo "🔗 Настройка webhook..."
    node backend/setup-webhook.js "https://$APP_URL/webhook"
    echo "🎉 Готово! Бот работает на https://$APP_URL"
else
    echo "❌ Не удалось получить URL приложения"
fi
