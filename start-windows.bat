@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 exit /b 1
)
echo Starting Shustho website and demo API...
call npm run dev:all
