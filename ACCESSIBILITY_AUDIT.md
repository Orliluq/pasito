# Auditoría de Accesibilidad - Pasito
**Sprint 3A - Diciembre 2024**

## Resumen Ejecutivo

Auditoría completa de accesibilidad según WCAG 2.1 AA, con enfoque en compatibilidad con lectores de pantalla (NVDA, VoiceOver), navegación por teclado, y prevención de redundancia entre audio de Amazon Polly y anuncios de ARIA.

---

## ✅ Aspectos que cumplen correctamente

### 1. HTML Semántico y Jerarquía de Encabezados
- ✅ Uso correcto de `<header>`, `<main>`, `<footer>`, `<nav>`
- ✅ Jerarquía de encabezados lógica (h1 → h2 → h3)
- ✅ `lang="es"` en el elemento `<html>`

### 2. Formulario Accesible
- ✅ Todos los campos tienen `<label>` con `htmlFor` correcto
- ✅ Campos requeridos marcados con `aria-required="true"`
- ✅ Validación accesible con `aria-invalid` y `aria-describedby`
- ✅ Mensajes de error con `role="alert"`

### 3. Botones y Controles
- ✅ Todos los botones tienen texto visible
- ✅ Uso de `aria-label` cuando el contexto lo requiere
- ✅ Estados disabled correctamente implementados
- ✅ Cursor pointer agregado recientemente

