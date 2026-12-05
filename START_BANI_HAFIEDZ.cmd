@echo off
title Bani Hafiedz Finance Launcher
cd /d "C:\laragon\www\banihafidzfinance"

start "Bani Hafiedz Finance Server" /min powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "C:\laragon\www\banihafidzfinance\scripts\run-local-server.ps1"
timeout /t 3 /nobreak >nul
start "" "http://localhost:3000/login"
exit /b 0
