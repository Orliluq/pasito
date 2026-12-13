# Instrucciones para Reiniciar el Servidor - FIX APLICADO

## ✅ Corrección Aplicada

He agregado `serverExternalPackages: ['@aws-sdk/client-polly']` a `next.config.ts` para forzar que el SDK de AWS se trate como un módulo externo del servidor.

---

## 🔄 Pasos para Aplicar el Fix

### 1. Detener el servidor actual
En la terminal donde está corriendo `npm run dev` o `npm start`:
- Presiona `Ctrl + C`
- Espera a que se detenga completamente

### 2. Limpiar cache de Next.js
```bash
# Eliminar carpeta .next (con el servidor detenido)
rmdir /s /q .next
```

**Nota:** Si da "Acceso denegado", asegúrate de que el servidor está completamente detenido.

### 3. Reconstruir para producción
```bash
npm run build
```

Espera a que termine. Debe decir:
```
✓ Compiled successfully
```

### 4. Iniciar en modo producción
```bash
npm run start
```

Debe mostrar:
```
▲ Next.js 16.5.1
- Local:    http://localhost:3000
✓ Ready in XXXms
```

### 5. Probar en navegador
1. Abrir: http://localhost:3000
2. Hacer clic en "Escuchar instrucciones"
3. **Esperado:** Audio debe cargarse y reproducirse

---

## ✅ Verificación

### Test rápido del endpoint
```bash
curl -X POST http://localhost:3000/api/speech -H "Content-Type: application/json" -d "{\"instructionId\":\"welcome\"}"
```

**Esperado:**
```json
{
  "audio": "data:audio/mpeg;base64,//uQxAAA...",
  "instructionId": "welcome"
}
```

**Si sigue fallando:**
- Verificar que la carpeta `.next` fue eliminada completamente
- Verificar que el build terminó sin errores
- Revisar logs del servidor en la terminal

---

## 🎯 Resultado Esperado

✅ El audio debe funcionar correctamente
✅ No más errores "Failed to load chunk"
✅ Botón de audio carga y reproduce

---

## 🔄 Si Aún Falla

**Plan B: Verificar import dinámico**

Si el problema persiste, puede ser necesario importar el SDK de forma dinámica. Pero primero prueba estos pasos.

**Verificar:**
1. Terminal del servidor - ¿hay errores rojos?
2. Consola del navegador (F12) - ¿qué error específico aparece?
3. Respuesta del curl - ¿qué dice exactamente?

---

**Siguiente paso:** Ejecuta estos comandos y repórtame el resultado.
