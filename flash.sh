#!/usr/bin/env bash
# Build the project and flash it to a connected micro:bit (from WSL).
#   ./flash.sh          build and flash
#   ./flash.sh --build  build only
set -euo pipefail
cd "$(dirname "$0")/game"

# The hardware variant comes from mkc.json ("n3" = micro:bit V2 Arcade shield).
HW=$(sed -n 's/.*"hwVariant"[^"]*"\([^"]*\)".*/\1/p' mkc.json)
HEX="built/$HW/binary.hex"

echo "== Building (hw: $HW)"
npx -y makecode build

if [[ "${1:-}" == "--build" ]]; then
    echo "== Built $HEX"
    exit 0
fi

# The micro:bit shows up as a Windows drive labelled MICROBIT; find its letter.
DRIVE=$(powershell.exe -NoProfile -Command \
    "(Get-Volume | Where-Object FileSystemLabel -eq 'MICROBIT' | Select-Object -First 1).DriveLetter" \
    | tr -d '\r\n ')
if [[ -z "$DRIVE" ]]; then
    echo "!! No MICROBIT drive found. Is the micro:bit plugged in over USB?" >&2
    exit 1
fi

echo "== Flashing to $DRIVE:"
powershell.exe -NoProfile -Command \
    "Copy-Item -LiteralPath '$(wslpath -w "$HEX")' -Destination '$DRIVE:\\binary.hex'"

# The drive disconnects and remounts after flashing; a FAIL.TXT means it was rejected.
sleep 8
if powershell.exe -NoProfile -Command "Test-Path '$DRIVE:\\FAIL.TXT'" | grep -qi true; then
    echo "!! Flash failed:" >&2
    powershell.exe -NoProfile -Command "Get-Content '$DRIVE:\\FAIL.TXT'" >&2
    exit 1
fi
echo "== Done"
