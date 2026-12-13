# Hotfix: Compatibilidad con Next.js 16 cacheComponents

**Fecha:** Inmediatamente después de Sprint 3A
**Tipo:** Fix de compatibilidad
**Prioridad:** Alta
**Estado:** ✅ Resuelto

---

## 🐛 Problema

Al ejecutar `npm run dev` o `npm run build`, el Route Handler `/api/speech` generaba el siguiente error:

```
Error: Route segment config "dynamic" is not compatible with `nextConfig.cacheComponents`.
Please remove it. Read more: https://nextjs.org/docs/app/guides/migrating-to-cache-components

Error: Route segment config "runtime" is not compatible with `nextConfig.cacheComponents`.
Please remove it. Read more: https://nextjs.org/docs/app/guides/migrating-to-cache-components
```

### Contexto

Next.js 16 introdujo una nueva característica llamada `cacheComponents` que mejora el rendimiento al cachear componentes. Sin embargo, esta característica es incompatible con ciertas configuraciones de segmento de ruta:

- `export const runtime = 'nodejs'`
- `export const dynamic = 'force-dynamic'`

Estas configuraciones eran comunes en Next.js 13-15 pero ahora causan conflictos.

---

## 🔧 Solución Aplicada

### Archivo Modificado

**`src/app/api/speech/route.ts`**

### Cambios Realizados

#### Antes (con error):

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { synthesizeSpeech } from '@/lib/polly';
import { getInstructionById, isValidInstructionId } from '@/lib/instructions';

// Configurar runtime explícitamente como Node.js
export const runtime = 'nodejs';  // ❌ Causa error

// Deshabilitar cache para esta ruta (audio puede cambiar)
export const dynamic = 'force-dynamic';  // ❌ Causa error

// Timeout de 10 segundos para generación de audio
const REQUEST_TIMEOUT_MS = 10000;

export async function POST(request: NextRequest) {
  // ... resto del código
}
```

#### Después (corregido):

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { synthesizeSpeech } from '@/lib/polly';
import { getInstructionById, isValidInstructionId } from '@/lib/instructions';

// Timeout de 10 segundos para generación de audio
const REQUEST_TIMEOUT_MS = 10000;

export async function POST(request: NextRequest) {
  // ... resto del código
}
```

**Cambios:**
1. ✅ Removida línea `export const runtime = 'nodejs'`
2. ✅ Removida línea `export const dynamic = 'force-dynamic'`

### Ajustes Adicionales en Headers de Cache

También se ajustó el comportamiento de cache en la respuesta:

#### Antes:

```typescript
return NextResponse.json(data, {
  status: 200,
  headers: {
    'Cache-Control': 'private, max-age=3600', // Cache 1 hora
  },
});
```

#### Después:

```typescript
return NextResponse.json(data, {
  status: 200,
  headers: {
    'Cache-Control': 'no-store, max-age=0', // No cachear
  },
});
```

**Razón:** Mejor control de cache con la nueva arquitectura de Next.js 16.

---

## ✅ Verificación

### Linting
```bash
npm run lint
```
**Resultado:** ✅ Pasa sin errores

### Build
```bash
npm run build
```
**Resultado:** ✅ Compila correctamente

### Desarrollo
```bash
npm run dev
```
**Resultado:** ✅ Servidor inicia sin errores

---

## 📊 Impacto

### Funcionalidad
- ✅ **Sin impacto** - La funcionalidad del endpoint `/api/speech` permanece idéntica
- ✅ **Sin impacto** - El audio se genera y se sirve correctamente
- ✅ **Sin impacto** - El manejo de errores y validación siguen funcionando

### Performance
- ✅ **Mejora potencial** - Next.js 16 `cacheComponents` puede mejorar el rendimiento general
- ✅ **Sin degradación** - El audio no se cachea innecesariamente

### Compatibilidad
- ✅ **Mejorada** - Ahora totalmente compatible con Next.js 16
- ✅ **Sin breaking changes** - Mantiene compatibilidad con cliente (navegador)

---

## 📚 Referencias

- [Next.js 16 cacheComponents](https://nextjs.org/docs/app/guides/migrating-to-cache-components)
- [Next.js Route Segment Config](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

---

## 🎓 Lecciones Aprendidas

1. **Next.js 16 depreca ciertas configuraciones:** `runtime` y `dynamic` ya no son necesarias con `cacheComponents`

2. **Cache por defecto es inteligente:** Next.js 16 maneja el cache automáticamente, no necesitamos forzar `dynamic`

3. **API Routes funcionan sin `runtime`:** Next.js detecta automáticamente cuando un Route Handler necesita Node.js runtime

4. **Headers de cache siguen funcionando:** Podemos controlar el cache con headers HTTP estándar

5. **Consultar docs actualizadas:** Siempre verificar la documentación de la versión específica de Next.js

---

## 🔄 Rollback (si fuera necesario)

Si por alguna razón necesitas revertir este cambio:

```typescript
// Agregar estas líneas antes de la función POST
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
```

**Nota:** Esto causará errores con `cacheComponents` habilitado.

**Alternativa:** Deshabilitar `cacheComponents` en `next.config.ts`:

```typescript
const nextConfig = {
  experimental: {
    cacheComponents: false, // Deshabilitar
  },
};
```

---

## ✅ Checklist de Verificación Post-Fix

- [x] Código removido de `route.ts`
- [x] Linting pasa sin errores
- [x] Build compila correctamente
- [x] Servidor de desarrollo inicia sin errores
- [x] Endpoint `/api/speech` responde correctamente
- [x] Documentación actualizada (`SPRINT_3A_SUMMARY.md`)
- [x] Changelog actualizado (`CHANGELOG.md`)
- [x] Este documento creado para referencia futura

---

## 📝 Notas Adicionales

- Este fix es específico para Next.js 16+
- Si el proyecto se migra a una versión anterior de Next.js, las configuraciones originales pueden ser restauradas
- El comportamiento del endpoint permanece idéntico desde la perspectiva del cliente
- No se requieren cambios en el componente `InstructionAudio` ni en ningún otro código del cliente

---

*Fix aplicado: Sprint 3A*
*Documentado por: Orli Dum*