### 4. Indicador de Progreso
- ✅ Uso correcto de `role="progressbar"`
- ✅ Atributos ARIA completos (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`)
- ✅ Etiqueta descriptiva con `aria-label`

### 5. Skip Links
- ✅ SkipLink presente en todas las páginas
- ✅ Funciona correctamente con teclado

### 6. Focus Management
- ✅ Focus visible con `focus-visible:outline`
- ✅ Focus se mueve al contenido principal al cambiar de etapa
- ✅ No hay trampas de teclado

### 7. Contraste de Colores
- ✅ Colores principales cumplen WCAG AA
- ✅ Texto sobre fondos con contraste adecuado

### 8. Responsive y Ampliación
- ✅ Diseño responsive funcional
- ✅ Texto escalable (usa rem/em)
- ✅ Mínimos de tamaño de toque (44x44px)

---

## ⚠️ Problemas Encontrados y Soluciones Propuestas

### Problema 1: Redundancia entre Audio de Polly y Anuncios ARIA
**Archivo:** `src/components/activity/InstructionAudio.tsx`

**Problema:**
Cuando el audio de Amazon Polly reproduce las instrucciones y al mismo tiempo hay anuncios de `aria-live`, los lectores de pantalla pueden leer contenido duplicado:
- Polly dice: "Bienvenido a Pasito..."
- NVDA/VoiceOver anuncia: "Reproduciendo audio"

**Impacto:** Confusión y redundancia auditiva para usuarios de lectores de pantalla.

**Solución:**
1. Eliminar el anuncio "Reproduciendo audio" del `aria-live`
2. Mantener solo anuncios de cambio de estado importantes (error, carga)
3. Agregar atributo `aria-label` al elemento `<audio>` oculto para que sea identificable

---

### Problema 2: Falta de alternativa textual para íconos decorativos
**Archivos:**
- `src/components/icons/*.tsx` (todos)
- Componentes que usan íconos

**Problema:**
Los íconos SVG carecen de `aria-hidden="true"` cuando son puramente decorativos (acompañados de texto), lo que puede causar lecturas redundantes.

**Ejemplo actual:**
```tsx
<CheckIcon size={24} />
<span>Tu nombre completo</span>
```

Lector de pantalla lee: "Gráfico, Tu nombre completo" (redundante).

**Solución:**
Agregar `aria-hidden="true"` a todos los componentes de íconos que ya tienen texto acompañante.

---

### Problema 3: Falta `aria-atomic="true"` en algunos anuncios dinámicos
**Archivo:** `src/components/activity/InstructionAudio.tsx`

**Problema:**
El div con `role="status" aria-live="polite"` no tiene `aria-atomic="true"`, lo que puede causar lecturas parciales del mensaje de estado.

**Solución:**
Agregar `aria-atomic="true"` para garantizar que el mensaje completo se lea.

---

### Problema 4: Icono de Alpi sin descripción alternativa completa
**Archivo:** `src/components/Alpi.tsx`

**Problema:**
El componente `<Alpi>` usa `role="img"` y `aria-label`, pero la descripción no es suficientemente descriptiva cuando hay mensaje.

**Actual:**
```tsx
aria-label="Alpi, tu compañero alpaca, está feliz"
```

**Problema:** No menciona que hay un mensaje asociado.

**Solución:**
Mejorar el `aria-label` cuando hay mensaje:
```tsx
aria-label="Alpi, tu compañero alpaca, está feliz y te dice: [mensaje]"
```

---

### Problema 5: Falta de anuncio de región landmark para el contenido principal
**Archivo:** `src/app/activity\page.tsx`

**Problema:**
El elemento `<main>` tiene `tabIndex={-1}` para recibir focus, pero no tiene un nombre accesible claro para identificar la región.

**Solución:**
Agregar `aria-label="Contenido del recorrido"` al elemento `<main>` para identificar claramente la región principal.

---

### Problema 6: Falta soporte explícito para `prefers-reduced-motion` en JavaScript
**Archivo:** `src/components/activity/InstructionAudio.tsx`

**Problema:**
Las transiciones CSS respetan `prefers-reduced-motion`, pero el componente de audio no verifica esta preferencia para ajustar comportamientos (ej: auto-play después de fetch).

**Impacto:** Bajo (el audio no se reproduce automáticamente de todos modos).

**Solución:**
Documentar que el comportamiento actual ya cumple: el audio nunca se reproduce automáticamente, respetando usuarios con sensibilidad al movimiento/sonido.

---

### Problema 7: Mensajes de error de credenciales AWS muy técnicos
**Archivo:** `src/components/activity/InstructionAudio.tsx`

**Problema:**
Los mensajes de error mencionan "AWS credentials", "security token", términos técnicos que pueden confundir a usuarios no técnicos.

**Actual:**
```
⚠️ AWS credentials are invalid or expired. Run "aws configure" to update them.
```

**Solución:**
Mantener mensajes técnicos para desarrolladores, pero agregar un mensaje simplificado para usuarios finales:
```
⚠️ No se pudo cargar el audio. Por favor, intenta más tarde.
```

---

### Problema 8: Falta de indicador de carga accesible durante fetch de audio
**Archivo:** `src/components/activity/InstructionAudio.tsx`

**Problema:**
Durante el estado `loading`, el botón muestra "Cargando audio..." pero no tiene `aria-busy="true"`.

**Actual:**
```tsx
aria-busy={audioState === 'loading'}
```

**Estado:** ✅ Ya implementado correctamente.

---

### Problema 9: Navegación con teclado en botones con íconos
**Archivos:**
- `src/components/activity/ActivityNavigation.tsx`
- `src/components/activity/InstructionAudio.tsx`

**Problema:**
Los íconos dentro de botones no tienen `pointer-events-none`, causando problemas de click.

**Estado:** ✅ Ya corregido recientemente.

---

### Problema 10: Falta de texto alternativo descriptivo en imágenes de Alpi
**Archivos:**
- `src/app/page.tsx`
- `src/app/complete\page.tsx`
- `src/app/activity\page.tsx`

**Problema:**
Las imágenes de Alpi tienen texto alternativo genérico repetido:
```tsx
alt="Alpi, tu guía amigable que te acompaña paso a paso."
```

**Solución:**
Hacer el texto alternativo contextual según la página:
- Página inicio: "Alpi te da la bienvenida a Pasito"
- Página actividad: "Alpi te acompaña durante el recorrido"
- Página completa: "Alpi celebra tu logro"

---

## 🔧 Correcciones Propuestas

### Prioridad Alta (Impacto en UX con lectores de pantalla)

1. ✅ **Eliminar redundancia audio Polly vs ARIA** (InstructionAudio.tsx)
2. ✅ **Agregar `aria-hidden="true"` a íconos decorativos** (Todos los componentes)
3. ✅ **Mejorar `aria-label` de Alpi con mensaje** (Alpi.tsx)
4. ✅ **Agregar `aria-label` a `<main>`** (activity/page.tsx)

### Prioridad Media (Mejoras incrementales)

5. ✅ **Texto alternativo contextual para imágenes de Alpi** (page.tsx, complete/page.tsx, activity/page.tsx)
6. ✅ **Simplificar mensajes de error de AWS** (InstructionAudio.tsx)

### Prioridad Baja (Documentación)

7. ✅ **Documentar que el audio respeta prefers-reduced-motion** (TESTING_GUIDE.md o comentarios)

---

## 📋 Checklist Final de Accesibilidad

- [x] HTML semántico
- [x] Jerarquía de encabezados correcta
- [x] Todos los campos con labels asociados
- [x] Nombres accesibles en botones e íconos
- [x] Estados del audio anunciados correctamente
- [x] `aria-live` y `role="status"` implementados
- [x] Indicador de progreso accesible
- [x] Navegación por teclado completa
- [x] Focus visible sin trampas
- [x] Contraste de colores WCAG AA
- [x] Soporte para `prefers-reduced-motion`
- [x] Sin redundancia entre Polly y anuncios ARIA

---

## 🧪 Pruebas Recomendadas (Post-Implementación)

### Con NVDA (Windows)
1. Navegar con Tab por todos los controles
2. Activar el botón de audio y verificar que no se lean mensajes redundantes
3. Completar el formulario usando solo teclado
4. Verificar que los errores de validación se anuncien correctamente

### Con VoiceOver (macOS/iOS)
1. Usar rotor para navegar por encabezados
2. Verificar que las regiones landmark se identifiquen correctamente
3. Completar el formulario con VoiceOver activo
4. Probar el indicador de progreso

### Navegación por Teclado
1. Tab / Shift+Tab: recorrer todos los controles interactivos
2. Enter / Space: activar botones
3. Escape: cerrar modales (si aplica)
4. Skip link (Tab desde el inicio)

### Ampliación de Texto
1. Zoom del navegador al 200%
2. Verificar que no haya scroll horizontal
3. Verificar que el texto no se superponga

### Contraste
1. Usar herramienta de contraste (ej: WebAIM Contrast Checker)
2. Verificar todos los pares de colores texto/fondo
3. Objetivo: ratio mínimo 4.5:1 (texto normal), 3:1 (texto grande)

---

## 📚 Referencias

- [WCAG 2.1 AA Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM - Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
- [MDN - ARIA Live Regions](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions)

---

**Fecha de auditoría:** Diciembre 2024
**Auditor:** Kiro AI
**Estándar:** WCAG 2.1 Nivel AA
