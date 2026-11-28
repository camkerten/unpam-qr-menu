@echo off
cd /d "%~dp0"
echo Menu onizlemesi aciliyor: http://localhost:8000
echo Kapatmak icin bu pencereyi kapat.
start "" http://localhost:8000
python -m http.server 8000
