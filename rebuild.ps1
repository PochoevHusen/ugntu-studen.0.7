# УГНТУ 1 - Build & Restart Script
# Автоматическая пересборка и перезапуск всех сервисов

$ErrorActionPreference = "Stop"

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  УГНТУ 1 - Build & Restart" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1. Build Frontend
Write-Host "[1/5] Building frontend..." -ForegroundColor Yellow
Set-Location "$projectRoot\frontend"
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nERROR: Frontend build failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Frontend built`n" -ForegroundColor Green

# 2. Build Backend
Write-Host "[2/5] Building backend..." -ForegroundColor Yellow
Set-Location "$projectRoot\backend"
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nERROR: Backend build failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Backend built`n" -ForegroundColor Green

# 3. Load Qdrant data (if needed)
Write-Host "[3/5] Checking Qdrant data..." -ForegroundColor Yellow
$qdrantCheck = Invoke-RestMethod -Uri "http://localhost:6333/collections" -ErrorAction SilentlyContinue
if ($qdrantCheck -and $qdrantCheck.result.collections.Count -eq 0) {
    Write-Host "  Qdrant empty, loading data..." -ForegroundColor Yellow
    Set-Location "$projectRoot\backend\rag"
    python qdrant_ingest.py
    Write-Host "✓ Qdrant data loaded`n" -ForegroundColor Green
} else {
    Write-Host "✓ Qdrant data exists`n" -ForegroundColor Green
}

# 4. Rebuild Docker images
Write-Host "[4/5] Rebuilding Docker images..." -ForegroundColor Yellow
Set-Location $projectRoot
docker-compose build
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nERROR: Docker build failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Docker images built`n" -ForegroundColor Green

# 5. Restart containers
Write-Host "[5/5] Restarting containers..." -ForegroundColor Yellow
docker-compose up -d
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nERROR: Docker restart failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✓ Containers restarted`n" -ForegroundColor Green

# Show status
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SUCCESS! All services restarted." -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Services:" -ForegroundColor White
Write-Host "  Frontend:  http://localhost:3000" -ForegroundColor Blue
Write-Host "  Backend:   http://localhost:8080/api/health" -ForegroundColor Blue
Write-Host "  RAG API:   http://localhost:8001/health" -ForegroundColor Blue
Write-Host "  Qdrant:    http://localhost:6333/dashboard`n" -ForegroundColor Blue

Write-Host "Container Status:" -ForegroundColor White
docker ps --format "table {{.Names}}`t{{.Status}}`t{{.Ports}}"

Write-Host "`nDone!" -ForegroundColor Green
Read-Host "Press Enter to exit"
