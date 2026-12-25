$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$daemonScript = Join-Path $repoRoot "scripts\auto-live-daemon.js"
$nodeExe = (Get-Command node).Source
$startupDir = [Environment]::GetFolderPath("Startup")
$vbsPath = Join-Path $startupDir "E-Ayurveda-Auto-Live.vbs"

# 1. Create hidden VBScript launcher in Windows Startup folder (runs automatically every logon, zero popup window)
$vbsContent = @"
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run """$nodeExe"" ""$daemonScript""", 0, False
"@
Set-Content -Path $vbsPath -Value $vbsContent -Encoding ASCII
Write-Host "[OK] Created Windows Startup auto-launcher: $vbsPath"

# 2. Try registering Task Scheduler entry if permissions permit (Startup folder above already guarantees auto-start without admin)
$taskName = "E-Ayurveda-Auto-Server"
try {
    $action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "`"$vbsPath`""
    $trigger = New-ScheduledTaskTrigger -AtLogOn
    $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Days 0)
    Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Settings $settings -Force -ErrorAction Stop | Out-Null
    Write-Host "[OK] Registered Windows Scheduled Task: $taskName (Trigger: AtLogOn)"
} catch {
    Write-Host "[INFO] Startup folder auto-launcher is active (Scheduled Task skipped without admin elevation)."
}

# 3. Launch immediately in hidden background via wscript.exe (completely detached from Antigravity/terminal)
Start-Process -FilePath "wscript.exe" -ArgumentList "`"$vbsPath`"" -WindowStyle Hidden
Write-Host "[OK] Started E-Ayurveda Auto-Live Daemon in detached background."
