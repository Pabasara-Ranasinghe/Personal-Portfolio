$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

$Port = 8082

function Import-DotEnv {
    param([string]$Path)

    $loaded = New-Object System.Collections.Generic.List[string]
    foreach ($rawLine in [System.IO.File]::ReadAllLines($Path)) {
        $line = $rawLine.TrimEnd("`r")
        $trimmed = $line.Trim()
        if ($trimmed.Length -eq 0 -or $trimmed.StartsWith("#")) {
            continue
        }

        $separator = $line.IndexOf("=")
        if ($separator -lt 1) {
            continue
        }

        $key = $line.Substring(0, $separator).Trim()
        if ($key -notmatch "^[A-Za-z_][A-Za-z0-9_]*$") {
            continue
        }

        $value = $line.Substring($separator + 1).Trim()
        if ($value.Length -ge 2) {
            $quoted = ($value.StartsWith('"') -and $value.EndsWith('"')) -or ($value.StartsWith("'") -and $value.EndsWith("'"))
            if ($quoted) {
                $value = $value.Substring(1, $value.Length - 2)
            }
        }

        if ([string]::IsNullOrWhiteSpace($value)) {
            continue
        }

        Set-Item -Path "Env:$key" -Value $value
        $loaded.Add($key)
    }

    return ,$loaded
}

Write-Host "========================================"
Write-Host "  Personal Portfolio Backend"
Write-Host "========================================"
Write-Host ""

$envFile = Join-Path $PSScriptRoot ".env"
if (Test-Path -LiteralPath $envFile) {
    Write-Host "Loading environment variables from .env..."
    $names = Import-DotEnv -Path $envFile
    if ($names.Count -eq 0) {
        Write-Host "No non-empty environment variables were loaded."
    } else {
        Write-Host ("Loaded keys: " + ($names -join ", "))
    }
} else {
    Write-Host "WARNING: .env file not found."
    Write-Host "Gmail credentials may not be configured."
}

$appPassword = $env:MAIL_PASSWORD
if ($null -eq $appPassword) {
    $appPassword = ""
}
$normalizedPassword = ($appPassword -replace "[ `t]", "")
if ($normalizedPassword -notmatch "^[A-Za-z]{16}$") {
    Write-Host "WARNING: MAIL_PASSWORD is not a 16-letter Google App Password."
    Write-Host "Gmail will reject SMTP authentication until MAIL_PASSWORD is replaced."
    Write-Host "The password value was not printed."
}

if ([string]::IsNullOrWhiteSpace($env:MAIL_USERNAME)) {
    Write-Host "WARNING: MAIL_USERNAME is empty."
}

Write-Host ""
Write-Host "Checking port $Port..."
Write-Host ""

$listening = netstat -ano | Select-String -Pattern ":$Port\s+.*LISTENING"
if ($listening) {
    Write-Host "Port $Port is already in use."
    Write-Host "The backend may already be running."
    Write-Host "No process was stopped."
    Write-Host ""
    Write-Host "Backend URL:"
    Write-Host "http://localhost:$Port"
    exit 0
}

Write-Host "Port $Port is available."
Write-Host ""
Write-Host "Starting Spring Boot on port $Port..."
Write-Host ""

& .\mvnw.cmd spring-boot:run "-Dspring-boot.run.arguments=--server.port=$Port"
$mavenExit = $LASTEXITCODE

Write-Host ""
Write-Host "========================================"
Write-Host "  Backend stopped"
Write-Host "========================================"
exit $mavenExit
