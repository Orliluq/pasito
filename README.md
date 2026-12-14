<p align="center">
  <img src="./public/images/icon.png" alt="Alpi, mascota de Pasito" width="180" />
</p>

<h1 align="center">Pasito</h1>

<h3 align="center">Tecnología que acompaña, no que excluye.</h3>

<p align="center">
  Una experiencia digital accesible que transforma actividades complejas en pequeños pasos claros, visuales y fáciles de seguir.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.1-black?logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Amazon_Polly-Neural-FF9900?logo=amazonaws&logoColor=white" alt="Amazon Polly Neural" />
  <img src="https://img.shields.io/badge/Amazon_SES-Transactional_Email-FF9900?logo=amazonaws&logoColor=white" alt="Amazon SES" />
  <img src="https://img.shields.io/badge/AWS_SDK-JavaScript_v3-FF9900?logo=amazonaws&logoColor=white" alt="AWS SDK" />
  <img src="https://img.shields.io/badge/Accessibility-WCAG_2.1_AA-40CFC3" alt="Accessibility WCAG 2.1 AA" />
  <img src="https://img.shields.io/badge/Responsive-Mobile_%26_Desktop-7ED957" alt="Responsive Design" />
</p>

---

**Aprende paso a paso, sin complicaciones.**

## 💜 ¿Qué es Pasito?

Pasito es una aplicación web accesible diseñada para reducir barreras digitales mediante recorridos guiados paso a paso. Combina instrucciones visuales, diseño editorial de alto contraste y narración opcional en español con **Amazon Polly** (voz neural *Mia*, `es-MX`).

Creado para el **Hackathon AWS desde Cero** de Código Facilito por **Orli Dum**.

---

## ✨ Funcionalidades Principales

### 🎯 Motor de Guías Reutilizable (`GuideEngine`)

Pasito cuenta con un **motor genérico de guías basado en configuración** (`src/components/guides/GuideEngine.tsx`) que renderiza cualquier recorrido interactivo sin duplicar páginas ni lógica de navegación.

**Guías disponibles actualmente:**
- 📚 **Inscripción en un curso gratuito** (`/guide/course-registration` y `/activity`) — 3 pasos visibles + confirmación (~5 min)
- 🏥 **Solicitar una cita médica** (`/guide/appointment-request`) — 4 pasos visibles + confirmación (~6 min)
- 📄 **Descargar un documento oficial** (`/guide/document-download`) — 4 pasos visibles + confirmación (~5 min)

### 🧩 Experiencia de Usuario y Diseño

- 🦙 **Alpi, tu compañera guía:** acompaña en la landing principal, en cada paso del recorrido, en la finalización, en contacto y en la página 404 con mensajes claros y cercanos.
- 🧭 **Navegación principal responsive (`Header`):** enlaces accesibles a `Inicio`, `Guías`, `Recorrido` y `Contacto` con estado activo (`aria-current="page"`) y menú móvil desplegable.
- 🏡 **Landing page inclusiva y modular (`/`):** presenta qué es Pasito, a quién acompaña, qué actividades prácticas ofrece (*Aprender*, *Gestionar*, *Organizar*), cómo funciona en 4 pasos, sus características de accesibilidad, el carrusel «Aliados y tecnología detrás de Pasito», el mensaje emocional de Alpi y el CTA final.
- 📐 **Layout horizontal responsive:** tarjetas de pasos (`InstructionCard`), finalización (`/complete`), contacto (`/contacto`), modal de éxito y página 404 optimizadas en **dos columnas en tablet/escritorio (`md:+`)** y **apilado vertical en móviles**.
- 🤝 **Carrusel de aliados y tecnología (`PartnerSlider`):** carrusel automático continuo que se pausa al pasar el cursor, enfocar o tocar, con logotipos locales oficiales (`AWS`, `Código Facilito`, `ROXS.dev`, `Amazon Polly`, `AWS Amplify` y `Kiro`), controles `Pausar/Reanudar`, `Anterior/Siguiente`, navegación por teclado, respeto por `prefers-reduced-motion` y aviso claro de redirección en nueva pestaña.
- ✉️ **Página de contacto funcional (`/contacto` + `/api/contact`):** formulario accesible con layout horizontal de dos columnas arriba (Alpi junto a *«¿En qué podemos ayudarte?»*) y campos completos debajo, validación en cliente y servidor, protección anti-spam (honeypot y límite de 16 KB) y envío real mediante **Amazon SES**.
- 🃏 **Catálogo de guías (`/guides`):** grilla de tarjetas (`GuideCard`) con tiempo estimado, cantidad de pasos, categoría e ilustración.
- 🔊 **Audio narrado opcional:** integración segura con Amazon Polly (`Mia`, `neural`, `es-MX`) con estados de carga, pausa, detención, reintento y fallback completo a texto.
- 📝 **Formularios y revisión dinámicos:** validación accesible en tiempo real (`DynamicForm`) y resumen editable antes de confirmar (`DynamicReview`).
- 📊 **Indicador de progreso:** muestra paso actual y porcentaje completado de forma responsive.
- 🔍 **Página 404 personalizada (`/not-found`):** captura rutas inexistentes o guías inválidas (`notFound()`) con opciones claras para volver al inicio o ver el catálogo.
- 🔒 **100% práctica segura:** no guarda ni envía datos personales reales.

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework:** Next.js `16.5.1` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI Library:** React `19.3.1`
- **Lenguaje:** TypeScript `5` (strict mode)
- **Estilos:** Tailwind CSS `4` (`@tailwindcss/turbopack`) con tokens CSS en `src/app/globals.css`

