@echo off
cd /d "%~dp0"

if not exist "index.html" (
  echo Error: index.html not found in %cd%
  echo Make sure you pulled the latest code: git pull origin main
  exit /b 1
)

set PORT=%1
if "%PORT%"=="" set PORT=8080

echo Starting wedding site at http://localhost:%PORT%
echo Press Ctrl+C to stop.

where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server %PORT%
  exit /b 0
)

where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server %PORT%
  exit /b 0
)

where npx >nul 2>nul
if %errorlevel%==0 (
  npx --yes serve -l %PORT%
  exit /b 0
)

echo Error: Install Python or Node.js to run a local server.
echo Alternatively, double-click index.html to open in your browser.
exit /b 1
