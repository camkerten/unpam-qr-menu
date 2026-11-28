@echo off
cd /d "%~dp0"
set PORT=8137
echo Unpam QR menu onizlemesi: http://localhost:%PORT%
echo Kapatmak icin bu pencereyi kapat.
start "" http://localhost:%PORT%
python -m http.server %PORT%
if errorlevel 1 (
  echo.
  echo Sunucu baslatilamadi. Python kurulu mu, ya da %PORT% portu baska bir program tarafindan mi kullaniliyor?
  pause
)
