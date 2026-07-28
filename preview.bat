@echo off
cd /d "%~dp0"
echo Starting Protecht hub at http://localhost:5173
echo Press Ctrl+C to stop.
npx --yes serve . -l 5173
