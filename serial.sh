#!/usr/bin/env bash
# Print the micro:bit's serial console (console.log output) from WSL.
#   ./serial.sh        listen for 30 seconds
#   ./serial.sh 120    listen for 120 seconds
set -euo pipefail
SECONDS_TO_LISTEN="${1:-30}"

powershell.exe -NoProfile -Command "
\$dev = Get-CimInstance Win32_PnPEntity |
    Where-Object { \$_.DeviceID -match 'VID_0D28&PID_0204' -and \$_.Name -match 'COM\d+' } |
    Select-Object -First 1
if (-not \$dev) { Write-Error 'No micro:bit serial port found'; exit 1 }
\$null = \$dev.Name -match '(COM\d+)'
\$name = \$Matches[1]
\$port = New-Object System.IO.Ports.SerialPort \$name,115200,None,8,One
\$port.ReadTimeout = 200
\$port.DtrEnable = \$true
\$port.Open()
[Console]::Error.WriteLine(\"== Listening on \$name for $SECONDS_TO_LISTEN s\")
\$end = (Get-Date).AddSeconds($SECONDS_TO_LISTEN)
try {
    while ((Get-Date) -lt \$end) {
        try { [Console]::Out.Write(\$port.ReadExisting()) } catch {}
        Start-Sleep -Milliseconds 50
    }
} finally { \$port.Close() }
" | tr -d '\r'
