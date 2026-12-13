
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
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Amazon_Polly-Neural-FF9900?logo=amazonaws&logoColor=white" alt="Amazon Polly Neural" />
  <img src="https://img.shields.io/badge/AWS_SDK-JavaScript_v3-FF9900?logo=amazonaws&logoColor=white" alt="AWS SDK" />
  <img src="https://img.shields.io/badge/Accessibility-First-40CFC3" alt="Accessibility First" />
  <img src="https://img.shields.io/badge/Responsive-Design-7ED957" alt="Responsive Design" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Sprint_1-Complete-success" alt="Sprint 1" />
  <img src="https://img.shields.io/badge/Sprint_2-Complete-success" alt="Sprint 2" />
  <img src="https://img.shields.io/badge/Sprint_3A-Integrated-blue" alt="Sprint 3A" />
  <img src="https://img.shields.io/badge/AWS_Amplify-Pending-lightgrey" alt="AWS Amplify pending" />
</p>

---

**Aprende paso a paso, sin complicaciones**

## 💜 ¿Qué es Pasito?

Pasito es una aplicación web accesible diseñada para reducir barreras digitales mediante recorridos guiados paso a paso. Utiliza Amazon Polly para narrar instrucciones en español, priorizando accesibilidad (WCAG 2.1 AA) y simplicidad.

Creado para el **Hackathon AWS desde Cero** de Código Facilito por **Orli Dum**.

---

## ✨ Funcionalidades

- 🦙 **Alpi:** compañero visual que acompaña y orienta durante el recorrido.
- 🧭 **Navegación guiada:** actividades organizadas en pasos sencillos.
- 🔊 **Instrucciones por voz:** integración con Amazon Polly Neural.
- 📖 **Contenido visual:** instrucciones escritas siempre disponibles.
- 📝 **Formularios accesibles:** campos claros y validaciones.
- ✅ **Revisión de información:** posibilidad de revisar antes de finalizar.
- 📊 **Indicador de progreso:** orientación sobre el avance de la actividad.
- ♿ **Accesibilidad:** navegación por teclado, etiquetas accesibles y controles comprensibles.
- 📱 **Diseño responsive:** adaptación a diferentes tamaños de pantalla.


## 🎯 Visión

Queremos que más personas puedan utilizar la tecnología con confianza, autonomía y tranquilidad.

Porque cada pequeño avance cuenta. Y cuando la tecnología acompaña, cada paso abre nuevas posibilidades.

---

## ✨ Características

- 🎯 **Recorrido guiado de 4 pasos** para practicar inscripción a un curso
- 🔊 **Narración de audio** con Amazon Polly (voz Mia, español latinoamericano)
- ♿ **Accesibilidad prioritaria** (WCAG 2.1 AA)
  - Navegación completa con teclado
  - Compatible con lectores de pantalla
  - Alto contraste y textos ajustables
  - Controles de audio accesibles
- 🎨 **Diseño editorial moderno** con identidad visual consistente
- 📱 **Responsive** para móviles, tablets y escritorio
- 🔒 **Seguro** - No recolecta información personal, todo es demostración

---

## 🛠️ Stack Tecnológico

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **Estilos:** Tailwind CSS v4
- **Backend:** Next.js Route Handlers (API Routes)
- **AWS:**
  - **Amazon Polly** - Text-to-Speech con voz neural Mia (es-MX)
  - **AWS Amplify Hosting** - Despliegue con SSR y CI/CD
- **SDK:** AWS SDK for JavaScript v3 (`@aws-sdk/client-polly`)

---

## 🚀 Inicio Rápido

### Prerequisitos

- Node.js 18+ y npm
- Cuenta AWS con acceso a Amazon Polly
- AWS CLI configurado (para desarrollo local)

### Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/pasito.git
   cd pasito
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar credenciales AWS:**

   **Opción A: AWS CLI (Recomendado)**
   ```bash
   aws configure
   ```

   **Opción B: Variables de entorno (opcional)**
   ```bash
   cp .env.example .env.local
   # Editar .env.local si necesitas cambiar la región
   # AWS_REGION=us-east-1
   ```

   ⚠️ **IMPORTANTE:** No agregar `AWS_ACCESS_KEY_ID` ni `AWS_SECRET_ACCESS_KEY` a `.env.local`. El proyecto usa el AWS SDK default credential provider chain.

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

