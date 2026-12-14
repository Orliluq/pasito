# Tasks - Pasito

## Estado del Proyecto

**Fase actual:** ✅ Sprint 3A completado - Amazon Polly integrado  
**Siguiente fase:** 🧪 Testing y documentación final  
**Última actualización:** Sprint 3A - Integración de Amazon Polly con controles de audio accesibles  

---

## Fase 1: Configuración del Proyecto

### 1.1 Configuración Inicial
- [x] Crear proyecto Next.js con TypeScript y Tailwind
- [x] Crear `.env.example` con plantilla (solo AWS_REGION)
- [x] Actualizar `.gitignore` para excluir credenciales (ya incluye .env.local)
- [x] Instalar dependencias AWS SDK v3

**Dependencias instaladas:**
```bash
npm install @aws-sdk/client-polly
```

**Nota sobre credenciales:**
- **NO configurar AWS_ACCESS_KEY_ID ni AWS_SECRET_ACCESS_KEY**
- En desarrollo: usar `aws configure` o AWS SSO
- En producción: IAM Role para SSR Compute en Amplify Hosting

### 1.2 Configuración de Tailwind
- [ ] Verificar versión actual de Tailwind (v4.3.3)
- [ ] Usar configuración CSS-first nativa de Tailwind v4
- [ ] Extender tema con colores accesibles en globals.css
- [ ] Configurar font family (Inter desde Google Fonts)

### 1.3 Estructura de Carpetas
- [ ] Crear `src/components/ui/`
- [ ] Crear `src/components/Stepper/`
- [ ] Crear `src/lib/`
- [ ] Crear `src/hooks/`
- [ ] Crear `src/types/`
- [ ] Crear `public/icons/`

---

## Fase 2: Componentes Base (UI)

### 2.1 Componente `<Button>`
- [ ] Crear `src/components/ui/Button.tsx`
- [ ] Implementar variantes: `primary`, `secondary`, `outline`
- [ ] Implementar tamaños: `sm`, `md`, `lg`
- [ ] Área mínima de clic: 44x44px
- [ ] Estados: hover, focus (ring visible), active, disabled
- [ ] Tipos TypeScript completos
- [ ] Testing manual de accesibilidad (teclado)

### 2.2 Componente `<Card>`
- [ ] Crear `src/components/ui/Card.tsx`
- [ ] Contenedor con padding y sombra sutil
- [ ] Variante con borde opcional
- [ ] Responsive padding

### 2.3 Componente `<SkipLink>`
- [ ] Crear `src/components/ui/SkipLink.tsx`
- [ ] "Saltar al contenido principal"
- [ ] Visible solo al recibir focus
- [ ] Scroll a `<main id="main-content">`

---

## Fase 3: Layout y Navegación

### 3.1 Layout Raíz
- [ ] Actualizar `src/app/layout.tsx`
- [ ] Configurar metadata accesible:
  - `lang="es"`
  - `<title>` descriptivo
  - `<meta name="description">`
  - Viewport responsive
- [ ] Importar fuente Inter de Google Fonts
- [ ] Incluir `<SkipLink />`
- [ ] Estructura semántica: `<header>`, `<main id="main-content">`, `<footer>`

### 3.2 Estilos Globales
- [ ] Configurar `src/app/globals.css`
- [ ] Importar Tailwind directives
- [ ] Definir CSS custom para focus rings accesibles
- [ ] Configurar `prefers-reduced-motion` para animaciones

---

## Fase 4: Página de Bienvenida

### 4.1 Contenido Principal
- [ ] Crear/actualizar `src/app/page.tsx`
- [ ] Agregar logo/icono de Pasito
- [ ] Título: "Pasito" como `<h1>`
- [ ] Tagline: "Aprende paso a paso, sin complicaciones"
- [ ] Descripción breve (2-3 líneas)
- [ ] Botón "Comenzar" → navega a `/activity`

