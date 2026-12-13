# Guía de Pruebas Manuales - Pasito
**Versión:** Pre-hackathon
**Fecha:** Diciembre 2024

---

## 🎯 Objetivo

Verificar que Pasito cumple con los estándares de accesibilidad y funcionalidad en la versión de producción.

---

## 📋 Checklist de Pruebas

### Preparación
- [ ] Iniciar servidor de desarrollo: `npm run dev`
- [ ] Abrir navegador en http://localhost:3000
- [ ] Abrir NVDA (Windows) o VoiceOver (macOS)
- [ ] Abrir DevTools del navegador (F12)
- [ ] Verificar que no hay errores en consola

---

## 1️⃣ PRUEBAS CON NVDA / VoiceOver

### Instrucciones para NVDA (Windows)

#### Iniciar NVDA
1. Presionar `Ctrl + Alt + N` para iniciar NVDA
2. O buscar "NVDA" en el menú Inicio

#### Navegación básica con NVDA
- **H / Shift+H**: Navegar por encabezados
- **Tab / Shift+Tab**: Navegar por elementos interactivos
- **Insert + Down Arrow**: Leer todo desde el cursor
- **Insert + Space**: Modo foco/navegación

#### Pruebas Específicas

##### Test 1.1: Lectura de encabezados
**Acción:**
1. Ir a http://localhost:3000
2. Presionar `H` repetidamente

**Esperado:**
```
✅ Debe leer:
- "Bienvenido a Pasito, encabezado nivel 1"
- (NO debe leer "Pasito, encabezado nivel 1" en el header)
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

##### Test 1.2: Lectura de instrucciones principales
**Acción:**
1. Presionar `Insert + Down Arrow` (leer todo)

**Esperado:**
```
✅ Debe leer claramente:
- "Bienvenido a Pasito"
- "Vamos pasito a pasito"
- Descripción de la aplicación
- "Escuchar instrucciones" (botón de audio)
- "Comenzar recorrido" (botón principal)
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

##### Test 1.3: Nombres de botones
**Acción:**
1. Presionar `Tab` para navegar por botones
2. Escuchar el nombre que anuncia NVDA

**Esperado:**
```
✅ Página de inicio:
- "Escuchar instrucciones, botón"
- "Comenzar recorrido, botón"

✅ Página de actividad:
- "Escuchar instrucciones, botón"
- "Siguiente, botón" o "Continuar al siguiente paso, botón"
- "Anterior, botón" o "Volver al paso anterior, botón"

✅ Página de finalización:
- "Practicar de nuevo, botón"
- "Volver al inicio, botón"
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

##### Test 1.4: Formulario de registro
**Acción:**
1. Ir a /activity (hacer clic en "Comenzar recorrido")
2. Avanzar hasta el formulario (hacer clic en "Siguiente")
3. Presionar `Tab` en cada campo

**Esperado:**
```
✅ Campo Nombre:
- "Nombre completo, asterisco, editar, requerido"
- "Ejemplo: María García"

✅ Campo Email:
- "Correo electrónico, asterisco, editar, requerido"
- "ejemplo@correo.com"

✅ Errores (si dejas campos vacíos y presionas Tab para salir):
- "Por favor, escribe tu nombre, alerta"
- "Por favor, escribe tu correo electrónico, alerta"
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

##### Test 1.5: Indicador de progreso
**Acción:**
1. En /activity, navegar hasta encontrar "Paso X de 3"

**Esperado:**
```
✅ Debe anunciar:
- "Progreso: paso 1 de 3, barra de progreso"
- Valor actual y máximo
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

##### Test 1.6: Audio de Polly no duplica anuncios
**Acción:**
1. Hacer clic en "Escuchar instrucciones"
2. Escuchar qué anuncia NVDA

**Esperado:**
```
✅ Durante la carga:
- "Cargando audio, por favor espera" (una sola vez)

✅ Durante la reproducción:
- NO debe anunciar "Reproduciendo audio" repetidamente
- El audio de Polly suena sin interferencia

