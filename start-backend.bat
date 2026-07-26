@echo off
REM Start Backend Server
cd "%~dp0backend"
echo Starting Backend Server on port 5000...
echo Make sure MongoDB is running!
echo.
npm run dev
pause
