# Guía de Testing - Pasito Sprint 3A

Esta guía explica cómo probar la integración de Amazon Polly en Pasito.

---

## ⚠️ Prerequisitos

Antes de comenzar, necesitas:

1. **Cuenta AWS activa** con acceso a Amazon Polly
2. **AWS CLI instalado** (versión 2+)
3. **Credenciales AWS configuradas** con permisos `polly:SynthesizeSpeech`
4. **Node.js 18+** y npm instalados
5. **Dependencias instaladas:** `npm install` ejecutado

---

## 🔐 Paso 1: Configurar Credenciales AWS

### Opción A: AWS CLI (Recomendado)

```bash
# Configurar credenciales
aws configure

# Cuando se solicite, ingresar:
AWS Access Key ID: [Tu Access Key]
AWS Secret Access Key: [Tu Secret Key]
Default region name: us-east-1
Default output format: json
```

### Opción B: Variables de Entorno (Temporal)

```bash
# Windows CMD
set AWS_ACCESS_KEY_ID=tu-access-key
set AWS_SECRET_ACCESS_KEY=tu-secret-key
set AWS_REGION=us-east-1

# Windows PowerShell
$env:AWS_ACCESS_KEY_ID="tu-access-key"
$env:AWS_SECRET_ACCESS_KEY="tu-secret-key"
$env:AWS_REGION="us-east-1"

# Linux/macOS
export AWS_ACCESS_KEY_ID=tu-access-key
export AWS_SECRET_ACCESS_KEY=tu-secret-key
export AWS_REGION=us-east-1
```

### Verificar Configuración

```bash
# Verificar identidad
aws sts get-caller-identity

# Debería retornar:
{
    "UserId": "...",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/tu-usuario"
}
```

---

## 🧪 Paso 2: Probar Amazon Polly Directamente

Antes de probar la aplicación, verifica que Polly funciona:

```bash
aws polly synthesize-speech \
  --engine neural \
  --voice-id Mia \
  --language-code es-MX \
  --output-format mp3 \
  --text "Hola, esta es una prueba de Amazon Polly con la voz Mia" \
  test-output.mp3
```

**Resultado esperado:**
- Se crea el archivo `test-output.mp3`
- El archivo se puede reproducir con un reproductor de audio

**Si falla:**
- Verificar permisos IAM: `polly:SynthesizeSpeech`
- Verificar que la voz `Mia` esté disponible en tu región
- Cambiar región a `us-east-1` si es necesario

---

## 🚀 Paso 3: Ejecutar Aplicación en Desarrollo

```bash
# En el directorio del proyecto
npm run dev
```

**Resultado esperado:**
```
  ▲ Next.js 16.5.1
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Starting...
 ✓ Ready in 2.3s
```

---

## 🎯 Paso 4: Probar Endpoint de Audio Directamente

En otra terminal, con la aplicación corriendo:

### Test 1: Instrucción Válida

```bash
curl -X POST http://localhost:3000/api/speech \
  -H "Content-Type: application/json" \
  -d "{\"instructionId\":\"welcome\"}"
```

**Resultado esperado:**
```json
{
  "audio": "data:audio/mpeg;base64,//uQxAAA...",
  "instructionId": "welcome"
}
```

### Test 2: Instrucción Inválida

```bash
curl -X POST http://localhost:3000/api/speech \
  -H "Content-Type: application/json" \
  -d "{\"instructionId\":\"invalid\"}"
```

**Resultado esperado:**
```json
{
  "error": "Invalid instructionId",
  "message": "The provided instruction ID is not in the allowed list"
}
```

**Status Code:** 400

### Test 3: Método No Permitido

```bash
curl -X GET http://localhost:3000/api/speech
```

**Resultado esperado:**
```json
{
  "error": "Method not allowed",
  "message": "This endpoint only accepts POST requests"
}
```

**Status Code:** 405

---

## 🌐 Paso 5: Probar en Navegador

### Homepage (Bienvenida)

1. Abrir `http://localhost:3000`
2. Buscar el botón "🔊 Escuchar instrucciones"
3. Hacer clic
4. **Verificar:**
   - Botón cambia a "⏳ Cargando audio..."
   - Después de ~2 segundos cambia a "⏸️ Pausar audio"
   - Se reproduce audio en español (voz Mia)
   - Texto de bienvenida permanece visible