### 4.2 Interacción con Audio (opcional en MVP)
- [ ] Botón "Escuchar explicación"
- [ ] Llamar a `/api/speech` con `instructionId: "welcome"`
- [ ] Mostrar texto alternativo siempre visible

---

## Fase 5: Sistema de Pasos (Stepper)

### 5.1 Hook `useSteps`
- [ ] Crear `src/hooks/useSteps.ts`
- [ ] Estado: `currentStep: number`
- [ ] Funciones: `nextStep()`, `previousStep()`, `goToStep(n)`
- [ ] Validación de límites (0 a totalSteps - 1)
- [ ] Tipos TypeScript

### 5.2 Componente `<ProgressBar>`
- [ ] Crear `src/components/Stepper/ProgressBar.tsx`
- [ ] Mostrar "Paso X de Y"
- [ ] Barra de progreso visual (CSS/Tailwind)
- [ ] `role="progressbar"` con atributos ARIA:
  - `aria-valuenow={currentStep + 1}`
  - `aria-valuemin={1}`
  - `aria-valuemax={totalSteps}`
  - `aria-label="Progreso del recorrido"`

### 5.3 Componente `<Stepper>`
- [ ] Crear `src/components/Stepper/Stepper.tsx`
- [ ] Props: `currentStep`, `totalSteps`, `onNext`, `onPrevious`
- [ ] Renderizar `<ProgressBar />`
- [ ] Contenedor para contenido del paso actual
- [ ] Botones de navegación:
  - "Anterior" (disabled en paso 0)
  - "Siguiente" / "Confirmar" (último paso)

### 5.4 Componente `<Step>`
- [ ] Crear `src/components/Stepper/Step.tsx`
- [ ] Props: `title`, `description`, `children`
- [ ] Contenedor semántico (`<section>`)
- [ ] `aria-live="polite"` para anunciar cambio de paso

---

## Fase 6: Contenido de los Pasos

### 6.1 Instrucciones Predefinidas
- [ ] Crear `src/lib/instructions.ts`
- [ ] Definir tipo `Instruction` (id, text)
- [ ] Crear objeto `instructions` con:
  - `welcome`
  - `step1`
  - `step2`
  - `step3`
  - `step4`
  - `complete`
- [ ] Función `getInstructionById(id: string)`

### 6.2 Paso 1: Bienvenida al Curso
- [ ] Texto: "Estás a punto de inscribirte..."
- [ ] Botón "Escuchar instrucción" (instructionId: `step1`)
- [ ] Botón "Siguiente"

### 6.3 Paso 2: Qué Necesitarás
- [ ] Texto: "Solo necesitarás tu nombre y email..."
- [ ] Lista de requisitos (opcional, visual)
- [ ] Botón "Escuchar instrucción" (instructionId: `step2`)
- [ ] Botón "Siguiente"

### 6.4 Paso 3: Formulario
- [ ] Componente `<CourseForm>`
- [ ] **Aviso destacado:** "Este es un formulario de demostración. No envía datos reales."
- [ ] Inputs:
  - Nombre (text, required, placeholder: "Ejemplo: María García")
  - Email (email, required, placeholder: "ejemplo@correo.com")
- [ ] Labels accesibles con `htmlFor`
- [ ] Validación en tiempo real (onChange)
- [ ] Mensajes de error con `role="alert"` y `aria-describedby`
- [ ] Botón "Siguiente" (disabled hasta validación)

### 6.5 Paso 4: Revisión
- [ ] Mostrar datos ingresados (nombre, email)
- [ ] Texto: "Revisa que tus datos sean correctos..."
- [ ] **Recordatorio:** "Estos datos son ficticios y no se guardarán."
- [ ] Botón "Confirmar inscripción" → navega a `/complete`

---

## Fase 7: Componente de Audio

### 7.1 Componente `<InstructionAudio>`
- [x] Crear `src/components/activity/InstructionAudio.tsx`
- [x] Props: `instructionId`, `textFallback`, `className?`
- [x] Estados: `isLoading`, `isPlaying`, `isPaused`, `error`
- [x] Función `fetchAudio(instructionId: string)`
  - Llama a `/api/speech`
  - Recibe `audio` (base64 data URL)
  - Cachea audio en memoria para sesión
