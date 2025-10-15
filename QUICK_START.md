# 🚀 Быстрый запуск Nomad Shop

## ✅ Что уже настроено:

- **Backend:** Express + Socket.IO + lowdb (порт 4000)
- **Frontend:** Vite + React + TypeScript + Tailwind
- **Telegram Bot:** @fashionkiiiillllabot (токен настроен)
- **Docker:** Готовые конфигурации

## 🏃‍♂️ Запуск (локально):

### 1. Backend
```bash
cd backend
npm install
npm start
```

### 2. Frontend (production)
```bash
cd frontend
npm install
npm run build
```

### 3. Откройте сайт
http://localhost:4000

## 🐳 Запуск (Docker):

```bash
docker-compose up --build
```

- Frontend: http://localhost:8080
- Backend: http://localhost:4000

## 📱 Telegram интеграция:

1. **Напишите боту:** @fashionkiiiillllabot
2. **Получите Chat ID:** `cd backend && node get-chat-id.js`
3. **Обновите конфигурацию** (см. TELEGRAM_SETUP.md)

## 🛠️ Функции:

- ✅ Каталог товаров
- ✅ Форма обратной связи (отправка в Telegram)
- ✅ Чат в реальном времени
- ✅ Responsive дизайн
- ✅ 3D модели товаров
- ✅ Telegram WebApp scaffold

## 📁 Структура:

```
nomad-shop/
├── backend/          # Express сервер
├── frontend/         # React приложение
├── docker-compose.yml
├── TELEGRAM_SETUP.md # Настройка Telegram
└── QUICK_START.md    # Эта инструкция
```

## 🔧 Настройка:

- **Telegram:** См. TELEGRAM_SETUP.md
- **Товары:** Редактируйте backend/data/products.json
- **Стили:** Tailwind CSS в frontend/src/
- **API:** backend/server.js

---

**Готово к использованию!** 🎉
