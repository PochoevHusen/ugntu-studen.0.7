@echo off
echo ========================================
echo   УГНТУ 1 - Build ^& Restart
echo ========================================
echo.

echo [1/4] Building frontend...
cd /d "%~dp0frontend"
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Frontend build failed!
    pause
    exit /b 1
)
echo.

echo [2/4] Building backend...
cd /d "%~dp0backend"
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Backend build failed!
    pause
    exit /b 1
)
echo.

echo [3/4] Rebuilding Docker images...
cd /d "%~dp0"
docker-compose build --no-cache
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Docker build failed!
    pause
    exit /b 1
)
echo.

echo [4/4] Restarting containers...
docker-compose up -d
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Docker restart failed!
    pause
    exit /b 1
)
echo.

echo ========================================
echo   SUCCESS! All services restarted.
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8080/api/health
echo RAG API:  http://localhost:8001/health
echo Qdrant:   http://localhost:6333/dashboard
echo.

docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo.
pause
