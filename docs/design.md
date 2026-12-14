# Design Document - Pasito

## Visión General

Pasito es una aplicación web progresiva que guía a usuarios paso a paso en actividades digitales, priorizando accesibilidad, claridad y simplicidad.

---

## Arquitectura del Sistema

### Diagrama de Alto Nivel

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENTE                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │            Next.js App (Browser)                       │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │ │
│  │  │  Páginas     │  │  Componentes │  │  Hooks       │ │ │
│  │  │  - /         │  │  - Stepper   │  │  - useAudio  │ │ │
│  │  │  - /activity │  │  - Progress  │  │  - useSteps  │ │ │
│  │  │  - /complete │  │  - Form      │  │              │ │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                            │                                 │
│                            │ fetch('/api/speech')            │
│                            ▼                                 │
└─────────────────────────────────────────────────────────────┘
                             │
                             │ HTTPS
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                      NEXT.JS SERVER                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │         Route Handlers (API Routes)                    │ │
│  │  ┌──────────────────────────────────────────────────┐ │ │
│  │  │  /api/speech                                      │ │ │
│  │  │  - Valida instructionId                           │ │ │
│  │  │  - Obtiene texto predefinido                      │ │ │
│  │  │  - Invoca Polly con AWS SDK v3                    │ │ │
│  │  │  - Retorna audio MP3 (base64 o stream)            │ │ │
│  │  └──────────────────────────────────────────────────┘ │ │
│  └────────────────────────────────────────────────────────┘ │
│                            │                                 │
│                            │ AWS SDK v3                      │
│                            ▼                                 │
└─────────────────────────────────────────────────────────────┘
                             │
                             │ IAM Role / Credentials
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                      AWS SERVICES                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Amazon Polly                                          │ │
│  │  - SynthesizeSpeech API                                │ │
│  │  - Engine: standard                                      │ │
│  │  - Voice: Mia (es-MX)                                  │ │
│  │  - Format: MP3                                         │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  AWS Amplify Hosting (SSR)                             │ │
│  │  - Next.js SSR + Route Handlers                        │ │
│  │  - CI/CD automático desde Git                          │ │
│  │  - IAM Role para SSR Compute                           │ │
│  │  - HTTPS + CDN                                         │ │
│  │  - Sin backend Amplify Gen 2                           │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## Estructura de Directorios

```
pasito/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout raíz con metadata accesible
│   │   ├── page.tsx                # Página de bienvenida
│   │   ├── activity/
│   │   │   └── page.tsx            # Recorrido guiado (stepper)
│   │   ├── complete/
│   │   │   └── page.tsx            # Pantalla de finalización
│   │   ├── api/
│   │   │   └── speech/
│   │   │       └── route.ts        # Route Handler para Polly
│   │   └── globals.css             # Estilos globales + Tailwind
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx          # Botón accesible reutilizable
│   │   │   ├── Card.tsx            # Contenedor de contenido
│   │   │   └── SkipLink.tsx        # Skip to main content
│   │   ├── Stepper/
│   │   │   ├── Stepper.tsx         # Contenedor de pasos
│   │   │   ├── Step.tsx            # Paso individual
│   │   │   └── ProgressBar.tsx     # Barra de progreso visual
│   │   ├── AudioPlayer.tsx         # Reproductor con Polly
│   │   └── CourseForm.tsx          # Formulario de demostración
│   │
│   ├── lib/
│   │   ├── polly.ts                # Cliente AWS Polly (servidor)
│   │   ├── instructions.ts         # Textos predefinidos por ID
│   │   └── constants.ts            # Constantes globales
│   │
│   ├── hooks/
│   │   ├── useSteps.ts             # Lógica de navegación de pasos
│   │   └── useAudio.ts             # Manejo de reproducción de audio
│   │
│   └── types/
│       ├── instruction.ts          # Tipo Instruction
│       └── step.ts                 # Tipo Step
│
├── public/
│   ├── icons/                      # Iconos SVG accesibles
│   └── logo.svg                    # Logo de Pasito
│
├── amplify.yml                  # Configuración Amplify Hosting
├── .env.local                  # Variables de entorno locales (opcional)
├── .env.example                # Plantilla de variables (AWS_REGION)
├── next.config.ts                  # Configuración Next.js
├── tailwind.config.ts              # Configuración Tailwind
├── tsconfig.json                   # Configuración TypeScript
├── package.json
├── README.md                       # Documentación principal
├── requirements.md                 # Este documento de requerimientos
├── design.md                       # Este documento de diseño
└── tasks.md                        # Lista de tareas
```

