@echo off
echo.
echo 🚀 CMIC Netlify - Deploy Setup
echo ================================
echo.

set /p GITHUB_URL="Cole a URL do seu repositório GitHub (https://github.com/seu-usuario/cmic-netlify.git): "

if "%GITHUB_URL%"=="" (
  echo ❌ URL vazia. Operação cancelada.
  pause
  exit /b 1
)

echo.
echo ⚙️  Configurando repositório...
echo.

git init
git add .
git commit -m "Initial commit - CMIC OS System Netlify deployment"
git branch -M main
git remote add origin %GITHUB_URL%

echo.
echo 📤 Enviando para GitHub...
git push -u origin main

if %errorlevel% equ 0 (
  echo.
  echo ✅ Sucesso! Seu código está no GitHub.
  echo.
  echo 🌐 Próximo passo:
  echo 1. Abra https://netlify.com
  echo 2. Clique em "New site from Git"
  echo 3. Escolha seu repositório
  echo 4. Pronto! Site estará online em minutos.
  echo.
) else (
  echo.
  echo ❌ Erro no push. Verifique a URL do repositório.
  echo.
)

pause
