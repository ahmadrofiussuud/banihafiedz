$ErrorActionPreference = "Stop"

Set-Location -LiteralPath "C:\laragon\www\banihafidzfinance"

# Keep the production server attached to this scheduled task so it remains
# available after the coding session that launched it has finished.
& npm.cmd start *>> "C:\laragon\www\banihafidzfinance\server-runtime.log"