- [x] Controles accesibles:
  - Botón principal: Play/Pause (con iconos y texto)
  - Botón Stop (visible solo cuando reproduce/pausa)
  - Botón Reintentar (visible solo en error)
- [x] Manejo de errores (timeout, red, Polly)
- [x] Estados visuales:
  - Idle: botón "Escuchar instrucciones" 🔊
  - Loading: "Cargando audio..." ⏳
  - Playing: "Pausar audio" ⏸️
  - Paused: "Continuar audio" ▶️
  - Error: "Error al cargar audio" ⚠️
- [x] `aria-label` descriptivos en botones
- [x] `aria-busy="true"` durante carga
- [x] `aria-live="polite"` para anuncios de estado
- [x] Recordatorio visible: "El audio es opcional"
- [x] Mensaje de error visible con fallback a texto
- [x] No auto-play (usuario inicia voluntariamente)

### 7.2 Integración en InstructionCard
- [x] Actualizar `src/components/activity/InstructionCard.tsx`
- [x] Agregar prop `instructionId?: string`
- [x] Renderizar `<InstructionAudio>` si `instructionId` está presente
- [x] Posicionar audio entre título y descripción
- [x] Mantener texto de instrucciones siempre visible

### 7.3 Integración en Páginas
- [x] Actualizar `src/app/page.tsx` (homepage)
  - Agregar audio de bienvenida (`instructionId="welcome"`)
- [x] Actualizar `src/app/activity/page.tsx`
  - Pasar `instructionId="requirements"` a etapa 1
  - Pasar `instructionId="form"` a etapa 2
  - Pasar `instructionId="review"` a etapa 3
- [x] Actualizar `src/app/complete/page.tsx`
  - Agregar audio de felicitación (`instructionId="complete"`)

---

## Fase 8: Integración con Amazon Polly

### 8.1 Cliente Polly (Servidor)
- [x] Crear `src/lib/polly.ts`
- [x] Importar `PollyClient` y `SynthesizeSpeechCommand` de `@aws-sdk/client-polly`
- [x] Configurar cliente **sin credenciales explícitas**:
  - Usar AWS SDK default credential provider chain
  - Solo configurar región desde `process.env.AWS_REGION` (opcional)
- [x] Función `synthesizeSpeech(text: string): Promise<Buffer>`
  - Parámetros:
    - `Engine: 'standard'`
    - `VoiceId: 'Mia'`
    - `LanguageCode: 'es-MX'`
    - `OutputFormat: 'mp3'`
    - `Text: text`
  - Convertir stream a Buffer
  - Retornar Buffer

**IMPORTANTE:** No usar `credentials: { accessKeyId, secretAccessKey }` en PollyClient

### 8.2 Route Handler `/api/speech`
- [x] Crear `src/app/api/speech/route.ts`
- [x] Método: `POST`
- [x] Request body: `{ instructionId: string }`
- [x] Validación:
  - `instructionId` es string no vacío
  - `instructionId` está en whitelist (instrucciones predefinidas)
- [x] Obtener texto de `getInstructionById(instructionId)`
- [x] Llamar a `synthesizeSpeech(text)`
- [x] Convertir Buffer a base64
- [x] Retornar JSON:
  ```json
  {
    "audio": "data:audio/mpeg;base64,...",
    "instructionId": "welcome"
  }
  ```
- [x] Manejo de errores:
  - 400: ID inválido
  - 500: Error de Polly (retornar solo texto)
  - Timeout: 10 segundos

### 8.3 Variables de Entorno
- [x] Crear `.env.example` con solo `AWS_REGION` (opcional)
- [x] Verificar que `.gitignore` incluye `.env.local`
- [x] **NO crear .env.local con credenciales AWS**
- [x] Documentar uso del default credential provider chain

