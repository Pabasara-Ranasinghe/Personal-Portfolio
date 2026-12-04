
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

if not defined RESEND_API_KEY (
    echo ERROR: RESEND_API_KEY is missing from .env.
    pause
    exit /b 1
)

if not defined RESEND_FROM_EMAIL (
    echo ERROR: RESEND_FROM_EMAIL is missing from .env.
    pause
    exit /b 1
)

if not defined CONTACT_RECIPIENT (
    echo ERROR: CONTACT_RECIPIENT is missing from .env.
    pause
    exit /b 1
)

echo.
echo Resend API key: Configured
echo Sender email: %RESEND_FROM_EMAIL%
echo Recipient email: %CONTACT_RECIPIENT%
echo.

echo Checking port %PORT%...

for /f "tokens=5" %%P in ('netstat -ano ^| findstr /R /C:":%PORT% .*LISTENING"') do (
    set "PID=%%P"
)

if defined PID (
    echo.
    echo Port %PORT% is already in use.
    echo Process ID: %PID%
    echo.

    powershell -NoProfile -Command "$p = Get-CimInstance Win32_Process -Filter 'ProcessId = %PID%'; if ($p) { Write-Host 'Process:' $p.Name; Write-Host 'Command:' $p.CommandLine }"

    echo.
    choice /C YN /M "Do you want to stop this process and restart the backend"

    if errorlevel 2 (
        echo.
        echo Existing process was not stopped.
        pause
        exit /b 1
    )

    echo.
    echo Stopping process %PID%...
    taskkill /PID %PID% /T /F

    timeout /t 2 /nobreak >nul
)

echo.
echo Starting Spring Boot on port %PORT%...
echo.

call .\mvnw.cmd spring-boot:run -Dspring-boot.run.arguments="--server.port=%PORT%"

echo.
echo Backend stopped.
pause

endlocal