---

## Diseño de Componentes

### 1. Layout Principal (`src/app/layout.tsx`)

**Responsabilidades:**
- Estructura HTML accesible (`lang="es"`)
- Metadata para SEO y accesibilidad
- Skip link para saltar navegación
- Fuente con buen contraste y legibilidad

**Características accesibles:**
- `<html lang="es">`
- `<title>` descriptivo
- Meta viewport para responsive
- Semantic HTML (`<header>`, `<main>`, `<footer>`)

---

### 2. Página de Bienvenida (`src/app/page.tsx`)

**Contenido:**
- Logo y nombre "Pasito"
- Tagline: "Aprende paso a paso, sin complicaciones"
- Descripción breve del propósito
- Botón "Comenzar"
- Botón opcional "Escuchar explicación" (Polly)

**Interacciones:**
- Click en "Comenzar" → navega a `/activity`
- Click en "Escuchar" → reproduce audio de bienvenida

**Accesibilidad:**
- `<h1>` para título principal
- `aria-label` descriptivos en botones
- Contraste mínimo 4.5:1
- Focus visible en botones

---

### 3. Recorrido Guiado (`src/app/activity/page.tsx`)

**Estados:**
```typescript
{
  currentStep: number;      // 0-3 (4 pasos totales)
  formData: {
    name: string;
    email: string;
  };
  isAudioPlaying: boolean;
}
```

**Pasos:**
1. **Paso 1:** Bienvenida al curso
   - Texto: "Estás a punto de inscribirte en un curso gratuito..."
   - Acción: Botón "Siguiente"

2. **Paso 2:** Qué necesitarás
   - Texto: "Solo necesitarás tu nombre y correo electrónico..."
   - Lista de requisitos
   - Acción: Botón "Siguiente"

3. **Paso 3:** Completa el formulario
   - **Aviso destacado:** "Este es un formulario de demostración. No envía datos reales."
   - Input: Nombre (placeholder: "Ejemplo: María García")
   - Input: Email (placeholder: "ejemplo@correo.com")
   - Validación básica (no vacío, formato email)
   - Acción: Botón "Siguiente"

4. **Paso 4:** Revisa tus datos
   - Muestra nombre y email ingresados
   - Recordatorio: "Estos datos son ficticios y no se guardarán."
   - Acción: Botón "Confirmar inscripción"

**Componentes utilizados:**
- `<Stepper>`: Contenedor de navegación
- `<ProgressBar>`: Indicador visual (1/4, 2/4, etc.)
- `<AudioPlayer>`: Botón "Escuchar instrucción"
- `<CourseForm>`: Formulario (solo en paso 3)

**Navegación:**
- Botón "Anterior": vuelve un paso (deshabilitado en paso 1)
- Botón "Siguiente": avanza un paso (validación en paso 3)
- Indicador visual del paso actual

**Accesibilidad:**
- `aria-live="polite"` para anunciar cambio de paso
- `role="progressbar"` con `aria-valuenow`, `aria-valuemin`, `aria-valuemax`
- Labels asociados a inputs (`<label htmlFor="...">`)
- Mensajes de error con `aria-describedby`

---

### 4. Pantalla de Finalización (`src/app/complete/page.tsx`)

**Contenido:**
- Icono de éxito ✓
- Título: "¡Has completado el recorrido!"
- **Mensaje claro:** "Has terminado la demostración. Ningún dato fue enviado o registrado."
- Botón "Volver al inicio"

**Accesibilidad:**
- `<h1>` para título
- `aria-live="assertive"` para anunciar éxito
- Focus automático en mensaje de éxito

---

### 5. Route Handler `/api/speech`

**Endpoint:** `POST /api/speech`

**Request Body:**
```typescript
{
  instructionId: string;  // Ej: "welcome", "step1", "step2", etc.
}
```

