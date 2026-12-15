@echo off
cd /d "%~dp0"
if not exist node_modules call npm run install:all
if not exist eternita-backend\node_modules call npm run install:all
if not exist eternita-frontend\node_modules call npm run install:all
npm run dev
pause
