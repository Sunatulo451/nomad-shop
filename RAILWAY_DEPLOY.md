# 🚀 Деплой на Railway

## Шаг 1: Подготовка

1. **Установите Railway CLI:**
```bash
npm install -g @railway/cli
```

2. **Войдите в аккаунт:**
```bash
railway login
```

## Шаг 2: Деплой

1. **Инициализируйте проект:**
```bash
railway init
```

2. **Добавьте переменные окружения:**
```bash
railway variables set TELEGRAM_BOT_TOKEN=8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4
railway variables set TELEGRAM_CHAT_ID=1111128814
```

3. **Деплой:**
```bash
railway up
```

## Шаг 3: Настройка Webhook

После деплоя получите URL вашего приложения и настройте webhook:

```bash
# Получите URL приложения
railway domain

# Настройте webhook (замените YOUR_URL на ваш URL)
node backend/setup-webhook.js https://YOUR_URL.railway.app/webhook
```

## Шаг 4: Тестирование

1. **Проверьте сайт:** Откройте URL вашего приложения
2. **Протестируйте бота:** Напишите `/start` боту @fashionkiiiillllabot
3. **Проверьте форму:** Отправьте сообщение через форму на сайте

## Команды бота

- `/start` - Приветствие и основная информация
- `/help` - Список команд
- `/catalog` - Каталог товаров
- `/contact` - Контактная информация

## Переменные окружения

- `TELEGRAM_BOT_TOKEN` - Токен вашего бота
- `TELEGRAM_CHAT_ID` - Ваш Chat ID
- `RAILWAY_PUBLIC_DOMAIN` - Автоматически устанавливается Railway

## Мониторинг

```bash
# Просмотр логов
railway logs

# Статус приложения
railway status
```

## Обновление

```bash
# После изменений в коде
railway up
```

---

**После деплоя бот будет работать 24/7 и отвечать на команды!** 🤖
