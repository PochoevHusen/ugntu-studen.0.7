# Архитектура веб-приложения УГНТУ 1

## Обзор системы

**УГНТУ 1** — это контейнеризованное мультиязычное веб-приложение для иностранных студентов Уфимского государственного нефтяного технического университета (УГНТУ/USPTU).

**Текущий статус:** ✅ Рабочее приложение с базой данных и API  
**Планируется:** 🔲 RAG-чатбот (документация готова, реализация в процессе)

### Технологический стек

#### Frontend
- **React 18** — UI библиотека (^18.3.1)
- **TypeScript** — типизация (^5.0.0)
- **Vite 6.3.5** — сборщик и dev-сервер
- **Tailwind CSS 4.1.3** — стилизация
- **Radix UI** — доступные компоненты (аккордеон ^1.2.3)
- **Lucide React** — иконки (^0.487.0)
- **Class Variance Authority** — варианты компонентов (^0.7.1)
- **React Markdown** — рендеринг markdown (^10.1.0)

#### Backend
- **Node.js 20** — среда выполнения (Alpine)
- **Hono 4.x** — легковесный веб-фреймворк (^4.0.0)
- **TypeScript** — типизация (^5.0.0)
- **pg 8.20** — PostgreSQL клиент (^8.20.0)
- **dotenv** — управление переменными окружения (^17.4.2)

#### База данных
- **PostgreSQL 16** — реляционная БД (Alpine)
- **Qdrant** — векторная БД (для RAG, планируется)

#### LLM/Embeddings (планируется)
- **RouterAI** — внешний OpenAI-совместимый API
- **Модели:** qwen/qwen3.5-9b (LLM), qwen/qwen3-embedding-8b (Embeddings)

#### Инфраструктура
- **Docker Compose** — оркестрация контейнеров
- **Nginx** — раздача статики + reverse proxy (Alpine)
- **Python 3.11** — RAG API (FastAPI, планируется)

---

## Диаграмма архитектуры (текущее состояние)

```mermaid
graph TB
    subgraph "Пользователь"
        Browser["🌐 Browser<br/>localhost:3000"]
    end

    subgraph "Docker Network: ugntu-network"
        subgraph "Frontend Container"
            Nginx["🔷 Nginx<br/>Port 80 → 3000"]
            React["⚛️ React App<br/>App.tsx + Components"]
        end

        subgraph "Backend Container"
            Hono["🟢 Hono API<br/>Node.js 20 + TypeScript<br/>Port 8080"]
        end

        subgraph "PostgreSQL Container"
            PG["🐘 PostgreSQL 16<br/>Port 5432"]
            Tables["📋 Tables:<br/>departments, faq,<br/>freshmen_info, rules"]
        end
    end

    Browser -->|HTTP Request| Nginx
    Nginx -->|React Static Files| React
    Nginx -->|Proxy /api/*| Hono

    Hono -->|SQL Queries| PG
    PG -->|Query Results| Hono
    Hono -->|JSON Response| Nginx
    Nginx -->|HTTP Response| Browser

    PG -.->|Stores| Tables

    classDef user fill:#e1f5ff,stroke:#0288d1,stroke-width:2px
    classDef frontend fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef backend fill:#e8f5e9,stroke:#388e3c,stroke-width:2px
    classDef db fill:#fce4ec,stroke:#c2185b,stroke-width:2px

    class Browser user
    class Nginx,React frontend
    class Hono backend
    class PG,Tables db
```

### 🔲 Планируемая архитектура (с RAG-чатботом)

```mermaid
graph TB
    subgraph "Docker Network: ugntu-network"
        subgraph "Frontend Container"
            Nginx["🔷 Nginx<br/>Port 80"]
            React["⚛️ React App"]
            ChatSidebar["💬 ChatSidebar.tsx<br/>(планируется)"]
        end

        subgraph "Backend Container"
            Hono["🟢 Hono API<br/>Port 8080"]
        end

        subgraph "RAG API Container"
            FastAPI["🟡 FastAPI<br/>Python 3.11<br/>Port 8001<br/>(планируется)"]
        end

        subgraph "Qdrant Container"
            Qdrant["🔶 Qdrant<br/>Port 6333<br/>(планируется)"]
        end

        subgraph "PostgreSQL Container"
            PG["🐘 PostgreSQL 16<br/>Port 5432"]
        end
    end

    subgraph "Внешние сервисы"
        RouterAI["🤖 RouterAI API<br/>https://routerai.ru/api/v1<br/>(планируется)"]
    end

    Browser --> Nginx
    Nginx --> React
    Nginx -->|Proxy /api/*| Hono
    Nginx -->|Proxy /rag/*| FastAPI
    
    React --> ChatSidebar
    ChatSidebar --> FastAPI
    
    Hono --> PG
    FastAPI --> Qdrant
    FastAPI --> RouterAI

    classDef planned fill:#fff9e6,stroke:#ffa000,stroke-width:2px,stroke-dasharray: 5 5
    class FastAPI,Qdrant,ChatSidebar,RouterAI planned
```

---

## Потоки данных

### 1. Основной контент (отделы, FAQ, поступающим)

```
┌─────────┐     GET /api/departments      ┌─────────┐
│ Browser │ ────────────────────────────▶ │ Nginx   │
│         │                               │ (Port 80)│
│         │ ◀──────────────────────────── │         │
│         │   JSON (multilingual)         │         │
└─────────┘                               └────┬────┘
                                               │
                                    Proxy /api/*
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │ Hono API    │
                                        │ (Port 8080) │
                                        └──────┬──────┘
                                               │
                                    SQL Queries (pg Pool)
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │ PostgreSQL  │
                                        │ (Port 5432) │
                                        └─────────────┘
```

**Шаги:**
1. React компонент при монтировании делает `fetch('/api/departments')`
2. Vite dev server (порт 3000) проксирует `/api/*` на `http://localhost:8080`
3. В production: Nginx проксирует запрос на `http://backend:8080/api/departments`
4. Hono выполняет SQL запрос к PostgreSQL через `pg.Pool`
5. Данные возвращаются в формате JSON с мультиязычными полями
6. React рендерит данные через `getText()` для текущего языка

