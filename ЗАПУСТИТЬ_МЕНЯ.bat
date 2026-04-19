@echo off
chcp 65001 > nul
echo.
echo ===== DUO Technics Setup =====
echo.

cd /d "%~dp0"

echo [1/2] Копируем фото и видео...
node copy-assets.js

echo.
echo [2/2] Устанавливаем зависимости...
npm install

echo.
echo =============================
echo  Готово! Запускаем сайт...
echo =============================
echo.
npm run dev
pause
