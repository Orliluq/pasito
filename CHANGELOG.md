# Changelog - Pasito

Todos los cambios notables en este proyecto serán documentados en este archivo.

---

## [Sprint 3A] - Integración de Amazon Polly

### ✨ Agregado

#### Integración de Amazon Polly
- Cliente Amazon Polly con AWS SDK v3 (`src/lib/polly.ts`)
- Whitelist de 5 instrucciones predefinidas (`src/lib/instructions.ts`)
- API Route Handler POST `/api/speech` para generación de audio
- Componente `InstructionAudio` con controles accesibles (Play/Pause/Stop)
- Integración de audio en todas las páginas:
  - Homepage: Bienvenida
  - Activity paso 1: Requisitos
  - Activity paso 2: Formulario
  - Activity paso 3: Revisión
  - Complete: Felicitación

#### Seguridad
- Whitelist de IDs de instrucciones (no acepta texto arbitrario)
- Default credential provider chain de AWS SDK
- Validación completa de requests
- Timeout de 10 segundos
- Error handling sin exponer internals

#### Accesibilidad
- Nunca auto-play (usuario inicia voluntariamente)
- Texto siempre visible (audio complementario)
- Controles accesibles por teclado
- ARIA labels y live regions completos
- Fallback a texto en caso de error
- Estados visuales claros (iconos + texto)

#### Documentación
- `AWS_CONFIGURATION.md` - Guía completa de configuración AWS
- `TESTING_GUIDE.md` - Guía paso a paso de testing
- `SPRINT_3A_SUMMARY.md` - Resumen ejecutivo del sprint
- `.env.example` - Plantilla de configuración
- `README.md` actualizado con instrucciones de Polly

### 🔧 Corregido

#### Compatibilidad con Next.js 16
- **Fix:** Removidas configuraciones `runtime` y `dynamic` del Route Handler
- **Razón:** No son compatibles con `cacheComponents` habilitado en Next.js 16
- **Impacto:** Ninguno en funcionalidad, solo mejora compatibilidad
- **Referencia:** https://nextjs.org/docs/app/guides/migrating-to-cache-components

### 🎨 Cambiado

#### Cache Headers
- Cambiado de `private, max-age=3600` a `no-store, max-age=0`
- Razón: Mejor control de cache en Next.js 16 con cacheComponents

---

## [Sprint 2A] - Reemplazo de Emojis e Integración de Alpi

### ✨ Agregado

- 10 componentes de iconos SVG personalizados (`src/components/icons/`)
  - CheckIcon, ArrowIcon, AlertIcon, EditIcon, RefreshIcon
  - HomeIcon, InfoIcon, HeartIcon, LockIcon, DocumentIcon
- Componente `Alpi` actualizado para usar imagen `/public/images/alpi.png`

### 🔧 Corregido

- Reemplazados todos los emojis por iconos SVG
- Alpi ahora usa imagen de marca (`alpi.png`) en lugar de emoji

### 📝 Modificado

- `InstructionCard.tsx` - Usa componente Image para Alpi
- `ActivityNavigation.tsx` - ArrowIcon para navegación
- `DemoRegistrationForm.tsx` - AlertIcon y DocumentIcon
- `ReviewSummary.tsx` - EditIcon y LockIcon
- `activity/page.tsx` - CheckIcon y InfoIcon
- `complete/page.tsx` - CheckIcon, RefreshIcon, HomeIcon, HeartIcon
- `page.tsx` (homepage) - HeartIcon
- `Footer.tsx` - Componente Image para alpi.png

---

## [Sprint 2] - Flujo de Actividad Guiada

### ✨ Agregado

#### Componentes de Actividad
- `useActivity` hook - Gestión de estado del recorrido
- `ProgressIndicator` - Indicador visual de progreso
- `ActivityNavigation` - Botones de navegación entre pasos
- `InstructionCard` - Tarjeta de instrucciones con Alpi
- `DemoRegistrationForm` - Formulario de demostración
- `ReviewSummary` - Resumen antes de confirmar

#### Páginas
- `/activity` - Recorrido guiado de 4 pasos
- `/complete` - Pantalla de finalización

#### Tipos
- `activity.ts` - Tipos TypeScript para flujo de actividad

### 🎨 Características

- Validación de formulario en tiempo real
- Navegación entre pasos con estado persistente
- Formulario claramente etiquetado como demostración
- Mensaje claro de que no se envían datos reales
- Accesibilidad WCAG 2.1 AA completa

---

## [Sprint 1] - Configuración Inicial y Diseño

### ✨ Agregado

#### Componentes Base
- `Button` - Botón accesible con variantes
- `Card` - Contenedor de contenido
- `SkipLink` - Saltar al contenido principal
- `Alpi` - Mascota guía (emoji inicial)
- `Footer` - Pie de página con créditos

#### Páginas
- `/` (homepage) - Página de bienvenida

#### Estilos
- Paleta de colores editorial:
  - Morado `#340458`
  - Turquesa `#14CBC8`
  - Amarillo `#FFD737`
  - Lavanda `#F4F0FA`
- CSS tokens personalizados
- Gradientes y sombras
- Clases de utilidad accesibles

#### Configuración
- Next.js 16 con App Router
- TypeScript configurado
- Tailwind CSS v4
- ESLint configurado

#### Documentación
- `requirements.md` - Requisitos del proyecto
- `design.md` - Documento de diseño y arquitectura
- `tasks.md` - Lista de tareas

---

## Convenciones del Proyecto

### Formato de Commits

```
tipo(alcance): descripción breve

[descripción opcional más detallada]

[referencias a issues]
```

**Tipos:**
- `feat`: Nueva característica
- `fix`: Corrección de bug
- `docs`: Solo documentación
- `style`: Cambios de formato (no afectan funcionalidad)
- `refactor`: Refactorización sin cambiar funcionalidad
- `test`: Agregar o modificar tests
- `chore`: Cambios en build, config, etc.

### Versionado

Este proyecto usa versionado por Sprints durante el hackathon:
- Sprint 1: Configuración y diseño base
- Sprint 2: Flujo de actividad guiada
- Sprint 2A: Reemplazo de emojis e imagen de marca
- Sprint 3A: Integración de Amazon Polly

---

## Próximos Sprints (Planeados)

### Sprint 3B: Testing y Optimización
- Testing con credenciales AWS reales
- Optimización de bundle size
- Performance profiling
- Testing de accesibilidad exhaustivo

### Sprint 4: Deployment
- Configuración de IAM Role para Amplify
- Deploy a AWS Amplify Hosting
- Configuración de CI/CD
- Monitoreo con CloudWatch

---

*Última actualización: Sprint 3A - Integración de Amazon Polly*
