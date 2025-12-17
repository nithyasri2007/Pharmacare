@echo off
echo Starting Pharmacy Management System (Simple Mode)...
echo.

echo Installing simple server dependencies...
cd backend
npm install express cors
echo.

echo Starting Simple Backend Server...
start "Backend-Simple" cmd /k "node server-simple.js"

timeout /t 3 /nobreak > nul

echo Starting Frontend Development Server...
cd ..\frontend
start "Frontend" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000 (Simple Mode)
echo Frontend: http://localhost:5173
echo.
echo Test Credentials:
echo Admin: admin@admin.com / admin123
echo User: user@user.com / user123
echo.
pause