**Response:**
```typescript
{
  audioUrl: string;       // Data URL con audio en base64
  text: string;           // Texto original (fallback)
}
```

**Flujo:**
1. Validar `instructionId` contra lista permitida
2. Obtener texto de `instructions.ts`
3. Invocar Polly con AWS SDK v3:
   ```typescript
   const command = new SynthesizeSpeechCommand({
     Engine: 'standard',
     VoiceId: 'Mia',
     OutputFormat: 'mp3',
     Text: instructionText,
   });
   ```
4. Convertir stream a Buffer
5. Codificar en base64
6. Retornar como `data:audio/mpeg;base64,...`

**Manejo de Errores:**
- 400: `instructionId` inválido
- 500: Error de Polly (retorna texto sin audio)
- Timeout: 10 segundos

**Seguridad:**
- Credenciales AWS solo en servidor (variables de entorno)
- No exponer texto arbitrario a Polly (solo IDs predefinidos)
- Rate limiting (opcional, mediante middleware)

---

## Componentes Reutilizables

### `<Button>` (`src/components/ui/Button.tsx`)

**Props:**
```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}
```

**Características:**
- Área mínima de clic: 44x44px
- Estados: hover, focus, active, disabled
- Focus ring visible (outline 2px)
- Tailwind classes para variantes

---

### `<AudioPlayer>` (`src/components/AudioPlayer.tsx`)

**Props:**
```typescript
interface AudioPlayerProps {
  instructionId: string;
  text: string;  // Fallback si falla audio
}
```

**Funcionalidad:**
1. Botón "Escuchar instrucción" con icono de altavoz
2. Al hacer click:
   - Muestra spinner de carga
   - Llama a `/api/speech` con `instructionId`
   - Recibe `audioUrl`
   - Reproduce audio con `<audio>` nativo
3. Estados: idle, loading, playing, error

**Accesibilidad:**
- `aria-label="Escuchar instrucción"`
- `aria-busy="true"` durante carga
- `aria-live="polite"` para anunciar errores
- Siempre muestra texto como alternativa

---

### `<ProgressBar>` (`src/components/Stepper/ProgressBar.tsx`)

**Props:**
```typescript
interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}
```

**Diseño:**
```
[●━━━○━━━○━━━○]  Paso 1 de 4
```

**Accesibilidad:**
- `role="progressbar"`
- `aria-valuenow={currentStep + 1}`
- `aria-valuemin={1}`
- `aria-valuemax={totalSteps}`
- `aria-label="Progreso del recorrido"`

---

### `<CourseForm>` (`src/components/CourseForm.tsx`)

**Props:**
```typescript
interface CourseFormProps {
  onSubmit: (data: { name: string; email: string }) => void;
  initialData?: { name: string; email: string };
}
```

**Validación:**
- Nombre: no vacío, mínimo 2 caracteres
- Email: formato válido (regex simple)

**Accesibilidad:**
- `<label>` asociado a cada input
- `aria-required="true"`
- `aria-invalid="true"` si hay error
- `aria-describedby` apuntando a mensaje de error
- Mensajes de error con `role="alert"`

---

## Paleta de Colores (Accesible)

### Primarios
- **Azul Principal:** `#1E40AF` (blue-800) - Botones primarios
- **Azul Claro:** `#3B82F6` (blue-500) - Hover, links
- **Verde Éxito:** `#10B981` (green-500) - Confirmaciones
- **Rojo Error:** `#EF4444` (red-500) - Errores

### Neutros
- **Texto Principal:** `#1F2937` (gray-800) - Contraste 10.4:1 sobre blanco
- **Texto Secundario:** `#6B7280` (gray-500)
- **Fondo Claro:** `#F9FAFB` (gray-50)
- **Fondo Blanco:** `#FFFFFF`

### Contraste Verificado
- Azul principal sobre blanco: **8.59:1** ✅ (AAA)
- Texto principal sobre blanco: **10.4:1** ✅ (AAA)
- Verde éxito sobre blanco: **3.17:1** ✅ (AA large text)

---

## Tipografía

### Fuente Principal
- **Familia:** `Inter` (Google Fonts) - excelente legibilidad
- **Fallback:** `system-ui, -apple-system, sans-serif`

