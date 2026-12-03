
@echo off
setlocal
title Personal Portfolio - Backend

echo ========================================
echo   Personal Portfolio Backend
echo ========================================
echo.

cd /d "%~dp0"

set "PORT=8082"

if not exist ".env" (
    echo ERROR: backend\.env file not found.
    pause
    exit /b 1
)

echo Loading environment variables...

for /f "usebackq eol=# tokens=1,* delims==" %%A in (".env") do (
    if not "%%A"=="" set "%%A=%%B"
)

if not defined MAIL_USERNAME (
    echo ERROR: MAIL_USERNAME is missing.
    pause
    exit /b 1
)

if not defined MAIL_PASSWORD (
    echo ERROR: MAIL_PASSWORD is missing.
    pause
    exit /b 1
)

if not defined CONTACT_RECIPIENT (
    echo ERROR: CONTACT_RECIPIENT is missing.
    pause
    exit /b 1
)

echo Environment variables loaded successfully.
echo Gmail username: Configured
echo Gmail password: Configured
echo Recipient: Configured
echo.

netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul

if %ERRORLEVEL% EQU 0 (
    echo ERROR: Port %PORT% is already in use.
    echo Stop the existing portfolio backend before restarting.
    pause
    exit /b 1
)

echo Starting Spring Boot on port %PORT%...
echo.

call .\mvnw.cmd spring-boot:run -Dspring-boot.run.arguments="--server.port=%PORT%"

echo.
echo Backend stopped.
pause

endlocal
