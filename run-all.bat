@echo off
REM Complete setup and start both servers
title Vivek Mens Parlour - Salon Booking System

echo ========================================
echo  Vivek Mens Parlour - Setup & Run
echo ========================================
echo.
echo Checking MongoDB...
echo Please ensure MongoDB is running (mongod)
echo.

REM Navigate to project
cd /d "%~dp0"

echo Installing dependencies...
call npm install --silent

echo Installing backend dependencies...
cd backend
call npm install --force --silent

echo Installing frontend dependencies...
cd ..\frontend
call npm install --force --silent

cd ..

echo.
echo ========================================
echo All dependencies installed successfully!
echo ========================================
echo.
echo Starting servers...
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:3000
echo.

REM Start both in separate processes
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo Both servers starting in separate windows...
echo Press any key to close this window.
pause