**Пример запроса:**
```typescript
// App.tsx - useEffect при монтировании
const response = await fetch('/api/departments');
const result = await response.json();
setDepartments(result.data);
```

**Пример ответа:**
```json
{
  "success": true,
  "data": {
    "international": {
      "id": "international",
      "name": {
        "ru": "Отдел международных связей",
        "en": "International Relations Department",
        "zh": "国际关系部",
        "ar": "قسم العلاقات الدولية",
        "fr": "Département des relations internationales",
        "es": "Departamento de Relaciones Internacionales",
        "tk": "Halkara gatnaşyklar bölümi",
        "uz": "Xalqaro aloqalar bo'limi",
        "tg": "Шӯъбаи робитаҳои байналмилалӣ",
        "kk": "Халықаралық байланыс бөлімі"
      },
      "description": { "ru": "...", "en": "..." },
      "contacts": { "ru": "...", "en": "..." }
    }
  }
}
```

---

### 2. Загрузка конкретного отдела

```
┌─────────┐  GET /api/department/international  ┌─────────┐
│ Browser │ ──────────────────────────────────▶│ Nginx   │
│         │                                     │ (Port 80)│
│         │ ◀────────────────────────────────── │         │
│         │   Full department data (10 langs)   │         │
└─────────┘                                     └────┬────┘
                                                     │
                                          Proxy /api/*
                                                     │
                                                     ▼
                                              ┌─────────────┐
                                              │ Hono API    │
                                              │ (Port 8080) │
                                              └──────┬──────┘
                                                     │
                                          4 SQL Queries:
                                          1. SELECT * FROM departments
                                          2. SELECT * FROM faq
                                          3. SELECT * FROM rules_sections
                                          4. SELECT * FROM rules_items
                                                     │
                                                     ▼
                                              ┌─────────────┐
                                              │ PostgreSQL  │
                                              │ (Port 5432) │
                                              └─────────────┘
```

**Оптимизация:** Backend выполняет 4 параллельных SQL запроса и агрегирует данные перед возвратом.

---

### 3. Переключение языка

```
┌─────────┐  setLanguage('zh')  ┌───────────────┐
│ User    │ ──────────────────▶│ LanguageSel.  │
│ Select  │                     │ Component     │
└─────────┘                     └──────┬────────┘
                                       │
                                       ▼
                              App.setLanguage('zh')
                              (React state update)
                                       │
                                       ▼
                          Re-render all components
                          with new language prop
                                       │
                    ┌───────────────────┼───────────────────┐
                    ▼                   ▼                   ▼
              ┌──────────┐      ┌──────────────┐   ┌──────────────┐
              │ Sidebar  │      │DepartmentCard│   │ FreshmenInfo │
              │ (labels) │      │ (content)    │   │ (steps)      │
              └──────────┘      └──────────────┘   └──────────────┘
```

**Механизм:**
- **Нет API запросов** — все переводы уже загружены с сервера
- React перерисовывает компоненты с новым `language` prop
- `getText()` helper выбирает нужный язык из объекта:
  ```typescript
  const getText = (textObj: Record<string, string>) => {
    return textObj[language] || textObj['ru'] || textObj['en'] || '';
  };
  ```
- **Fallback chain:** запрошенный язык → русский → английский → пустая строка

---

### 🔲 Планируемый поток данных: RAG Чат-бот

```
┌─────────┐  POST /api/chat/query             ┌─────────┐
│ Browser │  {question: "...", language: "ru"}│ Nginx   │
│ (Chat)  │ ─────────────────────────────────▶│ (Port 80)│
│         │                                   └────┬────┘
│         │                             Proxy /api/*
│         │                                        │
│         │                                        ▼
│         │                                 ┌─────────────┐
│         │                                 │ Hono API    │
│         │                                 │ (Port 8080) │
│         │                                 └──────┬──────┘
│         │                              Proxy to RAG
│         │                                        │
│         │                                        ▼
│         │                                 ┌─────────────┐
│         │                                 │ FastAPI     │
│         │                                 │ (Port 8001) │
│         │                                 └──┬───┬──┬───┘
│         │                                    │   │  │
│         │                       ① Embed      │   │  │
│         │                                    ▼   │  │
│         │                                 ┌──────┐ │  │
│         │                                 │Qdrant│ │  │
│         │                                 └──┬───┘ │  │
│         │                                    │     │  │
│         │                       ② Search     │     │  │
│         │                                    ▼     │  │
│         │                                 ┌────────┐│  │
│         │                                 │Context ││  │
│         │                                 │Building││  │
│         │                                 └───┬────┘│  │
│         │                                     │     │  │
│         │                       ③ Generate    │     │  │
│         │                                     ▼     │  │
│         │                                 ┌─────────┐ │
│         │                                 │RouterAI │ │
│         │                                 │(External)│ │
│         │                                 └────┬────┘ │
│         │                                      │      │
│         │ ◀────────────────────────────────────┘      │
│         │   {answer: "...", sources: [...]}           │
└─────────┘                                             └─────────────┘
```

**Шаги RAG пайплайна (планируется):**

1. **Embedding:** Вопрос пользователя → `embed_query()` → RouterAI API → вектор 4096-dim
2. **Search:** Вектор → Qdrant `query_points(limit=5)` → Top-5 документов
3. **Context Building:** Найденные документы с метаданными
4. **Generation:** System prompt + Context + Question → RouterAI LLM → Ответ
5. **Response:** `{ answer, sources, query }` → отображение в чате

---

## Сервисы и порты

### Текущие сервисы (реализовано)

| # | Сервис | Технология | Порт | Контейнер | Статус |
|---|--------|-----------|------|-----------|--------|
| 1 | **PostgreSQL** | PostgreSQL 16 Alpine | 5432 | `postgres` | ✅ Работает |
| 2 | **Backend** | Node.js 20 + Hono | 8080 | `backend` | ✅ Работает |
| 3 | **Frontend** | React 18 + Nginx | 3000 → 80 | `frontend` | ✅ Работает |

