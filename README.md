# Справочник иностранного студента УГНТУ

Мультиязычное веб-приложение для иностранных студентов УГНТУ.

Текущая архитектура:
- `frontend` — React + Vite
- `backend` — Node.js + Hono + SQLite
- `backend/sql` — основной источник данных и переводов
- `backend/data/ugntu.sqlite` — локальная рабочая база, собираемая из SQL

Поддерживаемые языки:
- `ru`, `en`, `zh`, `ar`, `fr`, `es`, `tk`, `uz`, `tg`, `kk`

## Установка

```bash
npm run install:all
```

Для Python smoke-тестов:

```bash
pip install -r tests/requirements.txt
python -m playwright install chromium
```

## Запуск

Запуск фронтенда и бэкенда вместе:

```bash
npm run dev
```

Запуск по отдельности:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

## Порты

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`

## Docker

Проект запускается двумя контейнерами:
- `frontend` — Nginx со статической сборкой React
- `backend` — Node.js/Hono API
- `sqlite_data` — volume для `backend/data/ugntu.sqlite`

Запуск:

```bash
docker compose up --build -d
```

Остановка:

```bash
docker compose down
```

Остановка с удалением volume базы:

```bash
docker compose down -v
```

## API

| Метод | Endpoint | Описание |
|---|---|---|
| GET | `/api/departments` | Краткий список отделов |
| GET | `/api/department/:id` | Полная информация по отделу |
| GET | `/api/freshmen-info` | Информация для поступающих |
| GET | `/api/health` | Проверка состояния сервера |

## Основные разделы

1. Отдел международных связей
2. Отдел по работе с иностранными учащимися
3. Отдел визово-миграционного сопровождения
4. Общежития
5. Поступающим

## Тесты

API-тесты:

```bash
pytest tests/test_api.py
```

UI-тесты:

```bash
pytest tests/test_ui.py
```

Быстрый smoke-runner:

```bash
python tests/run_all_tests.py
```

## Сборка

```bash
npm run build
```

## Технологии

Frontend:
- React 18
- TypeScript
- Vite
- Radix UI
- Lucide React

Backend:
- Node.js
- Hono
- TypeScript
- better-sqlite3

## Примечания

- Запросы фронтенда к API идут через `/api`.
- В dev-режиме Vite проксирует `/api` на `http://localhost:8080`.
- Источник правды для контента — SQL-файлы в `backend/sql`.
- Локальная база `backend/data/ugntu.sqlite` может быть пересобрана из этих SQL-файлов.
- Runtime-переводы в TypeScript удалены: данные теперь хранятся только в SQL.