### Backend & AWS
- **API Routes:** `POST /api/speech` (`src/app/api/speech/route.ts`) y `POST /api/contact` (`src/app/api/contact/route.ts`)
- **Text-to-Speech:** Amazon Polly Neural (`@aws-sdk/client-polly`)
- **Correo transaccional:** Amazon SES (`@aws-sdk/client-ses`)
- **Seguridad:** whitelist estricta de IDs de instrucción en `src/lib/instructions.ts`, sanitización/validación en servidor y honeypot en `/api/contact`, y cadena de credenciales por defecto de AWS SDK (`AWS_REGION`, por defecto `us-west-2`).

---

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js `18+` y `npm`
- (Opcional, solo para audio con Polly) Cuenta AWS y AWS CLI configurado

### Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Orliluq/pasito.git
   cd pasito
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar credenciales y variables AWS (opcional para audio y necesario para correo real en `/contacto`):**
   ```bash
   aws configure
   ```
   Copia la plantilla si necesitas configurar variables locales:
   ```bash
   cp .env.example .env.local
   ```
   Variables para `/api/contact` con Amazon SES (ver detalles y modo sandbox en [AWS_CONFIGURATION.md](./docs/AWS_CONFIGURATION.md)):
   ```env
   AWS_REGION=us-west-2
   CONTACT_FROM_EMAIL=no-reply@tu-dominio-verificado.com
   CONTACT_TO_EMAIL=soporte@tu-dominio-verificado.com
   ```
   > ⚠️ **Importante:** No agregues `AWS_ACCESS_KEY_ID` ni `AWS_SECRET_ACCESS_KEY` al repositorio. El proyecto usa la cadena de credenciales por defecto del AWS SDK. Si no hay credenciales o variables SES configuradas, las guías y textos siguen funcionando normalmente y `/api/contact` informará honestamente que el servicio de correo no está disponible.

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

5. **Comandos de verificación:**
   ```bash
   npm run lint          # ESLint
   npx tsc --noEmit      # Verificación de tipos TypeScript
   npm run build         # Build de producción
   npm start             # Servidor de producción
   ```

---

## 🗺️ Rutas de la Aplicación

| Ruta | Descripción |
| :--- | :--- |
| `/` | Landing page inclusiva con Hero, secciones informativas, slider de aliados y tecnología, mensaje de Alpi y CTA |
| `/guides` | Catálogo de todas las guías disponibles |
| `/guide/[guideId]` | Renderiza dinámicamente cualquier guía registrada (redirige a 404 si no existe) |
| `/activity` | Recorrido guiado principal (`course-registration`) usando `GuideEngine` |
| `/complete` | Pantalla de finalización con resumen de aprendizajes y audio |
| `/contacto` | Página de contacto accesible con validación y envío real vía Amazon SES |
| `/api/speech` | Endpoint `POST` que sintetiza audio MP3 en base64 a partir de un `instructionId` válido |
| `/api/contact` | Endpoint `POST` que valida, sanitiza y envía correos desde `/contacto` con Amazon SES |
| `/*` (404) | Página `not-found.tsx` amigable para rutas o guías inválidas |

---

## 🧩 Cómo Agregar una Nueva Guía

1. **Crea la configuración** en `src/data/guides/mi-guia.tsx`:

```tsx
import { Guide } from '@/types/guide';

export const miGuia: Guide = {
  id: 'mi-guia',
  title: 'Mi guía personalizada',
  description: 'Descripción breve de la actividad.',
  category: 'tramites',
  estimatedMinutes: 5,
  image: '/images/guides/documentos.png',
  imageAlt: 'Alpi te ayuda con esta guía',
  steps: [
    {
      id: 'intro',
      type: 'info',
      title: '¡Comencemos!',
      instruction: 'Instrucción clara y concisa para este paso.',
      audioInstructionId: 'mi_guia_intro',
      alpiMessage: '¡Hola! Te acompañaré paso a paso.',
      alpiMood: 'happy', // 'happy' | 'excited' | 'curious' | 'proud'
    },
    {
      id: 'form',
      type: 'form',
      title: 'Completa tus datos',
      instruction: 'Llena los campos requeridos.',
      audioInstructionId: 'mi_guia_form',
      alpiMessage: 'Tómate tu tiempo.',
      alpiMood: 'curious',
      formFields: [
        {
          id: 'name',
          type: 'text',
          label: 'Nombre completo',
          placeholder: 'Ejemplo: María García',
          required: true,
          validation: '^.{2,}$',
          errorMessage: 'Por favor, escribe tu nombre (mínimo 2 caracteres)',
        },
      ],
    },
    {
      id: 'review',
      type: 'review',
      title: 'Revisa tu información',
      instruction: 'Verifica que todo esté correcto antes de confirmar.',
      audioInstructionId: 'mi_guia_review',
      alpiMessage: '¡Ya casi terminamos!',
      alpiMood: 'excited',
      reviewConfig: {
        showEditButton: true,
        confirmationMessage: 'Recuerda que esta es una práctica y no se enviará información real.',
      },
    },
    {
      id: 'complete',
      type: 'confirmation',
      title: '¡Completado!',
      instruction: 'Has terminado esta práctica.',
      audioInstructionId: 'mi_guia_complete',
      alpiMessage: '¡Felicidades!',
      alpiMood: 'proud',
    },
  ],
};
```

2. **Regístrala** en `src/data/guides/index.ts` dentro de `registeredGuides`.
3. **Agrega los textos de audio** correspondientes en `src/lib/instructions.ts` dentro de `instructions`.

---

## 📁 Estructura del Proyecto

```text
pasito/
├── docs/                                   # Documentación de arquitectura, diseño y AWS
│   ├── AWS_CONFIGURATION.md
│   ├── CREATIVE_IDENTITY.md
│   ├── DESIGN_TOKENS.md
│   ├── design.md
│   ├── requirements.md
│   └── tasks.md
├── public/
│   └── images/
│       ├── alpi.png                        # Ilustración principal de Alpi
│       ├── icon.png                        # Ícono/avatar de Alpi
│       ├── home/                           # Ilustraciones 3D de la Home
│       │   ├── img-1.jpeg
│       │   ├── img-2.jpeg
│       │   ├── img-3.jpeg
│       │   └── img-4.jpeg
│       ├── icons/                          # Logotipos de aliados y tecnologías del slider
│       │   ├── amplify.svg
│       │   ├── aws.svg
│       │   ├── facilito.png
│       │   ├── kiro.svg
│       │   ├── polly.png
│       │   └── roxs.png
│       └── guides/                         # Ilustraciones para tarjetas de guías
│           ├── cita.png
│           ├── documentos.png
│           └── estudiar.png
├── src/
│   ├── app/
│   │   ├── activity/page.tsx               # Recorrido guiado (usa GuideEngine)
│   │   ├── api/
│   │   │   ├── contact/route.ts            # API Route para Amazon SES (/contacto)
│   │   │   └── speech/route.ts             # API Route para Amazon Polly
│   │   ├── complete/page.tsx               # Pantalla de finalización
│   │   ├── contacto/page.tsx               # Página de contacto accesible
│   │   ├── guide/[guideId]/page.tsx        # Página dinámica de guías (+ notFound)
│   │   ├── guides/page.tsx                 # Catálogo de guías
│   │   ├── globals.css                     # Tokens de color, tipografía y utilidades
│   │   ├── layout.tsx                      # Layout raíz e Inter font
│   │   ├── not-found.tsx                   # Página 404 personalizada
│   │   └── page.tsx                        # Landing page principal (/)
│   ├── components/
│   │   ├── activity/                       # Tarjeta de paso, audio, progreso y navegación
│   │   │   ├── ActivityNavigation.tsx
│   │   │   ├── InstructionAudio.tsx
│   │   │   ├── InstructionCard.tsx
│   │   │   └── ProgressIndicator.tsx
│   │   ├── contact/                        # Formulario accesible de contacto
│   │   │   └── ContactForm.tsx
│   │   ├── guides/                         # Motor reutilizable de guías
│   │   │   ├── DynamicForm.tsx
│   │   │   ├── DynamicReview.tsx
│   │   │   ├── GuideCard.tsx
│   │   │   ├── GuideEngine.tsx
│   │   │   └── index.ts
│   │   ├── home/                           # Secciones modulares de la landing y PartnerSlider
│   │   │   ├── AccessibilitySection.tsx
│   │   │   ├── AlpiMessage.tsx
│   │   │   ├── HomeCTA.tsx
│   │   │   ├── HomeHero.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── PartnerSlider.tsx
│   │   │   ├── WhatCanYouDo.tsx
│   │   │   ├── WhatIsPasito.tsx
│   │   │   ├── WhoIsPasitoFor.tsx
│   │   │   └── index.ts
│   │   ├── icons/                          # Iconos SVG accesibles
│   │   ├── ui/                             # Button, Card, Breadcrumbs, SkipLink, SuccessModal
│   │   ├── Alpi.tsx
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   ├── data/
│   │   └── guides/                         # Configuración de cada guía + registro
│   │       ├── appointment-request.tsx
│   │       ├── course-registration.tsx
│   │       ├── document-download.tsx
│   │       └── index.ts
│   ├── hooks/
│   │   └── useGuide.ts                     # Estado y validación del motor de guías
│   ├── lib/
│   │   ├── contact-validation.ts           # Validación y sanitización compartida de contacto
│   │   ├── instructions.ts                 # Whitelist de textos para Polly
│   │   ├── polly.ts                        # Cliente Amazon Polly (solo servidor)
│   │   └── ses.ts                          # Cliente Amazon SES (solo servidor)
│   └── types/
│       └── guide.ts                        # Tipos TypeScript del sistema de guías
├── .env.example                            # Plantilla de variables de entorno
├── next.config.ts
├── package.json
└── README.md
```

