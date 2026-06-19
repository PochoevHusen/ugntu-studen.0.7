# Автоматическая пересборка и запуск УГНТУ 1

## Быстрый запуск

### Windows (PowerShell)
```powershell
.\rebuild.ps1
```

### Windows (CMD)
```cmd
rebuild.bat
```

## Что делает скрипт

1. **Собирает frontend** (`npm run build`)
2. **Собирает backend** (`npm run build`)
3. **Проверяет Qdrant** (загружает данные если пусто)
4. **Пересобирает Docker образы** (`docker-compose build`)
5. **Перезапускает контейнеры** (`docker-compose up -d`)

## Когда запускать

- После изменения frontend кода (`frontend/src/`)
- После изменения backend кода (`backend/src/`)
- После изменения Dockerfile
- После изменения docker-compose.yml
- После изменения nginx.conf

## Ручной запуск (по шагам)

```powershell
# 1. Собрать frontend
cd frontend
npm run build

# 2. Собрать backend
cd ..\backend
npm run build

# 3. Пересобрать Docker
cd ..
docker-compose build

# 4. Перезапустить
docker-compose up -d

# 5. Проверить статус
docker ps
```

## Быстрые команды

```powershell
# Только перезапуск без пересборки
docker-compose restart

# Логи всех сервисов
docker-compose logs -f

# Логи конкретного сервиса
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f rag-api

# Остановить все
docker-compose down

# Остановить и удалить данные
docker-compose down -v
```

## Проверка после запуска

```powershell
# Frontend
curl http://localhost:3000

# Backend
curl http://localhost:8080/api/health

# RAG API
curl http://localhost:8001/health

# Qdrant
curl http://localhost:6333/collections
```

## Автоматический watch (для разработки)

Для разработки с hot-reload можно запустить локально:

```powershell
# Terminal 1: Frontend dev server
cd frontend
npm run dev

# Terminal 2: Backend dev server
cd ..\backend
npm run dev

# Terminal 3: RAG API
cd ..\backend\rag
python rag_api.py
```

Это позволит видеть изменения без пересборки Docker.
