# Solución de Problemas - Pasito

## Error: "Failed to load chunk" en /api/speech

### Síntomas
```
[InstructionAudio] Server error: Object
[InstructionAudio] Fetch error: Error: Audio synthesis failed. Text fallback provided.
```

Error en consola del servidor:
```
Failed to synthesize speech: Failed to load chunk server/chunks/node_modules_...
```

### Causa
El SDK de AWS (`@aws-sdk/client-polly`) es un paquete grande y Next.js/Turbopack puede tener problemas al cargarlo dinámicamente en modo desarrollo.

### Solución 1: Reiniciar servidor de desarrollo

1. **Detener el servidor:**
   - Presiona `Ctrl + C` en la terminal donde está corriendo `npm run dev`

2. **Limpiar cache (opcional):**
   ```bash
   # Cerrar el servidor primero
   # Luego eliminar la carpeta .next
   rmdir /s /q .next
   ```

3. **Reiniciar:**
   ```bash
   npm run dev
   ```

4. **Recargar navegador:**
   - Presiona `Ctrl + Shift + R` (recarga forzada)

### Solución 2: Usar build de producción

Si el problema persiste en desarrollo, usa el build de producción:

```bash
# 1. Construir para producción
npm run build

# 2. Iniciar en modo producción
npm run start
```

Luego abre: http://localhost:3000

### Solución 3: Verificar credenciales AWS

El error también puede aparecer si las credenciales AWS no están configuradas:

```bash
# Verificar credenciales
aws sts get-caller-identity --profile pasito-dev

# Si falla, configurar:
aws configure --profile pasito-dev
```

**Variables de entorno requeridas:**
- `AWS_REGION=us-west-2` (en `.env.local`)
- `AWS_PROFILE=pasito-dev` (en `.env.local`)

### Solución 4: Verificar instalación del SDK

```bash
# Reinstalar dependencias
npm ci

# Verificar que @aws-sdk/client-polly está instalado
npm list @aws-sdk/client-polly
```

Debe mostrar:
```
pasito@0.1.0
└── @aws-sdk/client-polly@3.1189.0
```

---

## Error: Audio no se reproduce

### Síntomas
El botón de audio carga pero no suena nada.

### Causa
1. Credenciales AWS no configuradas o incorrectas
2. Región incorrecta (debe ser us-west-2)
3. Permisos IAM insuficientes

### Solución

**1. Verificar credenciales:**
```bash
aws sts get-caller-identity --profile pasito-dev
```

Debe devolver algo como:
```json
{
    "UserId": "AIDAXXXXXXXXXXXX",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/tu-usuario"
}
```

**2. Verificar región:**
```bash
aws configure get region --profile pasito-dev
```

Debe devolver: `us-west-2`

Si no, configurar:
```bash
aws configure set region us-west-2 --profile pasito-dev
```

**3. Verificar permisos IAM:**

Tu usuario/rol debe tener este permiso:
```json
{
  "Effect": "Allow",
  "Action": [
    "polly:SynthesizeSpeech"
  ],
  "Resource": "*"
}
```

**4. Probar manualmente:**
```bash
aws polly synthesize-speech \
  --profile pasito-dev \
  --region us-west-2 \
  --engine neural \
  --voice-id Mia \
  --language-code es-MX \
  --output-format mp3 \
  --text "Hola, esta es una prueba" \
  test-output.mp3
```

Si el archivo `test-output.mp3` se crea y tiene contenido, las credenciales funcionan.

---

## Error: "CORS" al llamar a /api/speech

### Síntomas
Error en consola del navegador:
```
Access to fetch at 'http://localhost:3000/api/speech' has been blocked by CORS policy
```

### Causa
Raro en desarrollo local, pero puede ocurrir si:
- Estás usando un proxy o extensión de navegador
- La página se cargó desde un origen diferente

### Solución

1. **Desactivar extensiones del navegador** temporalmente
2. **Usar modo incógnito** del navegador
3. **Recargar página** con `Ctrl + Shift + R`