5. **Abrir en navegador:**
   ```
   http://localhost:3000
   ```

6. **Si ves error de audio:**

   El error "⚠️ Configuración AWS requerida" significa que necesitas configurar credenciales AWS:

   ```bash
   aws configure
   ```

   Ver **[QUICK_START_AWS.md](./QUICK_START_AWS.md)** para solución paso a paso (5 minutos).

---

## 📁 Estructura del Proyecto

```
pasito/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Página de bienvenida
│   │   ├── activity/
│   │   │   └── page.tsx             # Recorrido guiado (4 pasos)
│   │   ├── complete/
│   │   │   └── page.tsx             # Pantalla de finalización
│   │   ├── api/
│   │   │   └── speech/
│   │   │       └── route.ts         # API Route para Polly
│   │   ├── layout.tsx               # Layout raíz
│   │   └── globals.css              # Estilos globales + tokens
│   │
│   ├── components/
│   │   ├── ui/                      # Componentes base (Button, Card, SkipLink)
│   │   ├── activity/
│   │   │   ├── InstructionCard.tsx  # Tarjeta de instrucciones
│   │   │   ├── InstructionAudio.tsx # Reproductor de audio accesible
│   │   │   ├── ProgressIndicator.tsx
│   │   │   ├── ActivityNavigation.tsx
│   │   │   ├── DemoRegistrationForm.tsx
│   │   │   └── ReviewSummary.tsx
│   │   ├── icons/                   # Iconos SVG personalizados
│   │   ├── Alpi.tsx                 # Mascota Alpi
│   │   └── Footer.tsx
│   │
│   ├── lib/
│   │   ├── polly.ts                 # Cliente Amazon Polly
│   │   └── instructions.ts          # Instrucciones predefinidas (whitelist)
│   │
│   ├── hooks/
│   │   └── useActivity.ts           # Lógica de recorrido guiado
│   │
│   └── types/
│       └── activity.ts              # Tipos TypeScript
│
├── public/
│   └── images/
│       └── alpi.png                 # Imagen de marca de Alpi
│
├── requirements.md                  # Requisitos del proyecto
├── design.md                        # Documento de diseño y arquitectura
├── tasks.md                         # Lista de tareas
├── AWS_CONFIGURATION.md             # Guía de configuración AWS
└── README.md                        # Este archivo
```

---

## 🔊 Integración con Amazon Polly

### Arquitectura

1. **Cliente** (navegador) solicita audio enviando solo un `instructionId`
2. **Route Handler** (`/api/speech`) valida el ID contra una whitelist
3. **Servidor** recupera el texto predefinido desde `src/lib/instructions.ts`
4. **Servidor** invoca Amazon Polly con AWS SDK v3
5. **Polly** genera audio MP3 con voz neural Mia (es-MX)
6. **Servidor** convierte el audio a base64 y lo retorna al cliente
7. **Cliente** reproduce el audio con controles accesibles

```mermaid
flowchart TD
    A[Usuario] --> B[Pasito - Next.js]
    B --> C[Interfaz accesible]
    C --> D[Instrucciones visuales]
    C --> E[InstructionAudio]
    E --> F[API Route Handler]
    F --> G[Whitelist de instrucciones]
    G --> H[Amazon Polly Neural]
    H --> I[Audio MP3]
    I --> E
    E --> A
```

### Seguridad

- ✅ Whitelist de IDs de instrucciones (no acepta texto arbitrario)
- ✅ Credenciales AWS solo en servidor (default credential provider chain)
- ✅ No expone credenciales al navegador
- ✅ Validación de requests
- ✅ Timeout de 10 segundos
- ✅ Fallback a texto si falla el audio

### IDs de Instrucciones Válidos

- `welcome` - Bienvenida en homepage
- `requirements` - Paso 1: Requisitos
- `form` - Paso 2: Formulario
- `review` - Paso 3: Revisión
- `complete` - Pantalla de finalización

---

## ♿ Accesibilidad

Pasito cumple con **WCAG 2.1 Nivel AA** y ha sido probado con:

