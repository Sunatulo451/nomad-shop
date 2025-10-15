# Настройка Telegram интеграции

## Ваш бот уже настроен! 🤖

**Имя бота:** ClothS  
**Username:** @fashionkiiiillllabot  
**Bot ID:** 8498960758

## Как получить ваш Chat ID:

### Шаг 1: Напишите боту
1. Откройте Telegram
2. Найдите бота: @fashionkiiiillllabot
3. Нажмите "START" или отправьте любое сообщение

### Шаг 2: Получите Chat ID
```bash
cd backend
node get-chat-id.js
```

### Шаг 3: Обновите конфигурацию
После получения Chat ID, обновите файлы:

**В docker-compose.yml:**
```yaml
environment:
  - TELEGRAM_BOT_TOKEN=8498960758:AAE39WNRmOvBEMJD49LeQh8WRI2xtIH9bS4
  - TELEGRAM_CHAT_ID=ВАШ_CHAT_ID
```

**В server.js (строка 43):**
```javascript
const chatId = process.env.TELEGRAM_CHAT_ID || 'ВАШ_CHAT_ID'
```

## Тестирование

1. Запустите сервер:
```bash
cd backend && npm start
```

2. Откройте http://localhost:4000

3. Заполните форму "Связаться с нами" на главной странице

4. Проверьте, что сообщение пришло в Telegram!

## Функции бота

- ✅ Отправка сообщений с сайта в Telegram
- ✅ Ссылки на бота в навигации
- ✅ Кнопки "Написать" на карточках товаров
- ✅ Чат виджет с ссылкой на Telegram

## Дополнительные возможности

Для полной интеграции можно добавить:
- Webhook для получения сообщений от пользователей
- Автоматические ответы
- Уведомления о заказах
- Интеграцию с Telegram Payments
