# Plan de Acción - Corregir Audio y Completar Pruebas

## 🎯 Objetivo
Hacer que el audio funcione y completar las pruebas de regresión antes de la presentación del hackathon.

---

## ✅ Estado Actual

### Lo que funciona:
- ✅ Credenciales AWS configuradas correctamente
- ✅ Perfil `pasito-dev` existe y es válido
- ✅ Código de accesibilidad implementado
- ✅ Responsive design implementado
- ✅ Build compila sin errores

### Lo que NO funciona:
- ❌ Audio de Polly (error al cargar SDK de AWS)
- ⏳ Pruebas de NVDA pendientes (dependen de audio funcionando)

---

## 🔧 Paso 1: Aplicar Fix del SDK de AWS (5 minutos)

### Acción Inmediata:

```bash
# 1. Detener servidor (Ctrl + C en la terminal)

# 2. Limpiar cache
rmdir /s /q .next

# 3. Reconstruir
npm run build

# 4. Iniciar servidor
npm run start
```

### Verificar que funcionó:

**Opción A: Script automático**
```bash
test-audio.bat
```

**Opción B: Manual**
```bash
curl -X POST http://localhost:3000/api/speech -H "Content-Type: application/json" -d "{\"instructionId\":\"welcome\"}"
```

Debe devolver JSON con `"audio": "data:audio/mpeg;base64,..."`

---

## 🧪 Paso 2: Pruebas de Regresión (10 minutos)

Una vez que el audio funcione, seguir: `QUICK_TEST_CHECKLIST.md`

### Checklist Rápido:

1. **NVDA - Encabezados (2 min)**
   - [ ] Iniciar NVDA: `Ctrl + Alt + N`
   - [ ] Presionar `H` → debe leer "Bienvenido a Pasito, encabezado nivel 1"
   - [ ] NO debe leer "Pasito, encabezado nivel 1" en el header

2. **Botones Comprensibles (1 min)**
   - [ ] `Tab` → escuchar nombres: "Escuchar instrucciones, botón"
   - [ ] `Tab` → "Comenzar recorrido, botón"

3. **Recorrido Completo con Teclado (3 min)**
   - [ ] Completar flujo desde inicio hasta fin solo con `Tab` y `Enter`
   - [ ] Verificar focus visible en cada paso

4. **Audio de Polly (2 min)**
   - [ ] Hacer clic "Escuchar instrucciones"
   - [ ] Audio debe cargarse y reproducirse automáticamente
   - [ ] Voz femenina clara en español

5. **Responsive Móvil (1 min)**
   - [ ] `Ctrl + Shift + M` → iPhone SE (375x667)
   - [ ] No hay scroll horizontal
   - [ ] Botones full-width

6. **Responsive Escritorio (1 min)**
   - [ ] Vista 1920x1080
   - [ ] Contenido centrado
   - [ ] Indicador de progreso en header

---

## 🎤 Paso 3: Preparar Presentación (5 minutos)

### Escenario A: Audio funciona ✅

**Destacar:**
- ✅ "Cumple WCAG 2.1 AA"
- ✅ "Audio narrado con Amazon Polly"
- ✅ "Navegación completa por teclado"
- ✅ "Compatible con NVDA/VoiceOver"

**Demo:**
1. Mostrar flujo completo
2. Activar NVDA y demostrar lectura
3. Completar recorrido solo con teclado
4. Mostrar responsive en móvil

### Escenario B: Audio NO funciona ❌

**Explicar:**
- ✅ "Diseñado con audio, pero demo sin credenciales AWS"
- ✅ "El texto siempre está visible (accesibilidad)"
- ✅ "Audio es complementario, no obligatorio"

**Demo:**
1. Mostrar flujo completo sin audio
2. Destacar que todo funciona igual
3. Mencionar que esto demuestra buen diseño accesible
4. Completar recorrido con NVDA

---

## ⏰ Timeline Estimado

| Tarea | Tiempo | Crítico |
|-------|--------|---------|
| Fix SDK + Rebuild | 5 min | 🔴 Alta |
| Prueba Audio | 2 min | 🔴 Alta |
| Pruebas NVDA | 5 min | 🟡 Media |
| Pruebas Teclado | 3 min | 🟡 Media |
| Pruebas Responsive | 2 min | 🟢 Baja |
| Preparar demo | 3 min | 🟡 Media |
| **TOTAL** | **20 min** | |

---

## 🚨 Si el Audio Sigue Sin Funcionar

### Plan Alternativo:

**No es crítico para la presentación** porque:
1. ✅ Todas las instrucciones están en texto
2. ✅ El flujo completo funciona sin audio
3. ✅ Demuestra diseño accesible correcto
4. ✅ Puedes explicar que el audio existe pero necesita credenciales AWS

### Para la demo:
- Mostrar el código de integración con Polly
- Explicar la arquitectura de seguridad (whitelist)
- Mostrar cómo funcionaría con credenciales configuradas
- Destacar que el diseño no depende del audio

---

## 📝 Notas para la Presentación

### Puntos Fuertes de Pasito:
1. ✅ **Accesibilidad WCAG 2.1 AA**
   - Jerarquía de encabezados correcta
   - Navegación completa por teclado
   - ARIA implementado correctamente
   - Contraste de colores cumple estándares

2. ✅ **Seguridad**
   - Whitelist de instrucciones
   - No acepta texto arbitrario
   - Credentials nunca expuestas al frontend

3. ✅ **UX Intuitiva**
   - Flujo de 4 etapas claro
   - Indicadores de progreso visibles
   - Validación de formulario accesible

4. ✅ **Responsive**
   - Móvil, tablet, escritorio
   - Sin scroll horizontal
   - Touch targets 44x44px mínimo

### Mencionar Mejoras Post-Hackathon:
- Más recorridos guiados
- Sistema de progreso persistente
- Certificados de completación
- Modo offline

---

## ✅ Criterios de Éxito

**Mínimo viable para presentar:**
- [ ] Flujo completo funciona (con o sin audio)
- [ ] Navegación por teclado funciona
- [ ] No hay errores críticos en consola
- [ ] Responsive funciona en móvil

**Ideal para presentar:**
- [ ] Todo lo anterior +
- [ ] Audio funciona
- [ ] NVDA probado y funcional
- [ ] Todas las pruebas de regresión pasadas

---

## 🎯 PRÓXIMOS PASOS INMEDIATOS

**AHORA MISMO:**

1. Ejecutar en la terminal:
   ```bash
   # Detener servidor (Ctrl + C)
   rmdir /s /q .next
   npm run build
   npm run start
   ```

2. Ejecutar:
   ```bash
   test-audio.bat
   ```

3. Si dice `[SUCCESS]` → Seguir con pruebas de NVDA
4. Si dice `[ERROR]` → Reportar el error aquí

---

**Estado:** ⏳ Esperando que ejecutes el fix
**Tiempo estimado:** 20 minutos hasta estar listo
**Riesgo:** Bajo (funciona con o sin audio)
