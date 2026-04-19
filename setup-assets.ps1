# DUO Technics — Скрипт первоначальной настройки
# Запустить: правая кнопка на файл -> "Выполнить с помощью PowerShell"
# Или в терминале: powershell -ExecutionPolicy Bypass -File setup-assets.ps1

$source = "C:\Users\PC\Desktop\Витя"
$dest = Join-Path $PSScriptRoot "public\assets"

Write-Host ""
Write-Host "=== DUO Technics Setup ===" -ForegroundColor Magenta
Write-Host ""

# 1. Создаём папку assets
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Write-Host "[1/3] Папка public/assets создана" -ForegroundColor Green

# 2. Копируем и переименовываем ассеты
$files = @{
    "XXXL.webp"      = "hero-bg.webp"
    "XXXL (1).webp"  = "suv-lift.webp"
    "XXXL (2).webp"  = "underside.webp"
    "XXXL (3).webp"  = "fleet.webp"
    "XXXL (4).webp"  = "mercedes-neon.webp"
    "XXXL (5).webp"  = "dodge-engine.webp"
    "XXXL (6).webp"  = "bmw-lifts.webp"
    "XXXL (7).webp"  = "service-floor.webp"
    "XXXL (8).webp"  = "suspension.webp"
    "XXXL (9).webp"  = "team-range-rover.webp"
    "XXXL (10).webp" = "engine-bay.webp"
    "XXXL (11).webp" = "brembo-caliper.webp"
    "XXXL (12).webp" = "detailing.webp"
    "Коррекция_видео_без_голоса_и_лишнего.mp4" = "hero-video.mp4"
}

Write-Host "[2/3] Копируем медиафайлы..." -ForegroundColor Yellow
$copied = 0
foreach ($from in $files.Keys) {
    $srcPath = Join-Path $source $from
    $dstPath = Join-Path $dest $files[$from]
    if (Test-Path $srcPath) {
        Copy-Item $srcPath $dstPath -Force
        Write-Host "  OK: $($files[$from])" -ForegroundColor Cyan
        $copied++
    } else {
        Write-Host "  НЕ НАЙДЕНО: $srcPath" -ForegroundColor Red
    }
}
Write-Host "  Скопировано: $copied из $($files.Count)" -ForegroundColor Green

# 3. npm install
Write-Host ""
Write-Host "[3/3] Устанавливаем зависимости npm (может занять 1-2 минуты)..." -ForegroundColor Yellow
Set-Location $PSScriptRoot
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Magenta
    Write-Host "  Установка завершена успешно!" -ForegroundColor Green
    Write-Host ""
    Write-Host "  Запустите сайт командой:" -ForegroundColor White
    Write-Host "    npm run dev" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  Сайт откроется на: http://localhost:5173" -ForegroundColor White
    Write-Host ""
    Write-Host "  Для заявок через форму, заполните .env:" -ForegroundColor Yellow
    Write-Host "    VITE_TG_BOT_TOKEN=ваш_токен_бота" -ForegroundColor Gray
    Write-Host "    VITE_TG_CHAT_ID=ваш_chat_id" -ForegroundColor Gray
    Write-Host "========================================" -ForegroundColor Magenta
} else {
    Write-Host "Ошибка npm install. Убедитесь, что Node.js установлен: https://nodejs.org" -ForegroundColor Red
}
Write-Host ""
Read-Host "Нажмите Enter для выхода"
