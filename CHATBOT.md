# 🤖 Чат-бот УГНТУ - Руководство по настройке и использованию

## Обзор

Чат-бот УГНТУ - это интеллектуальный помощник для иностранных студентов, использующий **RAG (Retrieval-Augmented Generation)** технологию. Бот отвечает на вопросы о визах, общежитиях, поступлении и других аспектах университетской жизни, используя базу знаний университета.

## Архитектура

```
┌─────────────────┐
│   Frontend      │
│  (React + Vite) │
│   Порт 3000     │
└────────┬────────┘
         │
         │ /api/chat/query
         ▼
┌─────────────────┐
│    Backend      │
│   (Hono API)    │
│   Порт 8080     │
└────────┬────────┘
         │
         │ Проксирование
         ▼
┌─────────────────┐
│   RAG API       │
│   (FastAPI)     │
│   Порт 8001     │
└────────┬────────┘
         │
         │ 1. Поиск документов
         │ 2. Генерация ответа
         ▼
┌─────────────────┐
│    Qdrant       │
│  (Vector DB)    │
│   Порт 6333     │
└─────────────────┘
         │
         │ 3. Эмбеддинги + LLM
         ▼
┌─────────────────┐
│  RouterAI API   │
│  (LLM Provider) │
│   Порт 8000     │
└─────────────────┘
```

## Компоненты системы

### 1. **Frontend (React)**
- **Файл:** `frontend/src/components/ChatSidebar.tsx`
- **Функционал:**
  - UI чата с сообщениями
  - Отправка запросов через `/api/chat/query`
  - Поддержка 10 языков
  - Анимации и индикаторы загрузки

### 2. **Backend Proxy (Hono)**
- **Файл:** `backend/src/index.ts`
- **Endpoint:** `POST /api/chat/query`
- **Функционал:**
  - Проксирование запросов к RAG API
  - Обработка ошибок
  - Логирование

### 3. **RAG API (FastAPI)**
- **Файл:** `backend/rag/rag_api.py`
- **Endpoints:**
  - `POST /query` - обработка вопроса
  - `GET /health` - проверка состояния
  - `GET /stats` - статистика коллекции
- **Функционал:**
  - Поиск документов в Qdrant
  - Построение контекста
  - Генерация ответа через LLM

### 4. **Qdrant (Vector Database)**
- **Назначение:** Хранение и поиск документов
- **Коллекция:** `ugntu_rag`
- **Порты:** 6333 (HTTP), 6334 (gRPC)

### 5. **RouterAI API (LLM Provider)**
- **Назначение:** Генерация ответов и эмбеддинги
- **Модели:**
  - LLM: `qwen/qwen3.5-9b`
  - Embeddings: `text-embedding-model`

## Установка и запуск

### Вариант 1: Docker Compose (Рекомендуется)

```bash
# Запуск всех сервисов
docker-compose up -d

# Проверка состояния
docker-compose ps

# Логи сервисов
docker-compose logs -f rag-api
docker-compose logs -f qdrant
docker-compose logs -f backend
```

**Сервисы в Docker:**
- `ugntu-postgres` - база данных
- `ugntu-backend` - Hono API (8080)
- `ugntu-qdrant` - векторная база (6333)
- `ugntu-rag-api` - RAG сервис (8001)
- `ugntu-frontend` - React приложение (3000)

### Вариант 2: Локальная разработка

#### 1. Запуск Qdrant

```bash
docker run -d \
  --name ugntu-qdrant \
  -p 6333:6333 \
  -p 6334:6334 \
  qdrant/qdrant:latest
```

#### 2. Настройка RAG API

```bash
cd backend/rag

# Создание виртуального окружения
python -m venv venv
source venv/bin/activate  # Linux/Mac
# или
venv\Scripts\activate     # Windows

# Установка зависимостей
pip install -r requirements.txt

# Копирование .env
cp .env.example .env
# Отредактируйте .env с вашими настройками

# Загрузка документов в Qdrant
python qdrant_ingest.py

# Запуск RAG API
python rag_api.py
```

#### 3. Запуск Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### 4. Запуск Frontend

```bash
cd frontend
npm install
npm run dev
```

## Конфигурация

### Backend `.env`

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ugntu
DB_USER=postgres
DB_PASSWORD=postgres

# Backend
PORT=8080

# RAG API
RAG_API_URL=http://localhost:8001

# Qdrant
QDRANT_HOST=localhost
QDRANT_PORT=6333
QDRANT_COLLECTION=ugntu_rag

# RouterAI / LLM
ROUTERAI_API_KEY=your-api-key-here
ROUTERAI_BASE_URL=http://localhost:8000/v1
LLM_MODEL=qwen/qwen3.5-9b
EMBEDDING_MODEL=text-embedding-model

# RAG Settings
RAG_TOP_K=5
```

### RAG `.env`

```env
# RouterAI API Configuration
ROUTERAI_API_KEY=your-api-key-here
ROUTERAI_BASE_URL=http://localhost:8000/v1

# LLM Settings
LLM_MODEL=qwen/qwen3.5-9b
EMBEDDING_MODEL=text-embedding-model

# Qdrant Settings
QDRANT_HOST=localhost
QDRANT_PORT=6333
QDRANT_COLLECTION=ugntu_rag