### 8.4 Instrucciones Predefinidas
- [x] Crear `src/lib/instructions.ts`
- [x] Definir tipo `Instruction` (id, text, description)
- [x] Crear objeto `instructions` con:
  - `welcome` - Mensaje de bienvenida
  - `requirements` - Paso 1: Requisitos
  - `form` - Paso 2: Formulario
  - `review` - Paso 3: Revisión
  - `complete` - Pantalla de finalización
- [x] Función `getInstructionById(id: string)`
- [x] Función `isValidInstructionId(id: string)`
- [x] Función `getValidInstructionIds()`

---

## Fase 9: Página de Recorrido Guiado

### 9.1 Lógica Principal
- [ ] Crear/actualizar `src/app/activity/page.tsx`
- [ ] Usar `useSteps(4)` para manejar navegación
- [ ] Estado de formulario:
  ```typescript
  const [formData, setFormData] = useState({ name: '', email: '' });
  ```
- [ ] Renderizar `<Stepper>` con `currentStep`
- [ ] Renderizar contenido condicional según paso actual

### 9.2 Integrar Componentes
- [ ] `<ProgressBar currentStep={currentStep} totalSteps={4} />`
- [ ] `<AudioPlayer instructionId={...} text={...} />` en cada paso
- [ ] `<CourseForm>` en paso 2 (index 2)
- [ ] Botones de navegación con lógica condicional

### 9.3 Accesibilidad
- [ ] `aria-live="polite"` para anunciar cambio de paso
- [ ] Focus automático en título del nuevo paso
- [ ] Landmark `<main>` con `id="main-content"`

---

## Fase 10: Pantalla de Finalización

### 10.1 Contenido
- [ ] Crear/actualizar `src/app/complete/page.tsx`
- [ ] Icono de éxito ✓ (SVG accesible)
- [ ] Título: "¡Has completado el recorrido!" (`<h1>`)
- [ ] **Mensaje claro:** "Has terminado la demostración. Ningún dato fue enviado o registrado."
- [ ] Botón "Volver al inicio" → navega a `/`

### 10.2 Accesibilidad
- [ ] `aria-live="assertive"` para anunciar éxito inmediatamente
- [ ] Focus automático en título de éxito
- [ ] Botón "Escuchar mensaje" (instructionId: `complete`)

---

## Fase 11: Formulario de Inscripción

### 11.1 Componente `<CourseForm>`
- [ ] Crear `src/components/CourseForm.tsx`
- [ ] Props:
  ```typescript
  interface CourseFormProps {
    onSubmit: (data: { name: string; email: string }) => void;
    initialData?: { name: string; email: string };
  }
  ```
- [ ] Campos:
  - Nombre: `<input type="text" required />`
  - Email: `<input type="email" required />`