### 🔲 Планируемые сервисы

| # | Сервис | Технология | Порт | Контейнер | Статус |
|---|--------|-----------|------|-----------|--------|
| 4 | **Qdrant** | Qdrant latest | 6333 (REST), 6334 (gRPC) | `qdrant` | 🔲 Планируется |
| 5 | **RAG API** | Python 3.11 + FastAPI | 8001 | `rag-api` | 🔲 Планируется |

---

## Схема базы данных (PostgreSQL)

### Таблицы

```
┌─────────────────────────────────────────┐
│              departments                │
├─────────────────────────────────────────┤
│ id (TEXT, PK)                           │
│ name_{lang} (TEXT) × 10 языков         │
│ description_{lang} (TEXT) × 10 языков  │
│ contacts_{lang} (TEXT) × 10 языков     │
│ staff_{lang} (TEXT) × 10 языков        │
│ working_hours_{lang} (TEXT) × 10 языков│
│ dorms_list_{lang} (TEXT) × 10 языков   │
│ check_in_info_{lang} (TEXT) × 10 языков│
│ rules_title_{lang} (TEXT) × 10 языков  │
│ rules_description_{lang} (TEXT) × 10   │
└─────────────────────────────────────────┘
              │
              ├────────────────────────────┐
              │                            │
              ▼                            ▼
┌─────────────────────────┐   ┌─────────────────────────┐
│           faq           │   │     rules_sections      │
├─────────────────────────┤   ├─────────────────────────┤
│ id (SERIAL, PK)         │   │ id (SERIAL, PK)         │
│ department_id (TEXT,FK) │   │ department_id (TEXT,FK) │
│ question_{lang} (TEXT)  │   │ title_{lang} (TEXT)     │
│ answer_{lang} (TEXT)    │   │ sort_order (INT)        │
│ sort_order (INT)        │   └────────────┬────────────┘
└─────────────────────────┘                │
                                           │
                                           ▼
                                ┌─────────────────────────┐
                                │       rules_items       │
                                ├─────────────────────────┤
                                │ id (SERIAL, PK)         │
                                │ section_id (INT, FK)    │
                                │ item_{lang} (TEXT)      │
                                │ sort_order (INT)        │
                                └─────────────────────────┘

┌─────────────────────────────────────────┐
│          freshmen_info                  │
├─────────────────────────────────────────┤
│ id (SERIAL, PK)                         │
│ title_{lang} (TEXT) × 10 языков        │
│ description_{lang} (TEXT) × 10 языков  │
└─────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│         freshmen_steps                  │
├─────────────────────────────────────────┤
│ id (SERIAL, PK)                         │
│ freshmen_info_id (INT, FK)              │
│ title_{lang} (TEXT) × 10 языков        │
│ content_{lang} (TEXT) × 10 языков      │
│ sort_order (INT)                        │
└─────────────────────────────────────────┘
```

### Особенности схемы

**Мультиязычность на уровне БД:**
- Каждая текстовая колонка дублируется на **10 языков**
- Пример: `name_ru`, `name_en`, `name_zh`, `name_ar`, `name_fr`, `name_es`, `name_tk`, `name_uz`, `name_tg`, `name_kk`
- **Плюсы:**
  - Быстрые запросы без JOIN с таблицей переводов
  - Простая схема для понимания
  - Легко добавлять новые данные через SQL
- **Минусы:**
  - Широкие таблицы (много колонок)
  - Сложно добавлять новые языки (требуется ALTER TABLE)
  - Не нормализованная схема (дублирование структуры)

**Инициализация данных:**
- SQL файлы монтируются в `/docker-entrypoint-initdb.d`
- Выполняются автоматически при первом запуске контейнера
- Порядок выполнения: `000_create_tables.sql` → `ugntu_*.sql` (по алфавиту)

**SQL файлы:**
```
backend/sql/
├── 000_create_tables.sql        # Создание пустых таблиц
├── ugntu_dormitory.sql          # Данные общежитий
├── ugntu_freshmen_info.sql      # Данные для поступающих
├── ugntu_international.sql      # Данные ОМС
├── ugntu_students.sql           # Данные ОРИУ
└── ugntu_visa.sql               # Данные визового отдела
```

---

## 🔲 Схема Qdrant коллекции (планируется)

> **Внимание:** Данный раздел описывает планируемую архитектуру RAG-системы. 
> В текущей версии проекта Qdrant ещё не реализован.

```
Collection: ugntu_rag
├── Vector Size: 4096
├── Distance: COSINE
├── Indexes: source_file (KEYWORD), chunk_type (KEYWORD)
│
└── Points (планируется ~95)
    ├── Point 0
    │   ├── Vector: [0.023, -0.045, ..., 0.012] (4096 dims)
    │   └── Payload:
    │       ├── content: "Вопрос: Как заселиться... Ответ: ..."
    │       ├── source_file: "Общежития.txt"
    │       └── chunk_type: "qa"
    │
    ├── Point 1
    │   ├── Vector: [...]
    │   └── Payload: {...}
    │
    └── ...
```

**Процесс ingestion (планируется):**
1. Документы разбиваются на чанки (~95 штук)
2. Каждый чанк эмбеддится через RouterAI Embedding API
3. Векторы загружаются в Qdrant с метаданными в payload
4. При поиске: запрос эмбеддится → Qdrant query → Top-5 результатов

---

## Зависимости между сервисами

### Текущие зависимости (реализовано)

```mermaid
graph LR
    PG["PostgreSQL"] -->|service_healthy| Backend
    Backend -->|running| Frontend

    style PG fill:#fce4ec,stroke:#c2185b
    style Backend fill:#e8f5e9,stroke:#388e3c
    style Frontend fill:#f3e5f5,stroke:#7b1fa2
```