✅ Si hay error:
- "Error al cargar audio: [mensaje]"
```

**Resultado:** [ ] ✅ Correcto / [ ] ❌ Incorrecto

**Notas:**
_______________________________________________

---

### Instrucciones para VoiceOver (macOS)

#### Iniciar VoiceOver
1. Presionar `Cmd + F5`
2. Aparecerá un tutorial (puedes saltarlo con Esc)

#### Navegación básica con VoiceOver
- **VO + H / VO + Shift+H**: Navegar por encabezados
- **Tab / Shift+Tab**: Navegar por elementos interactivos
- **VO + A**: Leer todo
- **VO** = Control + Option

#### Pruebas (mismas que NVDA)
Seguir los Test 1.1 a 1.6 anteriores, pero usar comandos de VoiceOver.

---

## 2️⃣ NAVEGACIÓN POR TECLADO (Sin Ratón)

### Test 2.1: Flujo completo con teclado

**Acción:**
1. Recargar página de inicio (F5)
2. NO usar el ratón en ningún momento

**Pasos:**

**Paso 1: Página de inicio**
- [ ] Presionar `Tab` → debe enfocar "Escuchar instrucciones"
- [ ] Presionar `Tab` → debe enfocar "Comenzar recorrido"
- [ ] Focus visible en ambos botones (anillo azul/turquesa)
- [ ] Presionar `Enter` en "Comenzar recorrido"

**Paso 2: Actividad - Requisitos**
- [ ] Presionar `Tab` varias veces → debe enfocar "Escuchar instrucciones"
- [ ] Presionar `Tab` → debe enfocar "Siguiente"
- [ ] Presionar `Enter` en "Siguiente"

**Paso 3: Actividad - Formulario**
- [ ] Presionar `Tab` → debe enfocar campo "Nombre"
- [ ] Escribir: "Juan Pérez"
- [ ] Presionar `Tab` → debe enfocar campo "Email"
- [ ] Escribir: "juan@example.com"
- [ ] Presionar `Tab` varias veces → debe enfocar "Anterior" y luego "Siguiente"
- [ ] Presionar `Enter` en "Siguiente"

**Paso 4: Actividad - Revisión**
- [ ] Presionar `Tab` → debe enfocar "Editar información"
- [ ] Presionar `Tab` → debe enfocar "Anterior"
- [ ] Presionar `Tab` → debe enfocar "Confirmar inscripción"
- [ ] Presionar `Enter` en "Confirmar inscripción"

**Paso 5: Página de finalización**
- [ ] Presionar `Tab` → debe enfocar "Practicar de nuevo"
- [ ] Presionar `Tab` → debe enfocar "Volver al inicio"
- [ ] Focus visible en todos los elementos
- [ ] Presionar `Enter` en "Volver al inicio"

**Paso 6: Verificar Skip Link**
- [ ] Recargar página (F5)
- [ ] Presionar `Tab` UNA vez desde el inicio
- [ ] Debe aparecer "Saltar al contenido principal" (arriba a la izquierda)
- [ ] Presionar `Enter` → debe enfocar el contenido principal

**Resultado general:** [ ] ✅ Todo funcional / [ ] ❌ Problemas encontrados

**Notas:**
_______________________________________________

### Test 2.2: Orden lógico del foco

**Verificar que el orden es:**
- [ ] 1. Skip link (si se presiona Tab desde el inicio)
- [ ] 2. Botón de audio (si existe)
- [ ] 3. Botón principal de acción
- [ ] 4. Campos de formulario (en orden: Nombre → Email)
- [ ] 5. Botones de navegación (Anterior → Siguiente)

**Resultado:** [ ] ✅ Orden lógico / [ ] ❌ Orden confuso

**Notas:**
_______________________________________________

### Test 2.3: Focus visible

**Acción:**
Navegar con Tab por todos los elementos interactivos

**Esperado:**
- [ ] Todos los botones muestran un anillo/outline visible
- [ ] Campos de formulario muestran borde destacado
- [ ] Links muestran indicador de foco
- [ ] El outline es de color turquesa/azul (#14CBC8)

**Resultado:** [ ] ✅ Visible / [ ] ❌ No visible o poco claro

**Notas:**
_______________________________________________

---

## 3️⃣ AUDIO DE AMAZON POLLY

### Verificación de Credenciales AWS

**Antes de probar:**
```bash
# Verificar que las credenciales están configuradas
aws sts get-caller-identity --profile pasito-dev