# RAG API Settings
RAG_API_PORT=8001
RAG_TOP_K=5
```

## Загрузка документов в Qdrant

Перед использованием чат-бота необходимо загрузить документы в векторную базу:

```bash
cd backend/rag
python qdrant_ingest.py
```

**Процесс:**
1. Чтение документов из источника
2. Разделение на чанки
3. Создание эмбеддингов через RouterAI
4. Сохранение в Qdrant

**Проверка загрузки:**

```bash
curl http://localhost:8001/stats
```

Ответ:
```json
{
  "collection_name": "ugntu_rag",
  "documents_count": 150,
  "vector_size": 768,
  "distance": "cosine",
  "status": "green"
}
```

## Тестирование

### 1. Проверка здоровья RAG API

```bash
curl http://localhost:8001/health
```

Ожидаемый ответ:
```json
{
  "status": "ok",
  "qdrant_connected": true,
  "collection_name": "ugntu_rag",
  "documents_count": 150
}
```

### 2. Тестирование запроса

```bash
curl -X POST http://localhost:8001/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Как получить визу?",
    "language": "ru"
  }'
```

### 3. Тестирование через Backend

```bash
curl -X POST http://localhost:8080/api/chat/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Где находится общежитие?",
    "language": "ru"
  }'
```

### 4. PowerShell тест (Windows)

```powershell
# Использовать тестовый скрипт
.\test_api.ps1
```

## Использование в приложении

### Открытие чата

1. Запустите приложение: `npm run dev`
2. Откройте `http://localhost:3000`
3. Нажмите на иконку 💬 в шапке сайта
4. Введите вопрос в поле ввода
5. Нажмите Enter или кнопку отправки

### Поддерживаемые языки

| Код | Язык |
|-----|------|
| ru | Русский |
| en | English |
| zh | 中文 |
| ar | العربية |
| fr | Français |
| es | Español |
| tk | Türkmençe |
| uz | O'zbekcha |
| tg | Тоҷикӣ |
| kk | Қазақша |

## Примеры вопросов

### Виза
- "Как продлить визу?"
- "Какие документы нужны для визы?"
- "Где оформить миграционную карту?"

### Общежитие
- "Как заселиться в общежитие?"
- "Какие правила проживания?"
- "Сколько стоит общежитие?"

### Поступление
- "Какие документы нужны для поступления?"
- "Как подать заявку?"
- "Есть ли стипендии?"

### Обучение
- "Где расписание занятий?"
- "Как перевестись на другой курс?"
- "Где получить справку?"

## Устранение неполадок

### RAG API не отвечает

**Проблема:** `Failed to get response from RAG service`

**Решение:**
1. Проверьте, что RAG API запущен:
   ```bash
   curl http://localhost:8001/health
   ```
2. Проверьте логи:
   ```bash
   docker-compose logs rag-api
   ```
3. Убедитесь, что Qdrant подключен

### Qdrant не подключен

**Проблема:** `qdrant_connected: false`

**Решение:**
1. Запустите Qdrant:
   ```bash
   docker-compose up -d qdrant
   ```
2. Проверьте коллекцию:
   ```bash
   curl http://localhost:6333/collections/ugntu_rag
   ```
3. Загрузите документы заново

### LLM не отвечает

**Проблема:** Ошибка при генерации ответа

**Решение:**
1. Проверьте `ROUTERAI_API_KEY` в `.env`
2. Проверьте доступность RouterAI API:
   ```bash
   curl http://localhost:8000/v1/models
   ```
3. Убедитесь, что модель доступна

### CORS ошибки

**Проблема:** Блокировка запросов из браузера

**Решение:**
1. RAG API уже настроен с CORS (`allow_origins=["*"]`)
2. Используйте backend proxy (`/api/chat/query`) для production

## Производительность

### Оптимизация

- **Top-K:** Количество документов для поиска (по умолчанию 5)
- **Embedding Model:** Можно изменить на более быстрый
- **LLM Model:** Можно использовать более легкую модель

### Мониторинг

```bash
# Статистика коллекции
curl http://localhost:8001/stats

# Здоровье сервиса
curl http://localhost:8001/health

# Логи Docker
docker-compose logs -f rag-api
```

## Разработка

### Добавление новых документов

1. Отредактируйте источник данных в `qdrant_ingest.py`
2. Запустите ingest:
   ```bash
   python qdrant_ingest.py
   ```
3. Проверьте через `/stats`

### Изменение системного промпта

Файл: `backend/rag/rag_api.py`, метод `generate_answer()`

```python
system_prompt = (
    "Ты - интеллектуальный помощник для иностранных студентов УГНТУ...\n\n"
    "Твоя задача:\n"
    "- Отвечай на вопросы СТУДЕНТОВ на основе предоставленного КОНТЕКСТА\n"
    # ... ваши изменения
)
```

## API Reference

### POST /api/chat/query

**Request Body:**
```json
{
  "question": "Как получить визу?",
  "language": "ru"
}
```

**Response:**
```json
{
  "answer": "Для получения визы необходимо обратиться в отдел визово-миграционного сопровождения...",
  "sources": [
    {
      "content": "Документы для визы...",
      "source_file": "visa_info.txt",
      "chunk_type": "text",
      "score": 0.85
    }
  ],
  "query": "Как получить визу?"
}
```

### GET /api/health

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-13T12:00:00Z"
}
```

## Безопасность

- **API Keys:** Храните в `.env`, не коммитьте в git
- **CORS:** В production ограничьте `allow_origins`
- **Rate Limiting:** Добавьте лимиты для production

## Контакты

При возникновении проблем обращайтесь:
- **Отдел по работе с иностранными учащимися:** каб. 339
- **Email:** international@ugntu.ru

---

**Версия:** 1.0.0  
**Дата:** Апрель 2026