5. Hacer clic nuevamente
6. **Verificar:**
   - Audio se pausa
   - Botón cambia a "▶️ Continuar audio"

7. Hacer clic en "⏹️ Detener"
8. **Verificar:**
   - Audio se detiene
   - Botón vuelve a "🔊 Escuchar instrucciones"

### Recorrido Guiado - Paso 1 (Requirements)

1. Hacer clic en "Comenzar recorrido"
2. En el Paso 1, buscar botón de audio
3. Hacer clic en "🔊 Escuchar instrucciones"
4. **Verificar:**
   - Se reproduce audio explicando los requisitos
   - Puedes avanzar sin esperar al audio

### Recorrido Guiado - Paso 2 (Form)

1. Hacer clic en "Siguiente"
2. En el Paso 2, buscar botón de audio
3. Hacer clic en "🔊 Escuchar instrucciones"
4. **Verificar:**
   - Se reproduce audio explicando el formulario
   - Mientras reproduce, puedes llenar el formulario

### Recorrido Guiado - Paso 3 (Review)

1. Completar formulario y hacer clic en "Siguiente"
2. En el Paso 3, buscar botón de audio
3. Hacer clic en "🔊 Escuchar instrucciones"
4. **Verificar:**
   - Se reproduce audio de revisión

### Página de Finalización (Complete)

1. Hacer clic en "Confirmar inscripción"
2. En la página de finalización, buscar botón de audio
3. Hacer clic en "🔊 Escuchar instrucciones"
4. **Verificar:**
   - Se reproduce audio de felicitación

---

## ♿ Paso 6: Probar Accesibilidad

### Navegación por Teclado

1. **Tab** hasta el botón de audio
2. **Enter** o **Espacio** para reproducir
3. **Tab** hasta botón "Detener"
4. **Enter** para detener

**Verificar:**
- Focus ring visible en todos los botones
- Orden de foco lógico
- Se puede operar completamente sin mouse

### Lector de Pantalla

#### Windows con NVDA:

1. Abrir NVDA (Insert + Ctrl + N)
2. Ir a `http://localhost:3000`
3. Navegar con flechas hasta botón de audio
4. Escuchar anuncio: "Escuchar instrucciones, botón"
5. Presionar Enter
6. Escuchar anuncio: "Cargando audio, por favor espera"
7. Después: "Reproduciendo audio"

#### macOS con VoiceOver:

1. Activar VoiceOver (Cmd + F5)
2. Ir a `http://localhost:3000`
3. Navegar con Control + Option + Flecha Derecha
4. Escuchar anuncio: "Escuchar instrucciones, botón"
5. Presionar Control + Option + Espacio
6. Escuchar anuncio: "Cargando audio, por favor espera"

**Verificar:**
- Todos los estados son anunciados
- Botones tienen etiquetas descriptivas
- Mensajes de error son anunciados

---

## 🐛 Paso 7: Probar Manejo de Errores

### Error 1: Sin Credenciales AWS

1. Renombrar `~/.aws/credentials` temporalmente
2. Recargar página e intentar reproducir audio
3. **Verificar:**
   - Botón muestra "⚠️ Error al cargar audio"
   - Mensaje de error visible
   - Botón "🔄 Reintentar" aparece
   - Texto de instrucción sigue visible

### Error 2: Red Desconectada

1. Abrir DevTools (F12)
2. Network → Offline
3. Intentar reproducir audio
4. **Verificar:**
   - Mismo comportamiento que Error 1
   - Fallback a texto funciona

### Error 3: Timeout Simulado

(Requiere modificar temporalmente `REQUEST_TIMEOUT_MS` en `src/app/api/speech/route.ts` a 1ms)

1. Intentar reproducir audio
2. **Verificar:**
   - Se muestra error de timeout
   - Texto de fallback disponible

---

## 📊 Paso 8: Verificar Métricas y Logs

### Logs de Next.js (Terminal)

Mientras reproduces audio, observar terminal donde corre `npm run dev`:

**Logs esperados:**
```
POST /api/speech 200 in 1234ms
```

**Si hay errores:**
```
[Polly] Synthesis error: ...
[API /speech] Polly synthesis failed: ...
```

### Logs de AWS CloudWatch (Opcional)

