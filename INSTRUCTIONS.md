# УГНТУ 1 — Инструкция по запуску

## Архитектура

Проект состоит из **2 сервисов**:

```
┌─────────────────────────────────────────┐
│           УГНТУ 1 Application           │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────┐    ┌───────────────┐  │
│  │   Frontend   │───▶│    Backend    │  │
│  │  (React)     │    │  (Hono API)   │  │
│  │  Port 3000   │    │  Port 8080    │  │
│  └──────────────┘    └──────┬────────┘  │
│                             │           │
│                    ┌────────▼────────┐  │
│                    │  SQLite (файл)  │  │
│                    │  Docker volume  │  │
│                    └─────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

| # | Сервис | Технология | Порт |
|---|--------|-----------|------|
| 1 | **Backend** | Hono (Node.js) + SQLite | 8080 |
| 2 | **Frontend** | React + Vite + Nginx | 3000 |

## Быстрый запуск

### Docker (рекомендуется)

```powershell
cd "C:\Users\Huseyn\Desktop\УГНТУ 1"
docker-compose up -d
```

Проверка статуса:

```powershell
docker ps
```

Оба контейнера должны быть в статусе `Up`:
- `ugntu-backend` — healthy
- `ugntu-frontend` — running

### Локальный запуск (без Docker)

```powershell
# Terminal 1 — Backend
cd backend
npm install
npm run dev

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

## Доступ

| Сервис | URL |
|--------|-----|
| Приложение | http://localhost:3000 |
| Backend API | http://localhost:8080/api/health |

## API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/api/health` | Проверка сервера |
| GET | `/api/departments` | Все отделы |
| GET | `/api/department/:id` | Отдел по ID (с FAQ и правилами) |
| GET | `/api/freshmen-info` | Информация для поступающих |

## Структура проекта

```
УГНТУ 1/
├── docker-compose.yml
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── src/
│       ├── App.tsx
│       └── components/
│           ├── Sidebar.tsx
│           ├── LanguageSelector.tsx
│           ├── DepartmentCard.tsx
│           └── FreshmenInfo.tsx
└── backend/
    ├── Dockerfile
    ├── src/
    │   ├── index.ts          # Hono API сервер
    │   └── db/
    │       ├── index.ts      # Инициализация SQLite
    │       └── faqTranslationFixes.ts
    └── sql/                  # SQL-файлы данных (загружаются при старте)
        ├── ugntu_international.sql
        ├── ugntu_students.sql
        ├── ugntu_visa.sql
        ├── ugntu_dormitory.sql
        ├── ugntu_freshmen_info.sql
        └── faq_translation_fixes.sql
```

## Управление сервисами

```powershell
# Остановка
docker-compose down

# Пересборка после изменений
docker-compose up -d --build

# Логи
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Поддерживаемые языки (10 штук)

`ru` `en` `zh` `ar` `fr` `es` `tk` `uz` `tg` `kk`

Мультиязычность реализована в БД: каждое текстовое поле хранится в 10 вариантах (`name_ru`, `name_en`, ...).

## Планируется (не реализовано)

RAG-чатбот: FastAPI + Qdrant + RouterAI LLM. Описание — в [CHATBOT.md](CHATBOT.md).
