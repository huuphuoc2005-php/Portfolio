@echo off
cd /d "%~dp0"
where node >nul 2>&1
if %errorlevel%==0 (
  node scripts\sync-gallery.js
) else if exist "C:\Program Files\nodejs\node.exe" (
  "C:\Program Files\nodejs\node.exe" scripts\sync-gallery.js
) else (
  powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "$g = Join-Path '%~dp0' 'assets\gallery';" ^
    "$files = Get-ChildItem -Path $g -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp|gif)$' } | Sort-Object Name;" ^
    "$items = $files | ForEach-Object { @{ src = ('assets/gallery/' + $_.Name); alt = $_.BaseName } };" ^
    "$json = ConvertTo-Json -InputObject @($items) -Depth 3;" ^
    "$out = \"window.POV_GALLERY = $json;`n\";" ^
    "Set-Content -Path (Join-Path '%~dp0' 'js\gallery.js') -Value $out -Encoding UTF8;" ^
    "Write-Host ('Synced ' + $files.Count + ' photo(s) -> js/gallery.js')"
)
echo.
echo Xong! Hay bam Ctrl + F5 tren trinh duyet de xem anh moi.
pause
