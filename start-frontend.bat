@echo off
REM Start Frontend Server
cd "%~dp0frontend"
echo Starting Frontend Server on port 3000...
echo Frontend will open at http://localhost:3000
echo.
npm start
pause