### Tamaños
- **Título principal (h1):** `text-4xl` (36px) / `text-5xl` (48px) en desktop
- **Subtítulo (h2):** `text-2xl` (24px) / `text-3xl` (30px)
- **Texto normal:** `text-base` (16px) / `text-lg` (18px)
- **Texto pequeño:** `text-sm` (14px)

### Espaciado
- **Line height:** `leading-relaxed` (1.625) para mejor legibilidad
- **Letter spacing:** `tracking-normal` (default)

---

## Interacciones y Animaciones

### Principios
- **Preferir movimiento reducido:** Respetar `prefers-reduced-motion`
- **Transiciones suaves:** 150-300ms
- **Solo animaciones funcionales:** No decorativas

### Ejemplos
```css
/* Botón hover */
.button {
  @apply transition-colors duration-150;
}

/* Fade in respetando preferencias */
@media (prefers-reduced-motion: no-preference) {
  .fade-in {
    animation: fadeIn 300ms ease-in;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fade-in {
    animation: none;
  }
}
```

---

## Gestión de Estado

### Sin librerías externas
El MVP no requiere Zustand/Redux. Usaremos:
- **React State** (`useState`) para estado local de componentes
- **Custom Hooks** para lógica compartida (`useSteps`, `useAudio`)
- **URL Search Params** para persistir paso actual (opcional)

### Ejemplo: `useSteps`
```typescript
const useSteps = (totalSteps: number) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 0 && step < totalSteps) {
      setCurrentStep(step);
    }
  };

  return { currentStep, nextStep, previousStep, goToStep };
};
```

---

## Integración AWS Polly

### SDK Client Setup (`src/lib/polly.ts`)

```typescript
import { PollyClient, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';

// El SDK usa el default credential provider chain:
// - Variables de entorno (AWS_REGION, AWS_SESSION_TOKEN si está en Amplify)
// - Shared credentials file (~/.aws/credentials) en desarrollo
// - IAM Role del compute en producción (Amplify Hosting SSR)
const pollyClient = new PollyClient({
  region: process.env.AWS_REGION || 'us-east-1',
  // No configurar credenciales explícitas - usar default provider chain
});

export async function synthesizeSpeech(text: string): Promise<Buffer> {
  const command = new SynthesizeSpeechCommand({
    Engine: 'standard',
    VoiceId: 'Mia',
    OutputFormat: 'mp3',
    Text: text,
    TextType: 'text',
  });

  const response = await pollyClient.send(command);
  
  if (!response.AudioStream) {
    throw new Error('No audio stream received from Polly');
  }

  const chunks: Uint8Array[] = [];
  for await (const chunk of response.AudioStream) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks);
}
```

### Variables de Entorno

**`.env.local`** (opcional, solo para especificar región):
```
AWS_REGION=us-east-1
```

**`.env.example`** (commitear como plantilla):
```
# Región de AWS (opcional, default: us-east-1)
AWS_REGION=us-east-1

# NOTA: No agregar AWS_ACCESS_KEY_ID ni AWS_SECRET_ACCESS_KEY
# En desarrollo: usar 'aws configure' o AWS SSO
# En producción: IAM Role asociado al compute de Amplify Hosting
```

---

## Instrucciones Predefinidas

### `src/lib/instructions.ts`

```typescript
export interface Instruction {
  id: string;
  text: string;
}

export const instructions: Record<string, Instruction> = {
  welcome: {
    id: 'welcome',
    text: 'Bienvenido a Pasito. Te ayudaremos paso a paso a inscribirte en un curso gratuito. Es muy sencillo.',
  },
  step1: {
    id: 'step1',
    text: 'Estás a punto de inscribirte en un curso gratuito de fotografía. Solo tomará unos minutos.',
  },
  step2: {
    id: 'step2',
    text: 'Solo necesitarás tu nombre completo y tu correo electrónico. No compartiremos esta información con nadie.',
  },
  step3: {
    id: 'step3',
    text: 'Por favor, escribe tu nombre completo en el primer campo. Luego, escribe tu correo electrónico en el segundo campo.',
  },
  step4: {
    id: 'step4',
    text: 'Revisa que tu nombre y correo electrónico sean correctos. Si están bien, presiona el botón Confirmar inscripción.',
  },
  complete: {
    id: 'complete',
    text: 'Has completado el recorrido guiado. Recuerda que esta fue una demostración y ningún dato fue enviado o registrado.',
  },
};

export function getInstructionById(id: string): Instruction | null {
  return instructions[id] || null;
}
```

