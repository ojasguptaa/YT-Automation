# Starts the factory when you sign in to Windows and restarts it if it stops.
# Run once in PowerShell, from the project folder:
#   powershell -ExecutionPolicy Bypass -File scripts\install_task.ps1
# Remove it with:  Unregister-ScheduledTask -TaskName "Shorts factory"
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$python = (Get-Command python).Source
$action = New-ScheduledTaskAction -Execute $python -Argument "scripts\factory.py run" -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -AtLogOn -User "$env:USERDOMAIN\$env:USERNAME"
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 5) -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName "Shorts factory" -Action $action -Trigger $trigger -Settings $settings -Force | Out-Null
Write-Host "Installed. It starts at your next sign-in, or now with: Start-ScheduledTask -TaskName 'Shorts factory'"
