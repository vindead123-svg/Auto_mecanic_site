@echo off
chcp 65001 > nul
title DUO Technics Dev Server
cd /d "C:\Users\PC\Desktop\Сайт вити"

echo ====================================
echo   DUO Technics — Запуск сайта
echo ====================================
echo.

:: Убиваем процесс который мог занять порт 5173
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173 2^>nul') do (
  taskkill /PID %%a /F >nul 2>&1
)

:: Проверяем node_modules
if not exist "node_modules" (
  echo [!] Устанавливаем зависимости...
  "C:\Program Files\nodejs\npm.cmd" install
  echo.
)

echo [OK] Открываем браузер: http://localhost:5173
start "" "http://localhost:5173"

echo [OK] Запускаем dev-сервер...
echo [!]  Не закрывайте это окно!
echo.

"C:\Program Files\nodejs\node.exe" node_modules/vite/bin/vite.js --port 5173

echo.
echo [!] Сервер остановлен.
pause
