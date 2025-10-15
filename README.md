# Nomad Shop — Fullstack Clothing Store (scaffold)

В этом архиве:
- frontend/ — Vite + React + TypeScript + Tailwind (scaffold)
- backend/ — Express + Socket.IO + lowdb
- Dockerfile.frontend, Dockerfile.backend, docker-compose.yml — для быстрого запуска через Docker
- Пример интеграции Telegram: `/api/contact` отправляет сообщение владельцу через Bot API (нужны TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID)

## Быстрый старт (локально)
1. Установи зависимости и запусти:
   - Backend: `cd backend && npm install && npm start`
   - Frontend (dev): `cd frontend && npm install && npm run dev`
2. Для production: `cd frontend && npm run build`, затем `cd backend && npm start` — сервер отдаёт `frontend/dist`.

## Docker
1. Установи Docker и Docker Compose.
2. В корне репозитория запусти `docker-compose up --build`.
3. Frontend будет доступен по `http://localhost:8080` (nginx), backend на `http://localhost:4000`.

## Telegram Mini App (scaffold)
- Файл `frontend/src/telegram-webapp.tsx` — пример страницы, которую можно открыть внутри Telegram как WebApp.
- Чтобы сделать её реальной, нужно зарегистрировать домен у BotFather (setdomain) и разместить собранную страницу по HTTPS.

Если хочешь — могу:
- Добавить real CI/CD (GitHub Actions) и конфигурацию для автоматического деплоя,
- Сгенерировать релизный zip (готово — в `nomad-shop.zip`),
- Дополнить WebApp: авторизация Telegram, подпись запросов, корзина, и пример бэкенда для приема purchase.

