@echo off
chcp 65001 >nul
title Jobberson
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Falta Node.js. Instala la version LTS desde https://nodejs.org y vuelve a abrir este archivo.
  start https://nodejs.org
  pause
  exit /b 1
)

if not exist node_modules (
  echo  Instalando dependencias, solo la primera vez...
  call npm install
  if errorlevel 1 ( echo  Error instalando dependencias. & pause & exit /b 1 )
)

set PRIMERA=0
if not exist profile\profile.json (
  xcopy /e /i /q profile.example profile >nul
  set PRIMERA=1
)
if not exist .env (
  copy .env.example .env >nul
  set PRIMERA=1
)
if "%PRIMERA%"=="1" (
  echo.
  echo  Primera vez: completa tus datos y vuelve a abrir INICIAR.bat
  echo    1. .env                  - tu Gmail y tu contrasena de aplicacion
  echo    2. profile\profile.json  - nombre, cargo, portfolio y rutas de tus CV
  echo    3. profile\templates.js  - tus plantillas de correo
  echo    4. Copia tus CV en PDF dentro de la carpeta profile
  echo  Las instrucciones estan en README.md
  start notepad .env
  start notepad profile\profile.json
  start "" explorer profile
  pause
  exit /b 0
)

echo  Iniciando Jobberson en http://localhost:3001 ...
start "" /min cmd /c "timeout /t 10 >nul & start http://localhost:3001/app"
call npm start
pause
