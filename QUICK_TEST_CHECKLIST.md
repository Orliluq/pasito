# Checklist Rápido de Pruebas - 10 Minutos

**Versión rápida para verificación antes de presentación**

---

## ⚡ Inicio Rápido

```bash
# 1. Iniciar servidor
npm run dev

# 2. Abrir navegador
# http://localhost:3000

# 3. Abrir DevTools
# F12
```

---

## ✅ 6 Pruebas Esenciales (10 min)

### 1. NVDA/VoiceOver - Encabezados (2 min)
- [ ] Iniciar NVDA/VoiceOver
- [ ] Presionar `H` para navegar por encabezados
- [ ] Verificar: "Bienvenido a Pasito, encabezado nivel 1" ✅
- [ ] NO debe leer "Pasito, encabezado nivel 1" en el header ❌

**Resultado:** [ ] ✅ / [ ] ❌

---

### 2. Botones Comprensibles (1 min)
- [ ] Presionar `Tab` varias veces
- [ ] Escuchar nombres de botones

**Deben decir:**
- [ ] "Escuchar instrucciones, botón"
- [ ] "Comenzar recorrido, botón"
- [ ] "Siguiente, botón" o "Continuar al siguiente paso"

**Resultado:** [ ] ✅ / [ ] ❌

---

### 3. Recorrido Completo con Teclado (3 min)

**SIN USAR EL RATÓN:**

1. [ ] Recargar página (F5)
2. [ ] `Tab` → "Comenzar recorrido" → `Enter`
3. [ ] `Tab` → "Siguiente" → `Enter`
4. [ ] `Tab` → Campo Nombre → Escribir "Juan Pérez"
5. [ ] `Tab` → Campo Email → Escribir "juan@example.com"
6. [ ] `Tab` → "Siguiente" → `Enter`
7. [ ] `Tab` → "Confirmar inscripción" → `Enter`
8. [ ] `Tab` → "Volver al inicio" → `Enter`

**Verificar:**
- [ ] Focus visible en cada paso (anillo turquesa/azul)
- [ ] Orden lógico
- [ ] Se puede completar todo el flujo

**Resultado:** [ ] ✅ / [ ] ❌

---

### 4. Audio de Polly (2 min)

**Verificar credenciales primero:**
```bash
aws sts get-caller-identity --profile pasito-dev
```

**Prueba:**
1. [ ] Hacer clic en "Escuchar instrucciones"
2. [ ] Debe cargar (spinner visible)
3. [ ] Audio debe reproducirse automáticamente
4. [ ] Voz femenina clara en español ✅

**Probar controles:**
- [ ] Pausar → audio se pausa
- [ ] Continuar → audio se reanuda
- [ ] Detener → audio vuelve al inicio

**Resultado:** [ ] ✅ / [ ] ❌

---

### 5. Responsive - Móvil (1 min)

1. [ ] `Ctrl + Shift + M` (modo responsive)
2. [ ] Seleccionar "iPhone SE" (375x667)

**Verificar:**
- [ ] No hay scroll horizontal ✅
- [ ] Botones ocupan todo el ancho
- [ ] Texto legible
- [ ] Se puede completar el flujo

**Resultado:** [ ] ✅ / [ ] ❌

---

### 6. Responsive - Escritorio (1 min)

1. [ ] Cambiar a vista de escritorio (1920x1080)

**Verificar:**
- [ ] Contenido centrado (no se estira demasiado)
- [ ] Indicador de progreso visible en esquina derecha
- [ ] Todo proporcionado correctamente

**Resultado:** [ ] ✅ / [ ] ❌

---

## 🎯 Resultado Final

| Prueba | Estado |
|--------|--------|
| 1. NVDA Encabezados | [ ] |
| 2. Botones | [ ] |
| 3. Teclado Completo | [ ] |
| 4. Audio Polly | [ ] |
| 5. Móvil | [ ] |
| 6. Escritorio | [ ] |

**Total:** ___/6 ✅

---

## ✅ Aprobación

**Estado:** [ ] ✅ LISTO / [ ] ❌ REQUIERE CORRECCIÓN

**Si todas las pruebas pasan:** ✅ Listo para presentación

**Si alguna falla:** Revisar `MANUAL_TESTING_GUIDE.md` para más detalles

---

**Tiempo total:** 10 minutos
**Probado por:** _______________
**Fecha:** _______________