---

## Error: Focus no visible

### Síntomas
Al presionar Tab, no se ve qué elemento está enfocado.

### Causa
El navegador puede estar en "modo ratón" y no mostrar el outline de focus.

### Solución

1. **Presionar Tab** al menos una vez
2. **Verificar en DevTools:**
   ```
   F12 > Elements > :focus-visible
   ```
3. **Forzar mostrar focus:**
   - Ir a DevTools > Rendering > "Emulate focused page"

---

## Error: NVDA no lee nada

### Síntomas
NVDA está activo pero no lee el contenido de Pasito.

### Solución

**1. Verificar que NVDA está en "modo navegación":**
- Presionar `Insert + Space` para alternar entre modos

**2. Recargar página:**
- Presionar `F5` con NVDA activo

**3. Verificar que NVDA está leyendo otras páginas:**
- Ir a google.com y verificar que NVDA lee
- Si no lee nada, reiniciar NVDA: `Ctrl + Alt + N`

**4. Usar modo de lectura todo:**
- Presionar `Insert + Down Arrow` para leer toda la página

---

## Servidor no inicia (npm run dev)

### Síntomas
```
Error: EADDRINUSE: address already in use :::3000
```

### Causa
Ya hay un servidor corriendo en el puerto 3000.

### Solución

**Opción 1: Detener servidor anterior**
```bash
# Buscar proceso en puerto 3000
netstat -ano | findstr :3000

# Matar proceso (reemplazar PID)
taskkill /PID <PID> /F
```

**Opción 2: Usar otro puerto**
```bash
# Windows
set PORT=3001 && npm run dev

# O editar package.json:
"dev": "next dev -p 3001"
```

---

## Build falla

### Síntomas
```bash
npm run build
# Error durante compilación
```

### Solución

**1. Limpiar y reinstalar:**
```bash
# Limpiar
rmdir /s /q node_modules
rmdir /s /q .next
del package-lock.json

# Reinstalar
npm install

# Intentar build
npm run build
```

**2. Verificar versión de Node:**
```bash
node --version
```

Debe ser >= 18.17.0

**3. Revisar errores específicos:**
El error mostrará qué archivo tiene problemas. Revisar ese archivo.

---

## Responsive no funciona

### Síntomas
En móvil, la página se ve mal o hay scroll horizontal.

### Solución

**1. Verificar viewport:**
Abrir DevTools > Elements > `<head>`

Debe tener:
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

**2. Verificar que no hay elementos con ancho fijo:**
En DevTools > Elements, buscar elementos con `width: XXXpx` sin max-width.

**3. Probar en modo responsive:**
- `Ctrl + Shift + M` en Chrome/Edge
- Seleccionar "iPhone SE" o "iPad"

---

## Contacto y Soporte

Si ninguna solución funciona:

1. **Revisar logs completos:** Buscar el error específico
2. **Verificar versiones:** Node, npm, dependencias
3. **Crear issue:** En el repositorio del proyecto

---

## Checklist de Diagnóstico Rápido

Cuando algo falla, ejecutar en orden:

```bash
# 1. Verificar servidor corriendo
# Debe mostrar: Local: http://localhost:3000

# 2. Verificar credenciales AWS
aws sts get-caller-identity --profile pasito-dev

# 3. Verificar región AWS
aws configure get region --profile pasito-dev
# Esperado: us-west-2

# 4. Probar endpoint directamente
curl -X POST http://localhost:3000/api/speech \
  -H "Content-Type: application/json" \
  -d "{\"instructionId\":\"welcome\"}"
# Debe devolver: {"audio": "data:audio/mpeg;base64,..."}

# 5. Verificar consola del navegador
# F12 > Console
# No debe haber errores rojos

# 6. Verificar Next.js está corriendo sin errores
# La terminal debe mostrar: ✓ Ready in XXms
```

---

**Última actualización:** Diciembre 2024
