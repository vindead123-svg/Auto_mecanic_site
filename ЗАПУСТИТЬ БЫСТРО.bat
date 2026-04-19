@echo off
title DUO Technics
cd /d "C:\Users\PC\Desktop\Сайт вити"

for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3000 "') do taskkill /PID %%a /F >nul 2>&1

if not exist "dist\index.html" (
  echo dist not found - run "ZAPUSTIT SAJT.bat" first
  pause
  exit /b 1
)

start "" "http://localhost:3000"
"C:\Program Files\nodejs\node.exe" serve.cjs