**Порядок запуска:**
1. PostgreSQL (healthcheck: `pg_isready`)
2. Backend (ждёт healthcheck PostgreSQL)
3. Frontend (ждёт Backend)

### 🔲 Планируемые зависимости (с RAG)

```mermaid
graph LR
    PG["PostgreSQL"] -->|healthy| Backend
    Qdrant -->|running| RAG_API
    Backend -->|running| Frontend
    Backend -->|proxy| RAG_API

    style PG fill:#fce4ec,stroke:#c2185b
    style Qdrant fill:#e0f2f1,stroke:#00796b
    style Backend fill:#e8f5e9,stroke:#388e3c
    style RAG_API fill:#fff3e0,stroke:#f57c00
    style Frontend fill:#f3e5f5,stroke:#7b1fa2
```

**Планируемый порядок запуска:**
1. PostgreSQL + Qdrant (параллельно, нет зависимостей)
2. Backend (ждёт healthcheck PostgreSQL)
3. RAG API (ждёт Qdrant)
4. Frontend (ждёт Backend)

---

## Структура компонентов Frontend

### Иерархия компонентов

```
<App>  (App.tsx) — Главный компонент с state management
│
├── <header>  (sticky header)
│   ├── Logo (Globe icon + "УГНТУ" branding)
│   └── <LanguageSelector>  (10-language dropdown with flags)
│
├── <Sidebar>  (left navigation, responsive)
│   └── Menu items: Home, International, Students, Visa, Dormitory, Freshmen
│       (each with Lucide icon + multilingual label)
│
├── <main>  (content area)
│   │
│   ├── [currentPage === 'home']
│   │   ├── Hero banner (gradient blue)
│   │   ├── Department cards grid
│   │   └── Freshmen info teaser box
│   │
│   ├── [currentPage === 'freshmen']
│   │   └── <FreshmenInfo>
│   │       ├── Green gradient header
│   │       ├── Numbered step cards
│   │       └── Important info callout
│   │
│   └── [currentPage === department_id]
│       └── <DepartmentCard>
│           ├── Department name + description
│           ├── Contact information (parsed from text)
│           ├── Staff cards (if available)
│           ├── Working hours (if available)
│           ├── Dormitory list table (with Yandex Maps links)
│           ├── Check-in info
│           ├── Rules sections
│           ├── FAQ (Radix Accordion)
│           └── Yandex Maps iframe
│
└── <footer>  (copyright, multilingual)
```

### Реализованные компоненты

| Компонент | Файл | Описание | Статус |
|-----------|------|----------|--------|
| **App** | `src/App.tsx` | Главный компонент, state management, routing | ✅ Работает |
| **Sidebar** | `src/components/Sidebar.tsx` | Левая навигация (desktop + mobile) | ✅ Работает |
| **LanguageSelector** | `src/components/LanguageSelector.tsx` | Dropdown переключатель языков (10 языков + flags) | ✅ Работает |
| **DepartmentCard** | `src/components/DepartmentCard.tsx` | Детальная информация об отделе | ✅ Работает |
| **FreshmenInfo** | `src/components/FreshmenInfo.tsx` | Пошаговое руководство для поступающих | ✅ Работает |
| **DepartmentMap** | `src/components/DepartmentMap.tsx` | Yandex Maps виджет со всеми отделами | ⚠️ Не используется |
| **RightSidebar** | `src/components/RightSidebar.tsx` | Мобильная навигация (overlay) | ⚠️ Не используется |
| **Accordion** | `src/components/ui/accordion.tsx` | Radix UI аккордеон (для FAQ) | ✅ Работает |
| **cn() utility** | `src/components/ui/utils.ts` | Утилита для Tailwind классов | ✅ Работает |

### 🔲 Планируемые компоненты

| Компонент | Файл | Описание | Статус |
|-----------|------|----------|--------|
| **ChatSidebar** | `src/components/ChatSidebar.tsx` | Интерфейс чат-бота с RAG | 🔲 Не реализован |

---

## State Management

### Подход: React Local State (useState)

Приложение использует **локальный state React** без глобального хранилища. Все состояния подняты в компонент `App` и передаются через props.

### State в App.tsx

```typescript
const [currentPage, setCurrentPage] = useState<string>('home');
const [language, setLanguage] = useState<LanguageCode>('ru');
const [departments, setDepartments] = useState<Record<string, Department>>({});
const [freshmenData, setFreshmenData] = useState<FreshmenData | null>(null);
const [loading, setLoading] = useState(true);
const [sidebarOpen, setSidebarOpen] = useState(false);
const [currentDepartment, setCurrentDepartment] = useState<Department | null>(null);
const [departmentLoading, setDepartmentLoading] = useState(false);
```

### Поток данных

```
App.tsx (state)
  │
  ├─→ language ───────────────────────────────────┐
  │                                                ▼
  ├─→ <Sidebar language={language} />       (перевод меню)
  │                                               
  ├─→ <LanguageSelector language={language} onLanguageChange={setLanguage} />
  │
  ├─→ departments ────→ <DepartmentCard department={...} language={language} />
  │
  ├─→ freshmenData ───→ <FreshmenInfo data={freshmenData} language={language} />
  │
  └─→ currentPage ────→ условный рендеринг компонентов
```

### Особенности

- ✅ **Простота:** Нет необходимости в Redux/Zustand для такого размера приложения
- ⚠️ **Prop drilling:** State передаётся через несколько уровней компонентов
- ⚠️ **Перерендеринг:** При смене языка перерендериваются все компоненты
- 💡 **Рекомендация:** Для будущего чат-бота рассмотреть Context API для состояния чата

---

## Nginx конфигурация (Frontend)

