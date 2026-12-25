$stateDir = Join-Path $env:LOCALAPPDATA "e-ayurveda"
$pidFile = Join-Path $stateDir "daemon.pid"
$logFile = Join-Path $stateDir "daemon.log"

Write-Host "=== E-AYURVEDA AUTO-LIVE SERVER STATUS ===" -ForegroundColor Green

if (Test-Path $pidFile) {
    $dpid = Get-Content $pidFile
    $proc = Get-Process -Id $dpid -ErrorAction SilentlyContinue
    if ($proc) {
        Write-Host "Supervisor Daemon: RUNNING (PID $dpid)" -ForegroundColor Green
    } else {
        Write-Host "Supervisor Daemon: STOPPED (stale PID $dpid)" -ForegroundColor Red
    }
} else {
    Write-Host "Supervisor Daemon: NOT RUNNING" -ForegroundColor Red
}

foreach ($port in @(5000, 3000)) {
    try {
        $res = Invoke-WebRequest -Uri "http://127.0.0.1:$port/" -UseBasicParsing -TimeoutSec 2
        Write-Host "Local Port $port : UP (HTTP $($res.StatusCode))" -ForegroundColor Green
    } catch {
        Write-Host "Local Port $port : DOWN" -ForegroundColor Red
    }
}

if (Test-Path $logFile) {
    Write-Host "`nRecent Logs ($logFile):" -ForegroundColor Cyan
    Get-Content $logFile -Tail 15
}