---

## 🔊 IDs de Instrucciones Válidos (`src/lib/instructions.ts`)

- **Generales y Curso:** `welcome`, `requirements`, `form`, `review`, `complete`
- **Cita médica:** `appointment_intro`, `appointment_form`, `appointment_date`, `appointment_review`, `appointment_complete`
- **Descarga de documento:** `document_intro`, `document_id`, `document_select`, `document_review`, `document_complete`

---

## 🧪 Probar los Endpoints

### Audio (`/api/speech`)

```bash
curl -X POST http://localhost:3000/api/speech \
  -H "Content-Type: application/json" \
  -d '{"instructionId":"welcome"}'
```

Respuesta esperada:
```json
{
  "audio": "data:audio/mpeg;base64,...",
  "instructionId": "welcome"
}
```

### Contacto (`/api/contact`)

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Prueba","email":"ana@example.com","inquiryType":"ayuda","subject":"Consulta","message":"Mensaje de prueba para verificar el endpoint."}'
```

- Con Amazon SES configurado (`CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `AWS_REGION` y permisos `ses:SendEmail`): devuelve `200` con confirmación real.
- Sin configuración de SES en el entorno: devuelve `503` indicando honestamente que el servicio de correo no está disponible.

---

## 🎨 Identidad Visual

- **Morado (`#340458`) y Morado claro (`#4A0070`):** estructura y textos principales
- **Turquesa (`#14CBC8`) y Turquesa oscuro (`#10A8A6`):** acentos, bordes y progreso
- **Azul (`#004D8A`):** acciones primarias y enlaces
- **Amarillo (`#FFD737`):** acciones secundarias y énfasis
- **Lavanda (`#F4F0FA`), Lavanda oscuro (`#E6DEFF`) y Gris claro (`#F8F7FB`):** superficies y fondos alternados

---

## 📚 Documentación

- [Configuración AWS](./docs/AWS_CONFIGURATION.md)
- [Identidad Creativa](./docs/CREATIVE_IDENTITY.md)
- [Tokens de Diseño](./docs/DESIGN_TOKENS.md)
- [Arquitectura y Diseño](./docs/design.md)
- [Requisitos](./docs/requirements.md)
- [Tareas](./docs/tasks.md)

---

## 📝 Licencia y Créditos

Proyecto bajo licencia del repositorio ([LICENSE](./LICENSE)), desarrollado por **Orli Dum** para el **Hackathon AWS — Código Facilito**.

<p align="center">
  <em>Code with heart — Create with soul.</em>
</p>
