# 🤖 Telegram Bot + Railway Deploy

## Проблема решена!

Ваш бот не реагировал на команды, потому что он работал только локально. Теперь настроен деплой на Railway для работы 24/7.

## 🚀 Быстрый деплой

### Вариант 1: Автоматический скрипт
```bash
./deploy.sh
```

### Вариант 2: Ручной деплой

1. **Установите Railway CLI:**
```bash
npm install -g @railway/cli
```

2. **Войдите в аккаунт:**
```bash
railway login
```

3. **Деплой:**
```bash
railway init
railway variables set TELEGRAM_BOT_TOKEN=8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4
railway variables set TELEGRAM_CHAT_ID=1111128814
railway up
```

4. **Настройте webhook:**
```bash
# Получите URL
railway domain

# Настройте webhook (замените YOUR_URL)
node backend/setup-webhook.js https://YOUR_URL.railway.app/webhook
```

## 🎯 Что добавлено

### Команды бота:
- `/start` - Приветствие и основная информация
- `/help` - Список команд
- `/catalog` - Каталог товаров  
- `/contact` - Контактная информация

### Webhook endpoint:
- `/webhook` - Обрабатывает сообщения от Telegram

### Автоматические ответы:
- Бот отвечает на все команды
- Показывает ссылку на сайт
- Предоставляет помощь пользователям

## 📱 Тестирование

После деплоя:

1. **Напишите боту:** @fashionkiiiillllabot
2. **Команда:** `/start`
3. **Ожидаемый ответ:** Приветствие с информацией о магазине

## 🔧 Файлы конфигурации

- `railway.json` - Конфигурация Railway
- `nixpacks.toml` - Настройки сборки
- `deploy.sh` - Автоматический скрипт деплоя
- `backend/setup-webhook.js` - Настройка webhook

## 🌐 После деплоя

- ✅ Бот работает 24/7
- ✅ Отвечает на команды
- ✅ Сайт доступен по HTTPS
- ✅ Форма обратной связи работает
- ✅ Webhook настроен автоматически

---

**Теперь ваш бот будет отвечать на все команды!** 🎉