```nginx
server {
    listen 80;

    # Static files (React build)
    location / {
        try_files $uri $uri/ /index.html;  # SPA support
    }

    # API proxy → Backend
    location /api/ {
        proxy_pass http://backend:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 🔲 RAG API proxy (планируется)
    # location /rag/ {
    #     proxy_pass http://rag-api:8001;
    #     proxy_set_header Host $host;
    # }

    # Assets caching
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

**Особенности:**
- ✅ **SPA routing:** `try_files` перенаправляет все запросы на `index.html`
- ✅ **API proxy:** Избегает CORS проблем, проксируя `/api/*` на backend
- ✅ **Кэширование:** Статические активы кэшируются на 1 год
- 🔲 **RAG proxy:** Закомментировано до реализации чат-бота
```

---

## Мультиязычность (i18n)

### Поддерживаемые языки (10)

| Код | Язык | Native Name | Флаг | CDN |
|-----|------|-------------|------|-----|
| ru | Russian | Русский | 🇷🇺 | flagcdn.com/w80/ru.png |
| en | English | English | 🇬🇧 | flagcdn.com/w80/gb.png |
| zh | Chinese | 中文 | 🇨🇳 | flagcdn.com/w80/cn.png |
| ar | Arabic | العربية | 🇸🇦 | flagcdn.com/w80/sa.png |
| fr | French | Français | 🇫🇷 | flagcdn.com/w80/fr.png |
| es | Spanish | Español | 🇪🇸 | flagcdn.com/w80/es.png |
| tk | Turkmen | Türkmençe | 🇹🇲 | flagcdn.com/w80/tm.png |
| uz | Uzbek | O'zbekcha | 🇺🇿 | flagcdn.com/w80/uz.png |
| tg | Tajik | Тоҷикӣ | 🇹🇯 | flagcdn.com/w80/tj.png |
| kk | Kazakh | Қазақша | 🇰🇿 | flagcdn.com/w80/kz.png |

### Механизм работы

#### 1. Хранение переводов в БД

Каждое текстовое поле хранит объект со всеми языками:

```json
{
  "name": {
    "ru": "Отдел международных связей",
    "en": "International Relations Department",
    "zh": "国际关系部",
    "ar": "قسم العلاقات الدولية",
    "fr": "Département des relations internationales",
    "es": "Departamento de Relaciones Internacionales",
    "tk": "Halkara gatnaşyklar bölümi",
    "uz": "Xalqaro aloqalar bo'limi",
    "tg": "Шӯъбаи робитаҳои байналмилалӣ",
    "kk": "Халықаралық байланыс бөлімі"
  }
}
```

#### 2. Runtime выбор языка

```typescript
// Helper для выбора перевода
const getText = (textObj: Record<string, string> | undefined): string => {
  if (!textObj) return '';
  return textObj[language] || textObj['ru'] || textObj['en'] || '';
};
```

**Fallback chain:** запрошенный язык → русский → английский → пустая строка

#### 3. Использование в компонентах

```typescript
// DepartmentCard.tsx
const DepartmentCard = ({ department, language }) => {
  const getName = (textObj) => getText(textObj);
  
  return (
    <div>
      <h2>{getName(department.name)}</h2>
      <p>{getName(department.description)}</p>
    </div>
  );
};
```

### Особенности реализации

**✅ Плюсы:**
- Нет дополнительных API запросов для переводов
- Все переводы загружаются один раз при загрузке страницы
- Простая и понятная логика
- Мгновенное переключение языков

**⚠️ Минусы:**
- `getText()` дублирован в 4 компонентах (App, DepartmentCard, FreshmenInfo, DepartmentMap)
- Хардкод строки в UI (меню, кнопки, заголовки) через inline условия
- Нет централизованного файла локализации
- При добавлении языка требуется изменение БД + frontend

**💡 Рекомендации по улучшению:**
1. Вынести `getText()` в отдельный utils файл
2. Создать централизованный словарь UI строк
3. Использовать React Context для избежания prop drilling
4. Рассмотреть i18next для более мощной интернационализации

---

## API Endpoints

### Реализованные endpoints

| Метод | Endpoint | Описание | Статус |
|-------|----------|----------|--------|
| GET | `/api/departments` | Получить все отделы (только ru/en) | ✅ Работает |
| GET | `/api/department/:id` | Получить отдел с FAQ, rules (10 языков) | ✅ Работает |
| GET | `/api/freshmen-info` | Информация для поступающих (10 языков) | ✅ Работает |
| GET | `/api/health` | Health check backend | ✅ Работает |

### 🔲 Планируемые endpoints

| Метод | Endpoint | Описание | Статус |
|-------|----------|----------|--------|
| POST | `/api/chat/query` | RAG запрос к чат-боту | 🔲 Планируется |

### Важное ограничение

**GET `/api/departments`** возвращает только `ru` и `en` переводы для оптимизации трафика.

**GET `/api/department/:id`** возвращает полные данные со всеми 10 языками.

---

## Переменные окружения
| es | Spanish | Español | 🇪🇸 |
| tk | Turkmen | Türkmençe | 🇹🇲 |
| uz | Uzbek | O'zbekcha | 🇺🇿 |
| tg | Tajik | Тоҷикӣ | 🇹🇯 |
| kk | Kazakh | Қазақша | 🇰🇿 |

### Механизм работы

**Frontend:**
```typescript
const getText = (textObj: Record<string, string>) => {
  return textObj[language] || textObj['ru'] || textObj['en'] || '';
};
```

**Backend:** Возвращает объекты с ключами языков:
```json
{
  "name": {
    "ru": "Общежития",
    "en": "Dormitories",
    "zh": "宿舍"
  }
}
```

**RAG API:** System prompt включает язык ответа:
```python
f"Отвечай на языке: {lang_name}"
```

---

## Переменные окружения

### Текущие переменные (.env)

```env
# Database
DB_HOST=postgres          # В Docker: "postgres", локально: "localhost"
DB_PORT=5432
DB_NAME=ugntu
DB_USER=postgres
DB_PASSWORD=postgres

# Backend
PORT=8080
```

### 🔲 Планируемые переменные (для RAG)

```env
# RouterAI (внешний LLM/Embedding провайдер)
ROUTERAI_API_KEY=sk-...
ROUTERAI_BASE_URL=https://routerai.ru/api/v1
EMBEDDING_MODEL=qwen/qwen3-embedding-8b
EMBEDDING_DIM=4096
LLM_MODEL=qwen/qwen3.5-9b

# RAG
QDRANT_COLLECTION=ugntu_rag
RAG_TOP_K=5
RAG_API_PORT=8001
```

---

## Режимы запуска

### Production (Docker Compose) — РЕАЛИЗОВАНО

```bash
# Запуск всех сервисов
docker-compose up -d

# Проверить статус
docker ps

# Посмотреть логи
docker-compose logs -f backend
docker-compose logs -f frontend
```

**Запускаются 3 сервиса:**
1. PostgreSQL (порт 5432)
2. Backend (порт 8080)
3. Frontend (порт 3000 → 80)

### Development (локально) — РЕАЛИЗОВАНО

```bash
# Установка зависимостей
npm run install:all

# Запуск в режиме разработки
npm run dev
# или
npm run dev:frontend   # порт 3000 (Vite dev server)
npm run dev:backend    # порт 8080 (Hono с tsx watch)
```

### Hybrid (БД в Docker, приложения локально)

```bash
# Только база данных
docker-compose up -d postgres

# Приложения локально для hot-reload
npm run dev
```

### 🔲 Планируемый режим: Полный с RAG

```bash
# Все сервисы включая RAG
docker-compose up -d
# Запустит: postgres + qdrant + backend + rag-api + frontend
```

---

## Структура проекта

```
УГНТУ 1/
├── docker-compose.yml              # Docker Compose (3 сервиса)
├── ARCHITECTURE.md                 # Этот файл
├── QWEN.md                         # Справочник проекта
├── README.md                       # Описание проекта
├── INSTRUCTIONS.md                 # Инструкция по запуску
├── CHATBOT.md                      # Документация чат-бота (планируется)
├── package.json                    # Root package.json
├── .gitignore
├── .npmrc
│
├── frontend/
│   ├── Dockerfile                  # Multi-stage: Node (build) → Nginx (serve)
│   ├── nginx.conf                  # Nginx конфигурация с proxy
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts              # Vite с proxy на backend:8080
│   └── src/
│       ├── App.tsx                 # Главный компонент (state, routing)
│       ├── main.tsx                # Точка входа
│       ├── index.css               # Глобальные стили (Tailwind + custom)
│       ├── components/
│       │   ├── Sidebar.tsx         # ✅ Левая навигация
│       │   ├── LanguageSelector.tsx # ✅ Переключатель языков
│       │   ├── DepartmentCard.tsx  # ✅ Карточка отдела
│       │   ├── FreshmenInfo.tsx    # ✅ Информация для поступающих
│       │   ├── DepartmentMap.tsx   # ⚠️ Yandex Maps (не используется)
│       │   ├── RightSidebar.tsx    # ⚠️ Мобильная навигация (не используется)
│       │   └── ui/
│       │       ├── accordion.tsx   # ✅ Radix UI аккордеон
│       │       └── utils.ts        # ✅ cn() utility
│       ├── constants/
│       │   └── languages.ts        # ✅ Определение 10 языков
│       ├── styles/
│       │   └── globals.css         # ✅ CSS переменные
│       └── utils/
│           └── supabase/
│               └── info.tsx        # ⚠️ Supabase credentials
│
├── backend/
│   ├── Dockerfile                  # Node.js 20 production build
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── index.ts                # ✅ Hono API сервер
│   │   └── db/
│   │       ├── index.ts            # ✅ PostgreSQL Pool + миграции
│   │       ├── seed.ts             # ✅ Сид данных
│   │       ├── update-freshmen.ts  # ✅ Обновление поступающих
│   │       └── update-visa-functions.ts # ✅ Обновление визовых функций
│   └── sql/
│       ├── 000_create_tables.sql   # ✅ Схема БД
│       ├── ugntu_international.sql # ✅ Данные ОМС
│       ├── ugntu_students.sql      # ✅ Данные ОРИУ
│       ├── ugntu_visa.sql          # ✅ Данные визового отдела
│       ├── ugntu_dormitory.sql     # ✅ Данные общежитий
│       ├── ugntu_freshmen_info.sql # ✅ Данные для поступающих
│       └── updates/                # 📁 Пустая директория для обновлений
│
├── tests/
│   ├── conftest.py                 # ✅ Pytest конфигурация
│   ├── pytest.ini                  # ✅ Pytest настройки
│   ├── requirements.txt            # ✅ Python зависимости для тестов
│   ├── test_api.py                 # ✅ API тесты
│   └── test_ui.py                  # ✅ UI тесты
│
└── scripts/
    ├── rebuild.bat                 # ✅ Windows batch скрипт
    ├── rebuild.ps1                 # ✅ PowerShell скрипт
    └── test_api.ps1                # ✅ API тест скрипт
```

**Примечание:** Директория `backend/rag/` (RAG API) **отсутствует** в текущей версии проекта, но документация по её архитектуре находится в `CHATBOT.md`.
│       ├── qdrant_ingest.py        # Скрипт загрузки в Qdrant
│       ├── deepseek_chunks.json    # 95 чанков документов
│       ├── test_embeddings.py      # Тест эмбеддингов
│       └── test_rag_api.py         # Тест RAG API
│
└── README.md
```

---

## Безопасность

### Что реализовано ✅

- ✅ `.env` файл в `.gitignore` (секреты не коммитятся)
- ✅ `.dockerignore` исключает node_modules, .env, логи
- ✅ PostgreSQL healthcheck перед запуском backend
- ✅ CORS включён в Hono API

### Что требует внимания ⚠️

- ⚠️ **Supabase credentials** в `frontend/src/utils/supabase/info.tsx` — нужно перенести в .env
- ⚠️ **Нет rate limiting** на API endpoints
- ⚠️ **Нет HTTPS** в production (нужен reverse proxy с Let's Encrypt)
- ⚠️ **Нет аутентификации** — все endpoints публичные

### 🔲 Планируемые улучшения (для RAG)

- 🔲 API ключ RouterAI в `.env` (можно использовать Docker secrets)
- 🔲 RAG API доступен напрямую (`localhost:8001`) — ограничить через Nginx
- 🔲 Rate limiting на `/api/chat/query` для предотвращения злоупотреблений
- 🔲 Валидация входных данных (sanitization от инъекций)

---

## Тестирование

### Реализованные тесты

**Backend API тесты (Python pytest):**
```bash
cd tests
python -m pytest test_api.py -v
```

Тестируются:
- ✅ GET `/api/health` — проверка доступности backend
- ✅ GET `/api/departments` — проверка структуры данных
- ✅ GET `/api/department/:id` — проверка конкретных отделов
- ✅ GET `/api/freshmen-info` — проверка данных для поступающих

**UI тесты:**
```bash
cd tests
python -m pytest test_ui.py -v
```

Тестируется:
- ✅ Доступность frontend (порт 3000)
- ✅ Загрузка основных страниц

### 🔲 Планируемые тесты (для RAG)

- 🔲 Unit тесты для embedding функций
- 🔲 Integration тесты Qdrant поиска
- 🔲 End-to-end тесты чат-бота
- 🔲 Нагрузочные тесты LLM API

---

## Мониторинг и диагностика

### Health checks

**PostgreSQL:**
```bash
# Автоматический healthcheck в docker-compose
pg_isready -U postgres
```

**Backend:**
```bash
curl http://localhost:8080/api/health
# Ответ: { "status": "ok", "timestamp": "2024-..." }
```

**Frontend:**
```bash
curl http://localhost:3000
# Ответ: HTML страница (HTTP 200)
```

### Логи

```bash
# Все сервисы
docker-compose logs -f

# Конкретный сервис
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres

# Последние 100 строк
docker-compose logs --tail=100 backend
```

### 🔲 Планируемый мониторинг RAG

```bash
# Health check RAG API
curl http://localhost:8001/health
# Ответ: { "status": "ok", "qdrant_connected": true, "documents_count": 95 }

# Статистика RAG
curl http://localhost:8001/stats
# Ответ: { "collection_name": "ugntu_rag", "vector_size": 4096, ... }
```

---

## Развёртывание (Deployment)

### Текущее развёртывание

**Docker Compose (локальный/сервер):**
```bash
# Запуск
docker-compose up -d

# Остановка
docker-compose down

# Пересборка и запуск
docker-compose up -d --build

# Полная очистка
docker-compose down -v  # удалит volumes
```

**Структура docker-compose.yml:**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backend/sql:/docker-entrypoint-initdb.d
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5
    environment:
      POSTGRES_DB: ugntu
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    networks:
      - ugntu-network

  backend:
    build: ./backend
    ports:
      - "8080:8080"
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: ugntu
      DB_USER: postgres
      DB_PASSWORD: postgres
      PORT: 8080
    networks:
      - ugntu-network

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - ugntu-network

volumes:
  postgres_data:

networks:
  ugntu-network:
    driver: bridge
```

### 🔲 Планируемое развёртывание (с RAG)

```yaml
# Добавить в docker-compose.yml:

  qdrant:
    image: qdrant/qdrant:latest
    ports:
      - "6333:6333"
      - "6334:6334"
    volumes:
      - qdrant_data:/qdrant/storage
    networks:
      - ugntu-network

  rag-api:
    build: ./backend/rag
    ports:
      - "8001:8001"
    depends_on:
      - qdrant
    environment:
      QDRANT_URL: http://qdrant:6333
      QDRANT_COLLECTION: ugntu_rag
      ROUTERAI_API_KEY: ${ROUTERAI_API_KEY}
      ROUTERAI_BASE_URL: ${ROUTERAI_BASE_URL}
      EMBEDDING_MODEL: ${EMBEDDING_MODEL}
      LLM_MODEL: ${LLM_MODEL}
    networks:
      - ugntu-network
```

### Cloud deployment (рекомендации)

**Для production развёртывания рекомендуется:**

1. **PostgreSQL:**
   - AWS RDS / Google Cloud SQL / Azure Database
   - Автоматические бэкапы
   - Read replicas для масштабирования

2. **Qdrant:**
   - Qdrant Cloud (managed service)
   - Или self-hosted на отдельном инстансе

3. **Backend + Frontend:**
   - Kubernetes / AWS ECS / Google Cloud Run
   - Auto-scaling по нагрузке
   - Load balancer

4. **CDN:**
   - CloudFlare / AWS CloudFront для статики
   - Кэширование на edge серверах

5. **SSL/TLS:**
   - Let's Encrypt для HTTPS
   - Reverse proxy (Nginx/Traefik)

---

## Диаграммы архитектуры

### Диаграмма последовательности (Sequence Diagram)

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (React)
    participant N as Nginx
    participant B as Backend (Hono)
    participant DB as PostgreSQL

    Note over U,DB: Основной контент
    U->>F: Открыть страницу
    F->>N: GET /api/departments
    N->>B: Proxy /api/*
    B->>DB: SELECT * FROM departments
    DB-->>B: JSON данные
    B-->>N: JSON response
    N-->>F: JSON response
    F-->>U: Отобразить отделы
    
    U->>F: Выбрать отдел
    F->>N: GET /api/department/international
    N->>B: Proxy /api/*
    B->>DB: 4 SQL запроса (departments, faq, rules)
    DB-->>B: Полные данные
    B-->>N: JSON response
    N-->>F: JSON response
    F-->>U: Отобразить детали отдела
    
    U->>F: Сменить язык
    F->>F: setLanguage('zh')
    F->>F: Re-render с новым языком
    F-->>U: Отобразить на китайском
```

### 🔲 Планируемая диаграмма: RAG Чат

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant R as RAG API
    participant Q as Qdrant
    participant AI as RouterAI

    U->>F: Ввести вопрос
    F->>B: POST /api/chat/query
    B->>R: Proxy к RAG API
    R->>AI: embed_query(question)
    AI-->>R: Vector (4096-dim)
    R->>Q: query_points(vector, limit=5)
    Q-->>R: Top-5 documents
    R->>R: Build context
    R->>AI: ask_with_context(context, question)
    AI-->>R: Generated answer
    R-->>B: {answer, sources}
    B-->>F: JSON response
    F-->>U: Отобразить ответ
```

---

## Ключевые архитектурные решения

### Почему такая архитектура?

1. **Разделение Frontend и Backend:**
   - Frontend отвечает за UI/UX (React)
   - Backend отвечает за бизнес-логику и данные (Hono)
   - Разные технологии оптимальны для разных задач
   - Возможность независимого масштабирования

2. **PostgreSQL для контента:**
   - Мультиязычность на уровне схемы
   - ACID гарантии для данных университета
   - Простая инициализация через SQL файлы
   - **Минус:** Широкие таблицы из-за 10 языков

3. **Nginx для Frontend:**
   - Проксирование API запросов (CORS-free)
   - Gzip сжатие
   - Кэширование статических файлов
   - SPA routing support

4. **React Local State вместо Redux:**
   - Простота для текущего размера приложения
   - Нет boilerplate кода
   - Легче понимать и поддерживать
   - **Минус:** Prop drilling при росте приложения

5. **Docker Compose для развёртывания:**
   - Воспроизводимая среда
   - Простой запуск одной командой
   - Зависимости между сервисами
   - Health checks для готовности

### Альтернативы (не выбраны)

**Глобальный state management:**
- ❌ Redux — слишком сложный для текущего размера
- ❌ Zustand — хорошая альтернатива, но пока не нужна
- ❌ Context API — будет добавлен при необходимости

**Нормализованная БД для переводов:**
- ❌ Отдельная таблица translations — больше JOIN запросов
- ✅ Текущий подход — быстрые запросы, простая схема

**i18next библиотека:**
- ❌ Больше функциональности (форматирование дат, плюрализация)
- ✅ Текущий getText() — достаточно для текущего объёма

---

## Будущие улучшения (Roadmap)

### Краткосрочные (1-2 недели)

- [ ] Вынести `getText()` в отдельный utils файл
- [ ] Создать централизованный словарь UI строк
- [ ] Перенести Supabase credentials в .env
- [ ] Добавить DepartmentMap и RightSidebar в App.tsx или удалить
- [ ] Добавить базовый rate limiting на API

### Среднесрочные (1-2 месяца)

- [ ] Реализовать RAG чат-бот:
  - [ ] Создать backend/rag/ директорию
  - [ ] Настроить Qdrant и загрузить документы
  - [ ] Реализовать FastAPI RAG API
  - [ ] Создать ChatSidebar компонент
  - [ ] Интегрировать с backend proxy
- [ ] Добавить аутентификацию (JWT)
- [ ] История чата (сохранение в PostgreSQL)
- [ ] Обратная связь на ответы (thumbs up/down)

### Долгосрочные (3-6 месяцев)

- [ ] Админ-панель для управления контентом
- [ ] Миграция на Kubernetes для оркестрации
- [ ] CDN для статических файлов
- [ ] WebSocket для real-time чата
- [ ] Fine-tuning LLM модели на данных УГНТУ
- [ ] Мобильное приложение (React Native)
- [ ] Аналитика использования (Google Analytics / Matomo)

---

## Известные проблемы и ограничения

### Текущие проблемы

1. **Дублирование кода:**
   - `getText()` определён в 4 компонентах
   - **Решение:** Вынести в utils/getText.ts

2. **Неиспользуемые компоненты:**
   - DepartmentMap.tsx — не импортирован
   - RightSidebar.tsx — не импортирован
   - **Решение:** Либо использовать, либо удалить

3. **Ограничение `/api/departments`:**
   - Возвращает только ru/en переводы
   - При смене языка на китайский на главной — карточки не переведутся
   - **Решение:** Возвращать все языки или добавить параметр `?lang=zh`

4. **Хардкод UI строк:**
   - Меню, кнопки, заголовки переведены inline
   - **Решение:** Создать централизованный словарь

### Архитектурные ограничения

1. **Мультиязычность в БД:**
   - Добавление языка = ALTER TABLE + изменение frontend
   - **Альтернатива:** Таблица translations с JSONB

2. **Отсутствие кэширования:**
   - Каждый запрос к БД, нет Redis/Memcached
   - **Решение:** Добавить кэш для редко изменяющихся данных

3. **Отсутствие пагинации:**
   - Все данные загружаются целиком
   - **Решение:** Добавить пагинацию для FAQ, rules

---

## Справочная информация

### Сокращения

| Сокращение | Расшифровка |
|------------|-------------|
| ОМС | Отдел международных связей |
| ОРИУ | Отдел по работе с иностранными учащимися |
| RAG | Retrieval-Augmented Generation |
| LLM | Large Language Model |
| SPA | Single Page Application |
| CORS | Cross-Origin Resource Sharing |
| ACID | Atomicity, Consistency, Isolation, Durability |
| CDN | Content Delivery Network |
| SSL/TLS | Secure Sockets Layer / Transport Layer Security |

### Полезные ссылки

- [Документация Hono](https://hono.dev/)
- [Документация React](https://react.dev/)
- [Документация Vite](https://vitejs.dev/)
- [Документация Tailwind CSS](https://tailwindcss.com/)
- [Документация PostgreSQL](https://www.postgresql.org/docs/)
- [Документация Qdrant](https://qdrant.tech/)
- [Документация FastAPI](https://fastapi.tiangolo.com/)
- [Документация RouterAI](https://routerai.ru/)

---

## История изменений

| Дата | Версия | Описание |
|------|--------|----------|
| 2026-04-14 | v2.0 | Обновлена архитектура: удалены несуществующие сервисы (RAG, Qdrant), добавлена структура компонентов, state management, API endpoints |
| 2024 | v1.0 | Первоначальная версия с полной RAG архитектурой |

---

## Лицензия

© Уфимский государственный нефтяной технический университет (УГНТУ/USPTU)