- ✅ Navegación por teclado (Tab, Enter, Espacio, Flechas)
- ✅ Lector de pantalla NVDA (Windows) y VoiceOver (macOS)
- ✅ Zoom de texto hasta 200%
- ✅ Alto contraste (ratio 4.5:1 para texto normal)
- ✅ Focus rings visibles
- ✅ Landmarks semánticos (`<main>`, `<nav>`, `<section>`)
- ✅ ARIA labels y live regions
- ✅ Audio opcional (nunca requerido para avanzar)
- ✅ No auto-play de audio

---

## 🧪 Testing

### Desarrollo Local

```bash
# Linting
npm run lint

# Build de producción
npm run build

# Ejecutar build
npm start
```

### Accesibilidad

- **Lighthouse:** Ejecutar audit de accesibilidad en DevTools
- **axe DevTools:** Instalar extensión y escanear
- **Teclado:** Navegar con Tab sin usar mouse
- **Lector de pantalla:** Probar con NVDA o VoiceOver

### Endpoint de Audio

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

---

## 🚀 Despliegue en AWS Amplify

### Paso 1: Crear IAM Role para SSR Compute

Ver instrucciones detalladas en [AWS_CONFIGURATION.md](./AWS_CONFIGURATION.md).

Permisos necesarios:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["polly:SynthesizeSpeech"],
      "Resource": "*"
    }
  ]
}
```

### Paso 2: Configurar Amplify

1. Ir a **AWS Amplify Console**
2. **New App** → **Host Web App**
3. Conectar repositorio Git
4. Amplify detecta Next.js automáticamente
5. En **App Settings** → **General** → **Service Role**: seleccionar el IAM Role creado
6. **(Opcional)** En **Environment Variables** agregar:
   ```
   AWS_REGION=us-east-1
   ```
7. **Deploy**

### Paso 3: Verificar Deployment

- Revisar logs de build en Amplify Console
- Verificar que no hay errores de permisos IAM
- Acceder a la URL pública generada
- Probar controles de audio en la aplicación

---

## 📊 Costos Estimados

### Amazon Polly (Neural Voice)

- **Pricing:** $16.00 por millón de caracteres
- **Free Tier:** 5M caracteres/mes durante 12 meses

**Estimación para Pasito:**
- 5 instrucciones × ~100 palabras × 6 caracteres = 3,000 caracteres totales
- 1,000 usuarios escuchando todas las instrucciones = **$0.048 USD**
- 10,000 usuarios = **$0.48 USD**

### AWS Amplify Hosting

- **Build:** $0.01/minuto
- **Hosting:** $0.15/GB servido
- **SSR Compute:** $0.30/GB-hora

**Estimación para MVP:**
- ~$0.25/mes + costos de Polly

---

## 🎨 Identidad Visual

### Paleta de Colores

- **Morado:** `#340458` - Estructura y textos principales
- **Turquesa:** `#14CBC8` - Interacciones y acentos
- **Amarillo:** `#FFD737` - Alertas y énfasis
- **Lavanda:** `#F4F0FA` - Fondos suaves

### Mascota: Alpi 🦙

Alpi es una alpaca amigable que acompaña a los usuarios durante todo el recorrido con mensajes de ánimo.

---

## 📝 Licencia

Este proyecto fue creado para el Hackathon AWS desde Cero de Código Facilito.

**Desarrollador:** Orli Dum
**Hackathon:** AWS desde Cero - Código Facilito

---

## 🤝 Contribuciones

Este es un proyecto educativo para un hackathon. Si deseas sugerir mejoras:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 📚 Documentación Adicional

- [Requirements](./requirements.md) - Requisitos del proyecto
- [Design](./design.md) - Arquitectura y decisiones técnicas
- [Tasks](./tasks.md) - Lista de tareas y progreso
- [AWS Configuration](./AWS_CONFIGURATION.md) - Guía de configuración AWS

---

## 🙏 Agradecimientos

- **Código Facilito** por el Hackathon AWS desde Cero
- **AWS** por los servicios utilizados (Polly, Amplify)
- **Next.js Team** por el framework
- **Tailwind CSS** por el sistema de estilos

---

## 📞 Contacto

**Orli Dum**
Desarrolladora del proyecto

**Hashtags del Hackathon:**
`#AWSdesdeCero` `#CodigoFacilito` `#Hackathon`

---

<p align="center">
  <em>Code with heart — Create with soul.</em>
</p>

<p align="center">
  © 2026 Pasito · Hackathon AWS — Código Facilito
</p>