```bash
# Ver logs de Polly
aws logs tail /aws/polly --follow

# Ver métricas
aws cloudwatch get-metric-statistics \
  --namespace AWS/Polly \
  --metric-name RequestCount \
  --start-time 2024-01-01T00:00:00Z \
  --end-time 2024-01-31T23:59:59Z \
  --period 86400 \
  --statistics Sum
```

---

## ✅ Checklist de Testing

### Funcionalidad Básica
- [ ] Endpoint `/api/speech` responde correctamente
- [ ] Audio se reproduce en homepage
- [ ] Audio se reproduce en paso 1 (requirements)
- [ ] Audio se reproduce en paso 2 (form)
- [ ] Audio se reproduce en paso 3 (review)
- [ ] Audio se reproduce en página de finalización
- [ ] Botón Play funciona
- [ ] Botón Pause funciona
- [ ] Botón Stop funciona
- [ ] Botón Reintentar funciona (en error)

### Validación de Seguridad
- [ ] Solo IDs de whitelist son aceptados
- [ ] IDs inválidos retornan 400
- [ ] Métodos no permitidos retornan 405
- [ ] Credenciales AWS no expuestas al navegador

### Accesibilidad
- [ ] Navegación por teclado funciona
- [ ] Focus rings visibles
- [ ] Lector de pantalla anuncia estados
- [ ] Texto siempre visible (no depende de audio)
- [ ] No hay auto-play
- [ ] Mensajes de error accesibles

### Manejo de Errores
- [ ] Error sin credenciales AWS manejado
- [ ] Error de red manejado
- [ ] Timeout manejado
- [ ] Fallback a texto funciona

### Performance
- [ ] Audio carga en < 3 segundos
- [ ] No hay re-requests innecesarios (cache funciona)
- [ ] Aplicación sigue usable mientras carga audio

---

## 🔧 Troubleshooting

### Problema: "No se pudo generar el audio"

**Solución:**
```bash
# Verificar credenciales
aws sts get-caller-identity

# Verificar permisos
aws iam get-user-policy --user-name tu-usuario --policy-name PollyAccess

# Si no existe, agregar:
aws iam put-user-policy \
  --user-name tu-usuario \
  --policy-name PollyAccess \
  --policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Action": ["polly:SynthesizeSpeech"],
      "Resource": "*"
    }]
  }'
```

### Problema: "Audio no se reproduce en navegador"

**Solución:**
1. Abrir DevTools → Console
2. Buscar errores de reproducción
3. Verificar que el navegador permite auto-play después de interacción
4. Probar en modo incógnito (sin extensiones)

### Problema: "Build falla con error de AWS SDK"

**Solución:**
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Verificar versión de SDK
npm list @aws-sdk/client-polly
```

---

## 📝 Reporte de Testing

Después de completar las pruebas, documenta los resultados:

```markdown
## Resultados de Testing - Sprint 3A

**Fecha:** [Fecha]
**Tester:** [Tu nombre]
**Entorno:** Desarrollo Local / Producción

### Funcionalidad
- [x] Endpoint API: ✅ Funciona correctamente
- [x] Homepage audio: ✅ Reproduce correctamente
- [x] Activity paso 1: ✅ Funciona
- [x] Activity paso 2: ✅ Funciona
- [x] Activity paso 3: ✅ Funciona
- [x] Complete page: ✅ Funciona
- [x] Controles (Play/Pause/Stop): ✅ Todos funcionan

### Accesibilidad
- [x] Navegación por teclado: ✅ Completa
- [x] Lector de pantalla: ✅ NVDA/VoiceOver compatible
- [x] Focus visible: ✅ En todos los controles
- [x] No auto-play: ✅ Verificado

### Errores
- [x] Sin credenciales: ✅ Manejado correctamente
- [x] Red desconectada: ✅ Fallback a texto
- [x] IDs inválidos: ✅ Error 400 apropiado

### Observaciones
- [Agregar notas adicionales aquí]

### Issues Encontrados
- [Listar cualquier problema encontrado]
```

---

## 🚀 Siguiente: Testing en Producción (Amplify)

Ver `AWS_CONFIGURATION.md` para instrucciones de despliegue y testing en Amplify Hosting.

---

*Última actualización: Sprint 3A*
