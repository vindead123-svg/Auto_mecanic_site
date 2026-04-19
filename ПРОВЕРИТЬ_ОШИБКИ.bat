@echo off
chcp 65001 > nul
cd /d "C:\Users\PC\Desktop\Сайт вити"
echo ====== ПРОВЕРКА СБОРКИ ======
node node_modules\.bin\vite build > build_log.txt 2>&1
echo.
echo === Результат: ===
type build_log.txt
echo.
pause
