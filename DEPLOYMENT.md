# Деплой Fortune Wheel на Railway

## Шаг 1: Установка Railway CLI

```bash
npm install -g @railway/cli
```

## Шаг 2: Логин в Railway

```bash
railway login
```

## Шаг 3: Инициализация проекта

```bash
railway init
```

Выбери "Create new project" и дай ему имя (например, "fortune-wheel")

## Шаг 4: Добавь переменные окружения

```bash
# Backend
railway variables set PORT=4000
railway variables set SESSION_SECRET=your-super-secret-key-here
railway variables set REDIS_URL=redis://redis:6379

# Frontend
railway variables set NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
```

## Шаг 5: Деплой

```bash
railway up
```

## Шаг 6: Получи URL

```bash
railway domain
```

---

## Альтернатива: Деплой через Railway Dashboard

1. Зайди на [railway.app](https://railway.app)
2. Нажми "New Project"
3. Выбери "Deploy from GitHub repo"
4. Выбери свой репозиторий
5. Railway автоматически определит `docker-compose.yml`
6. Добавь переменные окружения в Settings
7. Deploy!

---

## Важно:

Railway автоматически создаст 3 сервиса из `docker-compose.yml`:
- Frontend (Next.js)
- Backend (Express)
- Redis

Каждый сервис получит свой внутренний URL. Нужно будет обновить `NEXT_PUBLIC_API_URL` на URL бэкенда.

---

## Стоимость:

Railway дает $5 бесплатных кредитов в месяц. Этого хватит для тестирования.
