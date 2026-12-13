@echo off
echo ================================
echo Prueba Rapida de Audio - Pasito
echo ================================
echo.

echo [1/3] Verificando credenciales AWS...
aws sts get-caller-identity --profile pasito-dev >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Credenciales AWS no configuradas
    echo Ejecuta: aws configure --profile pasito-dev
    exit /b 1
)
echo [OK] Credenciales AWS configuradas

echo.
echo [2/3] Verificando servidor Next.js...
curl -s http://localhost:3000 >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Servidor no esta corriendo
    echo Ejecuta: npm run start
    exit /b 1
)
echo [OK] Servidor corriendo en http://localhost:3000

echo.
echo [3/3] Probando endpoint de audio...
echo Enviando request a /api/speech...
curl -X POST http://localhost:3000/api/speech -H "Content-Type: application/json" -d "{\"instructionId\":\"welcome\"}" -s -o test-response.json

echo.
echo Verificando respuesta...
findstr /i "audio" test-response.json >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ================================
    echo [SUCCESS] Audio funciona correctamente!
    echo ================================
    echo.
    echo Archivo de prueba guardado: test-response.json
    echo Ya puedes probar en el navegador: http://localhost:3000
) else (
    echo.
    echo ================================
    echo [ERROR] Audio no funciona
    echo ================================
    echo.
    type test-response.json
    echo.
    echo Revisa el error arriba y consulta TROUBLESHOOTING.md
)

echo.
pause