# Verificar región configurada
aws configure get region --profile pasito-dev
# Esperado: us-west-2
```

### Test 3.1: Reproducción de audio

**Página de inicio:**
- [ ] Hacer clic en "Escuchar instrucciones"
- [ ] Debe aparecer spinner/loading
- [ ] Audio debe empezar a reproducirse automáticamente
- [ ] Voz femenina clara en español dice:
  > "Bienvenido a Pasito. Te ayudaremos paso a paso a practicar una inscripción a un curso gratuito. Es muy sencillo."

**Resultado:** [ ] ✅ Funciona / [ ] ❌ Error

**Notas (si hay error):**
_______________________________________________

### Test 3.2: Controles de audio

**Acción:**
1. Hacer clic en "Escuchar instrucciones"
2. Mientras se reproduce:

**Verificar:**
- [ ] Botón cambia a "Pausar audio" con ícono de pausa
- [ ] Aparece botón "Detener"
- [ ] Hacer clic en "Pausar" → audio se pausa
- [ ] Botón cambia a "Continuar audio" con ícono de play
- [ ] Hacer clic en "Continuar" → audio se reanuda
- [ ] Hacer clic en "Detener" → audio se detiene y vuelve al inicio

**Resultado:** [ ] ✅ Todos los controles funcionan / [ ] ❌ Problemas

**Notas:**
_______________________________________________

### Test 3.3: Audio en cada etapa

**Verificar audio en:**
- [ ] Página de inicio ("welcome")
- [ ] Actividad → Requisitos ("requirements")
- [ ] Actividad → Formulario ("form")
- [ ] Actividad → Revisión ("review")
- [ ] Página de finalización ("complete")

**Resultado:** [ ] ✅ Todos funcionan / [ ] ❌ Algunos fallan

**Notas:**
_______________________________________________

### Test 3.4: Fallback sin AWS

**Acción:**
1. Detener servidor
2. Eliminar credenciales AWS temporalmente:
   ```bash
   # Renombrar temporalmente
   rename C:\Users\MI NENE PECHIOCHA\.aws\credentials credentials.backup
   ```
3. Reiniciar servidor: `npm run dev`
4. Intentar reproducir audio

**Esperado:**
- [ ] Aparece mensaje de error amigable
- [ ] NO se muestran detalles técnicos de AWS
- [ ] Dice algo como: "No se pudo cargar el audio en este momento"
- [ ] Aparece mensaje: "El audio es opcional. Puedes continuar leyendo..."
- [ ] Se puede continuar el recorrido sin audio

**Resultado:** [ ] ✅ Fallback funciona / [ ] ❌ Error no manejado

**Restaurar credenciales:**
```bash
rename C:\Users\MI NENE PECHIOCHA\.aws\credentials.backup credentials
```

---

## 4️⃣ RESPONSIVE DESIGN

### Test 4.1: Vista Móvil (< 640px)

**Acción:**
1. Abrir DevTools (F12)
2. Presionar `Ctrl + Shift + M` (modo responsive)
3. Seleccionar "iPhone SE" o establecer 375x667

**Verificar:**
- [ ] Logo de Alpi visible
- [ ] Título "Bienvenido a Pasito" se lee completo
- [ ] Botones ocupan todo el ancho (full-width)
- [ ] No hay scroll horizontal
- [ ] Texto legible (tamaño adecuado)
- [ ] Indicador de progreso se mueve debajo del header
- [ ] Formulario con campos apilados verticalmente
- [ ] Imágenes no se deforman

**Resultado:** [ ] ✅ Funciona bien / [ ] ❌ Problemas

**Notas:**
_______________________________________________

### Test 4.2: Vista Tablet (640px - 1024px)

**Acción:**
1. Establecer ancho: 768x1024 (iPad)

**Verificar:**
- [ ] Layout en 1 columna
- [ ] Botones pueden estar en fila horizontal
- [ ] Indicador de progreso visible en header
- [ ] Espaciado apropiado
- [ ] Imágenes de buen tamaño

**Resultado:** [ ] ✅ Funciona bien / [ ] ❌ Problemas

**Notas:**
_______________________________________________

### Test 4.3: Vista Escritorio (> 1024px)

**Acción:**
1. Establecer ancho: 1920x1080

**Verificar:**
- [ ] Contenido centrado (max-width)
- [ ] No se estira demasiado
- [ ] Espacios en blanco laterales apropiados
- [ ] Indicador de progreso en header (esquina derecha)
- [ ] Botones en fila horizontal
- [ ] Todo legible y bien proporcionado

**Resultado:** [ ] ✅ Funciona bien / [ ] ❌ Problemas

**Notas:**
_______________________________________________

### Test 4.4: Zoom 200%

**Acción:**
1. Vista normal de escritorio
2. Presionar `Ctrl + +` varias veces hasta 200%

**Verificar:**
- [ ] No aparece scroll horizontal
- [ ] Texto sigue legible
- [ ] Botones accesibles
- [ ] No se superponen elementos
- [ ] Se puede completar el flujo completo

**Resultado:** [ ] ✅ Funciona bien / [ ] ❌ Problemas

**Notas:**
_______________________________________________

---

## 5️⃣ VERIFICACIONES ADICIONALES

### Test 5.1: Consola del navegador

**Acción:**
1. Abrir DevTools (F12)
2. Ir a pestaña "Console"
3. Recargar página y navegar por todo el flujo

**Verificar:**
- [ ] No hay errores (rojo)
- [ ] No hay warnings críticos (amarillo)
- [ ] Los logs de desarrollo son esperados

**Resultado:** [ ] ✅ Sin errores / [ ] ❌ Errores encontrados

**Errores encontrados:**
_______________________________________________

### Test 5.2: Favicon

**Acción:**
1. Mirar la pestaña del navegador

**Verificar:**
- [ ] Aparece ícono de Alpi (alpaca)
- [ ] Se ve claro (no borroso)

**Resultado:** [ ] ✅ Visible / [ ] ❌ No aparece

---

## 6️⃣ CONTRASTE Y COLORES

### Test 6.1: Simulación de daltonismo

**Acción:**
1. Usar extensión de navegador para simular daltonismo
   - Chrome: "Colorblindly"
   - Firefox: "Color Blindness Simulator"

2. O usar DevTools > Rendering > "Emulate vision deficiencies"

**Probar:**
- [ ] Protanopia (rojo-verde)
- [ ] Deuteranopia (rojo-verde)
- [ ] Tritanopia (azul-amarillo)

**Verificar:**
- [ ] Texto sigue legible
- [ ] Botones identificables
- [ ] Estados visibles (hover, focus, active)

**Resultado:** [ ] ✅ Legible / [ ] ❌ Problemas

**Notas:**
_______________________________________________

### Test 6.2: Modo oscuro del sistema

**Acción:**
1. Activar modo oscuro del sistema operativo
2. Recargar página

**Verificar:**
- [ ] Colores siguen siendo apropiados
- [ ] Contraste adecuado
- [ ] (Nota: Pasito usa colores fijos, pero debe verse bien)

**Resultado:** [ ] ✅ Aceptable / [ ] ❌ Problemas

---

## 7️⃣ RENDIMIENTO

### Test 7.1: Tiempo de carga inicial

**Acción:**
1. Abrir DevTools > Network
2. Recargar página (Ctrl + Shift + R)

**Verificar:**
- [ ] Página carga en menos de 3 segundos
- [ ] Imágenes optimizadas (tamaño razonable)
- [ ] No hay recursos bloqueantes obvios

**Resultado:** [ ] ✅ Rápido / [ ] ⚠️ Lento

**Tiempo de carga:** ______ segundos

### Test 7.2: Tiempo de generación de audio

**Acción:**
1. Hacer clic en "Escuchar instrucciones"
2. Medir tiempo hasta que empieza a reproducirse

**Verificar:**
- [ ] Audio empieza en menos de 5 segundos

**Resultado:** [ ] ✅ Rápido / [ ] ⚠️ Lento

**Tiempo de audio:** ______ segundos

---

## 📊 RESUMEN DE RESULTADOS

### Checklist Principal

| Categoría | Estado | Notas |
|-----------|--------|-------|
| ✅ NVDA/VoiceOver lee correctamente | [ ] | |
| ✅ Botones con nombres comprensibles | [ ] | |
| ✅ Foco del teclado lógico | [ ] | |
| ✅ Recorrido completo sin ratón | [ ] | |
| ✅ Audio de Polly funciona | [ ] | |
| ✅ Responsive (móvil/tablet/desktop) | [ ] | |

### Problemas Encontrados

**Críticos (bloquean presentación):**
1. _______________________________________________
2. _______________________________________________

**Importantes (deberían corregirse):**
1. _______________________________________________
2. _______________________________________________

**Menores (pueden ignorarse):**
1. _______________________________________________
2. _______________________________________________

---

## ✅ APROBACIÓN FINAL

**Estado:** [ ] ✅ Aprobado para presentación / [ ] ❌ Requiere correcciones

**Probado por:** _______________________________________________

**Fecha:** _______________________________________________

**Firma:** _______________________________________________

---

## 📚 Referencias

- [NVDA User Guide](https://www.nvaccess.org/files/nvda/documentation/userGuide.html)
- [VoiceOver User Guide](https://support.apple.com/guide/voiceover/welcome/mac)
- [WebAIM - Testing with Screen Readers](https://webaim.org/articles/screenreader_testing/)
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Versión:** 1.0
**Última actualización:** Diciembre 2024