- [ ] Labels con `htmlFor` asociado
- [ ] Validación:
  - Nombre: no vacío, >= 2 caracteres
  - Email: formato válido (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- [ ] Estados de error por campo
- [ ] Mensajes de error accesibles:
  - `id="name-error"`, `role="alert"`
  - `aria-describedby="name-error"` en input
  - `aria-invalid="true"` si hay error

### 11.2 Validación
- [ ] Función `validateName(name: string): string | null`
- [ ] Función `validateEmail(email: string): string | null`
- [ ] Validación en `onChange` (opcional, para UX)
- [ ] Validación en `onSubmit` (obligatorio)
- [ ] Deshabilitar botón "Siguiente" hasta que form sea válido

---

## Fase 12: Estilos y Accesibilidad

### 12.1 Focus Rings
- [ ] Configurar outline visible en todos los elementos interactivos
- [ ] Usar `ring-2 ring-blue-500 ring-offset-2` (Tailwind)
- [ ] Testear con navegación por teclado (Tab)

### 12.2 Alto Contraste
- [ ] Verificar contrastes con herramientas (WebAIM, Chrome DevTools)
- [ ] Texto principal: ratio >= 4.5:1
- [ ] Texto grande: ratio >= 3:1
- [ ] Iconos y gráficos: ratio >= 3:1

### 12.3 Responsive
- [ ] Testear en:
  - Mobile (375px - iPhone SE)
  - Tablet (768px - iPad)
  - Desktop (1280px+)
- [ ] Ajustar padding y font-sizes con breakpoints
- [ ] Asegurar que botones sean tocables (min 44x44px)

### 12.4 Animaciones
- [ ] Respetar `prefers-reduced-motion`
- [ ] Desactivar transiciones si usuario lo prefiere
- [ ] Transiciones suaves (150-300ms) solo para cambios de estado

---

## Fase 13: Testing

### 13.1 Testing Manual
- [ ] Navegación completa con teclado (sin mouse)
- [ ] Testear con lector de pantalla (NVDA en Windows o VoiceOver en Mac)
- [ ] Verificar orden de foco lógico
- [ ] Testear formulario con validaciones

### 13.2 Testing Automatizado
- [ ] Lighthouse Audit (Accesibilidad >= 95)
- [ ] axe DevTools (0 errores críticos)
- [ ] Verificar HTML semántico (validator.w3.org)

### 13.3 Testing de Audio
- [ ] Reproducción exitosa de audio en cada paso
- [ ] Manejo de errores (simular fallo de Polly)
- [ ] Fallback a texto si no hay audio disponible
- [ ] Testear con conexión lenta (throttling)

### 13.4 Testing Responsive
- [ ] Chrome DevTools Device Mode
- [ ] Testear en dispositivos reales (si disponible)
- [ ] Verificar legibilidad de texto en mobile
- [ ] Verificar tamaño de botones tocables

---

## Fase 14: Documentación

### 14.1 README.md
- [ ] Descripción del proyecto
- [ ] Propósito y contexto (Hackathon)
- [ ] Stack tecnológico
- [ ] Requisitos previos (Node.js, npm, cuenta AWS)
- [ ] Instrucciones de instalación:
  ```bash
  npm install
  cp .env.example .env.local
  # Configurar credenciales AWS
  npm run dev
  ```
- [ ] Instrucciones de despliegue con Amplify
- [ ] Screenshots (opcional)
- [ ] Créditos y licencia

### 14.2 Documentación AWS
- [ ] Crear `AWS_SERVICES.md`
- [ ] Listar servicios usados:
  - Amazon Polly (TTS)
  - AWS Amplify Gen 3 (Hosting)
- [ ] Explicar configuración de cada servicio
- [ ] Incluir permisos IAM necesarios
- [ ] Costos estimados

### 14.3 Instrucciones de Despliegue
- [ ] Crear `DEPLOYMENT.md`
- [ ] Pasos para configurar AWS Amplify:
  1. Crear app en Amplify Console
  2. Conectar repositorio Git
  3. Configurar variables de entorno
  4. Configurar build settings (auto)
  5. Deploy y obtener URL
- [ ] Troubleshooting común

---

## Fase 15: Configuración de AWS Amplify Hosting

⚠️ **NO EJECUTAR SIN AUTORIZACIÓN**

### 15.1 Configuración en Amplify Console
- [ ] Crear aplicación en AWS Amplify Console
- [ ] Conectar repositorio Git
- [ ] **No configurar Amplify Gen 2 backend**
- [ ] Configurar IAM Role para SSR Compute con `polly:SynthesizeSpeech`
- [ ] Verificar que build settings detectan Next.js SSR

### 15.2 Deployment
- [ ] Build de producción local: `npm run build`
- [ ] Verificar que build funciona: `npm start`
- [ ] Deploy desde Git en Amplify Console
- [ ] Verificar URL pública
- [ ] Testear aplicación en producción

### 15.3 Variables de Entorno en Amplify (Opcional)
- [ ] Ir a Amplify Console → App Settings → Environment variables
- [ ] Agregar solo si es necesario:
  - `AWS_REGION` (opcional, default: us-east-1)
- [ ] **NO agregar AWS_ACCESS_KEY_ID ni AWS_SECRET_ACCESS_KEY**
- [ ] El IAM Role se configura en la sección de permisos del app

---

## Fase 16: Optimizaciones Finales

### 16.1 Performance
- [ ] Optimizar imágenes (usar next/image)
- [ ] Lazy loading de componentes pesados
- [ ] Verificar bundle size (npm run build)
- [ ] Configurar caching apropiado

### 16.2 SEO
- [ ] Metadata completo en cada página
- [ ] Open Graph tags (opcional)
- [ ] Sitemap.xml (opcional)

### 16.3 Monitoreo
- [ ] Configurar logging de errores
- [ ] Monitorear uso de Polly (AWS Console)
- [ ] Verificar costos de AWS

---

## Checklist de Entregables

### Código
- [ ] Repositorio Git con commits descriptivos
- [ ] Código limpio y comentado
- [ ] Tipos TypeScript completos
- [ ] Sin errores de ESLint
- [ ] `.env.example` incluido
- [ ] `.gitignore` apropiado

### Documentación
- [ ] `README.md` completo
- [ ] `requirements.md` ✅ (completado)
- [ ] `design.md` ✅ (completado)
- [ ] `tasks.md` ✅ (este documento)
- [ ] `AWS_SERVICES.md`
- [ ] `DEPLOYMENT.md`

### Aplicación
- [ ] Página de bienvenida funcional
- [ ] Recorrido de 4 pasos completo
- [ ] Formulario con validación
- [ ] Audio con Polly funcional
- [ ] Pantalla de finalización
- [ ] Accesibilidad validada (Lighthouse, axe)
- [ ] Responsive en todos los dispositivos
- [ ] Desplegada en AWS Amplify con URL pública

---

## Prioridades

### 🔴 Crítico (MVP)
- Stepper funcional con 4 pasos
- Integración con Amazon Polly
- Accesibilidad básica (teclado, ARIA)
- Formulario con validación
- Despliegue en Amplify

### 🟡 Importante (Post-MVP rápido)
- Optimización de performance
- Documentación completa
- Testing exhaustivo

### 🟢 Deseable (Futuro)
- Múltiples actividades
- Traducción a otros idiomas
- Analytics con Pinpoint

---

## Notas de Implementación

### Orden Sugerido
1. ✅ Configuración inicial (Fase 1)
2. UI básica (Fases 2-3)
3. Sistema de pasos (Fase 5)
4. Contenido estático (Fase 6, sin audio)
5. Integración Polly (Fase 8)
6. Audio player (Fase 7)
7. Formulario (Fase 11)
8. Finalización (Fase 10)
9. Testing (Fase 13)
10. Documentación (Fase 14)
11. Deployment (Fase 15)

### Tiempo Estimado por Fase
- Fases 1-3: ~2 horas
- Fases 4-6: ~3 horas
- Fases 7-8: ~2 horas
- Fases 9-11: ~3 horas
- Fases 12-13: ~2 horas
- Fase 14: ~1 hora
- Fase 15: ~1 hora

**Total estimado:** ~14 horas de desarrollo

---

## Dependencias Externas

### NPM Packages
```json
{
  "dependencies": {
    "next": "^16.2.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@aws-sdk/client-polly": "^3.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "typescript": "^5.0.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^16.2.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

### Servicios AWS
- Amazon Polly (costo por caracteres sintetizados)
- AWS Amplify Hosting (hosting con SSR, costo por GB transferido y build minutes)

**Nota:** No se usa Amplify Gen 2 backend (sin base de datos, sin autenticación)

---

## Control de Cambios

| Fecha      | Versión | Cambios                        |
|------------|---------|--------------------------------|
| 2026-12-13 | 1.0     | Documento inicial creado       |

---

## Contacto y Soporte

Para dudas sobre el proyecto, consultar:
- `requirements.md` - Requisitos y alcance
- `design.md` - Arquitectura y decisiones técnicas
- Este documento (`tasks.md`) - Lista de tareas pendientes

**Repositorio:** (agregar URL cuando esté disponible)  
**Hackathon:** AWS desde Cero - Código Facilito