---

## Responsive Design

### Breakpoints (Tailwind)
- **sm:** 640px - Teléfonos landscape
- **md:** 768px - Tablets
- **lg:** 1024px - Desktop pequeño
- **xl:** 1280px - Desktop grande

### Estrategia Mobile-First
```tsx
<div className="
  px-4 py-6          /* Mobile */
  md:px-8 md:py-10   /* Tablet+ */
  lg:px-16 lg:py-12  /* Desktop */
">
  {/* Contenido */}
</div>
```

---

## Testing y Validación

### Accesibilidad
- **Lighthouse:** Audit de accesibilidad (objetivo: 95+)
- **axe DevTools:** Escaneo automatizado de WCAG
- **Teclado:** Navegación manual con Tab/Enter/Espacio
- **Lector de pantalla:** Prueba con NVDA (Windows) o VoiceOver (Mac)

### Funcional
- Navegación entre pasos
- Validación de formulario
- Reproducción de audio
- Responsive en móvil/tablet/desktop

---

## Despliegue con AWS Amplify Hosting

### Pasos
1. Crear aplicación en AWS Amplify Console
2. Conectar repositorio Git (GitHub/GitLab/Bitbucket)
3. **No configurar Amplify Gen 2 backend** (no se necesita base de datos ni autenticación)
4. Configurar IAM Role para SSR Compute con permiso `polly:SynthesizeSpeech`
5. Build settings automático (Next.js detectado)
6. Deploy automático en cada push a `main`

### Build Output
AWS Amplify Hosting detecta automáticamente Next.js y configura SSR.

**amplify.yml** (auto-generado o personalizado):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

### IAM Role Configuration
En Amplify Console → App settings → Environment variables:
- Configurar solo `AWS_REGION` si es necesario (opcional)
- El IAM Role del compute se asigna automáticamente o mediante IaC

---

## Consideraciones de Seguridad

### Credenciales AWS
- ✅ **Sin credenciales long-lived en variables de entorno**
- ✅ IAM Role para SSR Compute en Amplify Hosting
- ✅ En desarrollo: AWS SDK default credential provider chain
- ✅ Permisos IAM mínimos (solo `polly:SynthesizeSpeech`)
- ✅ Credenciales nunca expuestas al cliente

### Validación de Inputs
- ✅ Sanitización de `instructionId` en `/api/speech`
- ✅ Whitelist de IDs permitidos
- ✅ Validación de formato de email

### HTTPS
- ✅ Amplify habilita HTTPS automáticamente
- ✅ No hay comunicación HTTP insegura

---

## Métricas de Éxito

### Funcionales
- ✅ Usuario completa los 4 pasos sin errores
- ✅ Audio se reproduce correctamente en 95%+ de intentos
- ✅ Formulario valida correctamente

### Accesibilidad
- ✅ Lighthouse Accessibility: 95+
- ✅ 0 errores críticos en axe DevTools
- ✅ Navegación completa con teclado funcional
- ✅ Compatible con NVDA/VoiceOver

### Performance
- ✅ First Contentful Paint < 1.5s
- ✅ Time to Interactive < 3s
- ✅ Cumulative Layout Shift < 0.1

---

## Próximos Pasos (Post-MVP)

### Futuras mejoras
- 🔮 Múltiples actividades guiadas
- 🔮 Soporte multiidioma
- 🔮 Integración con Amazon Bedrock para personalización
- 🔮 Autenticación con Amazon Cognito
- 🔮 Persistencia de progreso en DynamoDB
- 🔮 Analytics con Amazon Pinpoint
- 🔮 Modo de alto contraste toggleable

---

## Referencias

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
- [Amazon Polly Developer Guide](https://docs.aws.amazon.com/polly/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [AWS Amplify Gen 3](https://docs.amplify.aws/)
