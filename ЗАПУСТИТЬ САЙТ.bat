@echo off
title DUO Technics
cd /d "C:\Users\PC\Desktop\Сайт вити"

for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3000 "') do taskkill /PID %%a /F >nul 2>&1

"C:\Program Files\nodejs\node.exe" node_modules/vite/bin/vite.js build >build_log.txt 2>&1
if errorlevel 1 ( type build_log.txt & pause & exit /b 1 )

start "" /B "C:\Program Files\nodejs\node.exe" serve.cjs
timeout /t 3 /nobreak >nul

start "" "http://localhost:3000"

echo.
echo  ========================================
echo   Site: http://localhost:3000
echo   Phone: see "Telefon:" in server window
echo  ========================================
echo.
echo  DO NOT close this window!
echo  Press any key to stop the server...
pause >nul
taskkill /F /IM node.exe >nul 2>&1
