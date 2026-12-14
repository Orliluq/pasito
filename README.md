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
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Amazon_Polly-Standard-FF9900?logo=amazonaws&logoColor=white" alt="Amazon Polly Standard" />
  <img src="https://img.shields.io/badge/Amazon_SES-Email-FF9900?logo=amazonaws&logoColor=white" alt="Amazon SES" />
  <img src="https://img.shields.io/badge/AWS_SDK-JavaScript_v3-FF9900?logo=amazonaws&logoColor=white" alt="AWS SDK for JavaScript v3" />
  <img src="https://img.shields.io/badge/Accessibility-WCAG_2.1_AA-40CFC3" alt="Accessibility design target" />
  <img src="https://img.shields.io/badge/Responsive-Mobile_%26_Desktop-7ED957" alt="Responsive Design" />
</p>

---

**Aprende paso a paso, sin complicaciones.**

## 📖 Tabla de contenidos

- [¿Qué es Pasito?](#-qué-es-pasito)
- [¿Para quién es?](#-para-quién-es)
- [Funcionalidades](#-funcionalidades-principales)
- [Guías disponibles](#-guías-disponibles)
- [Stack tecnológico](#️-stack-tecnológico)
- [Arquitectura y seguridad](#-arquitectura-y-seguridad)
- [Inicio rápido](#-inicio-rápido)
- [Variables de entorno](#️-variables-de-entorno)
- [Rutas de la aplicación](#️-rutas-de-la-aplicación)
- [Agregar una guía](#-cómo-agregar-una-nueva-guía)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Pruebas y verificación](#-pruebas-y-verificación)
- [Accesibilidad](#-accesibilidad)
- [Rendimiento](#-rendimiento)
- [Despliegue](#-despliegue)
- [Aliados y tecnología](#-aliados-y-tecnología)
- [Contribuir](#-contribuir)
- [Roadmap](#-roadmap)
- [Licencia y créditos](#-licencia-y-créditos)
- [Soporte y reporte de problemas](#-soporte-y-reporte-de-problemas)

---

## 💜 ¿Qué es Pasito?

Pasito es una aplicación web accesible que transforma tareas digitales complejas en recorridos guiados, visuales y fáciles de seguir. Su propósito es reducir barreras digitales mediante instrucciones claras, pasos pequeños y audio opcional.

La experiencia está acompañada por **Alpi**, una mascota que guía a las personas durante el aprendizaje sin quitarles el control ni su autonomía.

Pasito fue creado para el **Hackathon AWS**, de Código Facilito, por **Orli Dum**.

## 👥 ¿Para quién es?

Pasito busca acompañar a cualquier persona que pueda beneficiarse de instrucciones digitales más claras, especialmente:

- Personas mayores que están aprendiendo a utilizar servicios digitales.
- Personas con discapacidad que requieren experiencias más accesibles.
- Personas con dificultades de aprendizaje o que prefieren instrucciones divididas en pasos.
- Personas con poca experiencia digital.
- Cualquier persona que quiera practicar una tarea digital a su propio ritmo.

**Objetivo:** contribuir a que más personas puedan utilizar la tecnología con confianza, comprensión y autonomía.

---

## ✨ Funcionalidades principales

### 🎯 Motor de guías reutilizable (`GuideEngine`)

El motor de guías está basado en configuración y permite representar distintos recorridos sin duplicar páginas ni lógica de navegación. Cada guía define sus pasos, instrucciones, campos, mensajes de Alpi y opciones de revisión.

### 🧩 Experiencia de usuario y diseño

- **Alpi, tu compañera guía:** acompaña en la página principal, las guías, la pantalla de finalización, el contacto y la página 404.
- **Landing page inclusiva (`/`):** explica qué es Pasito, a quién acompaña, qué actividades se pueden practicar, cómo funciona y qué recursos de accesibilidad ofrece.
- **Diseño responsive:** organiza el contenido en columnas en pantallas medianas y grandes, y en una sola columna en móviles.
- **Slider de aliados y tecnología:** presenta plataformas, herramientas y recursos relacionados con Pasito mediante un carrusel con controles, navegación por teclado y respeto por `prefers-reduced-motion`.
- **Catálogo de guías (`/guides`):** muestra las actividades disponibles con su descripción, duración estimada, pasos e ilustraciones.
- **Página de contacto (`/contacto`):** permite solicitar ayuda, reportar problemas, comunicar barreras de accesibilidad y compartir sugerencias.
- **Indicador de progreso:** muestra el paso actual y el avance del recorrido.
- **Página 404 personalizada:** ofrece alternativas para volver al inicio o explorar las guías.

### 🔊 Audio opcional con Amazon Polly

- Narración en español con la voz **Mia (`es-MX`)**.
- Motor configurado actualmente como **Standard**.
- Controles para reproducir, pausar, detener y reintentar.
- No se reproduce automáticamente.
- Las instrucciones en texto permanecen disponibles si el audio no puede cargarse.

### ✉️ Contacto mediante Amazon SES

El formulario de contacto se conecta con Amazon SES para enviar los mensajes al correo configurado por el equipo.

Incluye:
- Validación de datos en cliente y servidor.
- Sanitización de los campos.
- Campo honeypot como protección anti-spam.
- Límite de tamaño de solicitud de 16 KB.
- Mensajes accesibles para los estados de envío, éxito y error.
- Respuestas honestas cuando SES no está configurado o no puede completar el envío.

Los mensajes de contacto se envían por correo. Las guías de práctica, en cambio, no envían los datos ficticios de sus formularios a servicios externos.

### 🧪 Formularios y revisión dinámica

- Campos generados a partir de la configuración de cada guía.
- Validación en tiempo real.
- Resumen editable antes de completar el recorrido.
- Mensajes y estados comprensibles.

> **Nota:** las guías son simulaciones educativas. No realizan trámites reales ni envían los datos introducidos durante las prácticas.

---

## 📚 Guías disponibles

| Guía | Ruta | Recorrido |
|---|---|---|
| Inscripción en un curso gratuito | `/guide/course-registration` | 3 pasos visibles y confirmación |
| Solicitud de una cita médica | `/guide/appointment-request` | 4 pasos visibles y confirmación |
| Descarga de un documento oficial | `/guide/document-download` | 4 pasos visibles y confirmación |

Las duraciones indicadas en la aplicación son estimaciones orientativas. Las guías pueden ampliarse mediante la configuración del motor reutilizable.

---

## 🛠️ Stack tecnológico

### Frontend

- **Next.js 16.5.1:** App Router, Server Components y Route Handlers.
- **React 19.3.1:** interfaz de usuario.
- **TypeScript 5:** tipado estático.
- **Tailwind CSS 4:** estilos y diseño responsive.
- **Inter:** tipografía de la interfaz.

### Backend y servicios AWS

- **Next.js Route Handlers:** endpoints del servidor.
- **Amazon Polly:** síntesis de voz para las instrucciones.
- **Amazon SES:** envío de mensajes del formulario de contacto.
- **AWS SDK for JavaScript v3:** integración con los servicios AWS.

### Infraestructura y desarrollo

- **AWS Amplify Hosting:** opción de hosting y despliegue para Next.js.
- **Kiro:** entorno de desarrollo asistido por IA.
- **ESLint:** análisis estático y convenciones de código.
- **Git y GitHub:** control de versiones y colaboración.

---

## 🔐 Arquitectura y seguridad

Pasito mantiene la integración con los servicios AWS en el servidor. Los componentes del navegador no reciben credenciales de AWS.

- **Polly:** el cliente solicita un identificador de instrucción permitido; el servidor recupera el texto desde una lista controlada en `src/lib/instructions.ts`.
- **SES:** el servidor valida y sanitiza el mensaje antes de solicitar el envío.
- **Credenciales AWS:** el SDK utiliza su cadena de proveedores de credenciales. En desarrollo local se puede utilizar un perfil de AWS CLI; en producción se debe utilizar un rol IAM asociado al entorno de ejecución.
- **Secretos:** no guardar claves, tokens ni credenciales en el repositorio, en el código del cliente ni en archivos `.env.example`.
- **Datos de práctica:** los datos introducidos en los formularios de las guías son ficticios y no se envían como trámites reales.
- **Contacto:** los datos proporcionados en el formulario se utilizan para preparar y enviar el mensaje por SES; la aplicación no implementa una base de datos para almacenar esos mensajes.

Consulta [docs/AWS_CONFIGURATION.md](./docs/AWS_CONFIGURATION.md) para los detalles de configuración y permisos.

---

## 🚀 Inicio rápido

### Prerrequisitos

- Node.js **20.9 o superior**.
- npm.
- Git.
- AWS CLI y una cuenta AWS con permisos adecuados si se desea probar Amazon Polly o el envío real con SES.

> Next.js 16 requiere Node.js 20.9 o superior. Consulta los [requisitos oficiales de Next.js](https://nextjs.org/docs/app/getting-started/installation#system-requirements).

### Instalación y ejecución local

1. **Clona el repositorio:**

   ```bash
   git clone https://github.com/Orliluq/pasito.git
   cd pasito
   ```

2. **Instala las dependencias:**

   ```bash
   npm install
   ```

3. **Crea el archivo local de variables de entorno:**

   En macOS, Linux o Git Bash:

   ```bash
   cp .env.example .env.local
   ```

   En PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

4. **Configura el acceso a AWS si vas a probar Polly o SES:**

   Utiliza el método de autenticación habilitado para tu cuenta, por ejemplo un perfil AWS CLI. No copies credenciales temporales ni claves secretas en el repositorio.

   ```bash
   aws login --profile pasito-dev
   ```

   Si tu entorno utiliza otro método de autenticación, configura el perfil correspondiente y ajusta `AWS_PROFILE` en `.env.local`.

5. **Inicia el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

6. Abre [http://localhost:3000](http://localhost:3000).

La interfaz y las guías de práctica pueden explorarse sin configurar el envío real de correos. Para enviar mensajes desde `/contacto`, Amazon SES debe estar configurado correctamente.

---

## ⚙️ Variables de entorno

La plantilla de referencia es [.env.example](./.env.example). Los valores reales deben mantenerse en `.env.local` o en el gestor de variables de entorno de la plataforma de despliegue.

| Variable | Descripción | Uso |
|---|---|---|
| `AWS_REGION` | Región AWS utilizada por SES y como región general de la aplicación | Servidor |
| `POLLY_REGION` | Región específica de Amazon Polly; si no se define, el cliente usa `us-east-2` | Servidor |
| `CONTACT_FROM_EMAIL` | Dirección remitente verificada en Amazon SES | Servidor |
| `CONTACT_TO_EMAIL` | Dirección que recibirá los mensajes del formulario | Servidor |
| `AWS_PROFILE` | Perfil de AWS CLI para desarrollo local | Desarrollo |

Ejemplo orientativo:

```env
AWS_REGION=us-east-2
POLLY_REGION=us-east-2
CONTACT_FROM_EMAIL=no-reply@tu-dominio-verificado.com
CONTACT_TO_EMAIL=soporte@tu-dominio-verificado.com
AWS_PROFILE=pasito-dev
```

**Nunca agregues al repositorio:**

```env
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_SESSION_TOKEN=...
```

En AWS Amplify, configura los permisos necesarios en el rol IAM del entorno de ejecución. No es necesario insertar claves de acceso permanentes en el código ni en el repositorio.

### Requisitos de Amazon SES

- La identidad remitente debe estar verificada en SES.
- En modo sandbox, el destinatario también debe cumplir los requisitos de verificación de SES.
- Para enviar a destinatarios no verificados, solicita la salida del sandbox desde la consola de AWS.
- El rol de ejecución debe contar con el permiso mínimo necesario para enviar mensajes, como `ses:SendEmail`.

---

## 🗺️ Rutas de la aplicación

| Ruta | Descripción |
|---|---|
| `/` | Landing page de Pasito |
| `/guides` | Catálogo de guías |
| `/guide/[guideId]` | Motor dinámico para cada guía registrada |
| `/activity` | Recorrido guiado principal |
| `/complete` | Pantalla de finalización |
| `/contacto` | Formulario de soporte y sugerencias |
| `/api/speech` | Endpoint `POST` para generar audio con Amazon Polly |
| `/api/contact` | Endpoint `POST` para validar y enviar mensajes con Amazon SES |
| Rutas inexistentes | Página 404 personalizada |

---

## 🧩 Cómo agregar una nueva guía

El sistema está diseñado para incorporar nuevos recorridos mediante configuración.

1. Crea un archivo en `src/data/guides/`, por ejemplo `mi-guia.tsx`.
2. Define el identificador, título, descripción, categoría, duración, imagen y pasos.
3. Registra la guía en `src/data/guides/index.ts`.
4. Agrega los textos de audio y sus identificadores en `src/lib/instructions.ts`.
5. Verifica la ruta dinámica y ejecuta las pruebas del proyecto.

Ejemplo simplificado:

```tsx
import type { Guide } from '@/types/guide';

export const miGuia: Guide = {
  id: 'mi-guia',
  title: 'Mi guía personalizada',
  description: 'Una descripción breve de la actividad.',
  category: 'tramites',
  estimatedMinutes: 5,
  image: '/images/guides/documentos.png',
  imageAlt: 'Ilustración de la guía',
  steps: [
    {
      id: 'intro',
      type: 'info',
      title: '¡Comencemos!',
      instruction: 'Te acompañaremos paso a paso.',
      audioInstructionId: 'mi_guia_intro',
      alpiMessage: '¡Hola! Te acompañaré durante este recorrido.',
      alpiMood: 'happy',
    },
  ],
};
```

Consulta las guías existentes para conocer todos los tipos de paso, campos de formulario, opciones de revisión y confirmación que admite el modelo.

---

## 📁 Estructura del proyecto

```text
pasito/
├── docs/
│   ├── AWS_CONFIGURATION.md
│   ├── CREATIVE_IDENTITY.md
│   ├── DESIGN_TOKENS.md
│   ├── design.md
│   ├── requirements.md
│   └── tasks.md
├── public/
│   └── images/
│       ├── alpi.png
│       ├── icon.png
│       ├── home/
│       ├── guides/
│       └── icons/
├── src/
│   ├── app/
│   │   ├── activity/
│   │   ├── api/
│   │   │   ├── contact/
│   │   │   └── speech/
│   │   ├── complete/
│   │   ├── contacto/
│   │   ├── guide/[guideId]/
│   │   ├── guides/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── activity/
│   │   ├── contact/
│   │   ├── guides/
│   │   ├── home/
│   │   ├── icons/
│   │   ├── ui/
│   │   ├── Alpi.tsx
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   ├── data/
│   │   └── guides/
│   ├── hooks/
│   ├── lib/
│   │   ├── contact-validation.ts
│   │   ├── instructions.ts
│   │   ├── polly.ts
│   │   └── ses.ts
│   └── types/
├── .env.example
├── amplify.yml
├── next.config.ts
├── package.json
├── package-lock.json
└── README.md
```

---

## 🧪 Pruebas y verificación

Comandos disponibles:

```bash
# Linter
npm run lint

# Verificación de tipos TypeScript
npx tsc --noEmit

# Build de producción
npm run build

# Servidor de producción local
npm run start

# Pruebas de rutas (requiere el servidor local activo)
npm run test:routes

# Verificación de conexión con AWS (requiere credenciales y permisos)
npm run test:aws
```

La prueba de conexión AWS verifica identidad y acceso a Polly y SES. No envía un correo de prueba.

---

## ♿ Accesibilidad

Pasito se desarrolla tomando como referencia las pautas **WCAG 2.1 nivel AA** y priorizando que los recorridos puedan utilizarse con distintos dispositivos y tecnologías de asistencia.

La interfaz incorpora:

- Navegación por teclado y orden de foco lógico.
- Indicadores de foco visibles.
- Estructura semántica y etiquetas accesibles.
- Mensajes de estado que pueden anunciarse mediante tecnologías de asistencia.
- Contraste y estados visuales diferenciados.
- Controles con áreas de interacción cómodas.
- Texto alternativo para imágenes informativas.
- Audio opcional, nunca obligatorio.
- Respeto por `prefers-reduced-motion`.

La accesibilidad debe verificarse de forma continua con teclado, lectores de pantalla y herramientas de evaluación. La presencia de estas características no sustituye una auditoría formal de conformidad WCAG.

---

## ⚡ Rendimiento

La aplicación aprovecha funcionalidades de Next.js y prácticas de optimización como:

- Componente `next/image` para imágenes.
- Formatos AVIF y WebP cuando corresponde.
- Carga diferida de imágenes no prioritarias.
- División de código y carga por rutas.
- Fuentes optimizadas con `next/font`.
- Cabeceras de caché para recursos estáticos.
- Uso de componentes de servidor cuando resulta apropiado.

Los resultados de rendimiento deben medirse en el entorno desplegado; no se publican puntuaciones Lighthouse como resultados verificados sin una medición reproducible.

---

## 🌐 Despliegue

### AWS Amplify Hosting

AWS Amplify es la opción de despliegue prevista para Pasito.

1. Conecta el repositorio `Orliluq/pasito` desde AWS Amplify.
2. Selecciona la rama de despliegue.
3. Verifica la configuración de build en `amplify.yml`.
4. Configura las variables de entorno necesarias.
5. Asocia un rol IAM al entorno de ejecución con permisos mínimos para Polly y SES.
6. Ejecuta el despliegue y valida las rutas y servicios.

El proyecto utiliza el proveedor predeterminado de credenciales del AWS SDK. En producción, utiliza el rol IAM del entorno de ejecución cuando la plataforma lo soporte. No almacenes access keys permanentes en el repositorio.

Consulta [DEPLOYMENT-GUIDE.md](./DEPLOYMENT-GUIDE.md) y [docs/AWS_CONFIGURATION.md](./docs/AWS_CONFIGURATION.md) antes de desplegar.

---

## 🤝 Aliados y tecnología detrás de Pasito

La página principal incluye un slider que distingue entre aliados, plataformas y servicios tecnológicos utilizados:

- **AWS:** plataforma de infraestructura cloud.
- **Código Facilito:** aliado formativo relacionado con el Hackathon AWS.
- **ROXS.dev:** aliado y comunidad tecnológica.
- **Amazon Polly:** servicio de AWS utilizado para la narración de instrucciones.
- **AWS Amplify:** servicio de AWS previsto para hosting y despliegue.
- **Kiro:** herramienta de desarrollo asistido por inteligencia artificial.
- **Amazon SES:** servicio de AWS utilizado para el envío de mensajes de contacto.

Las etiquetas del slider distinguen los servicios tecnológicos de los aliados. La inclusión de una marca en esta sección no implica por sí sola una relación de patrocinio o respaldo comercial.

---

## 🤝 Contribuir

Las contribuciones, sugerencias y nuevas ideas son bienvenidas.

1. Haz un fork del repositorio.
2. Crea una rama para tu cambio:

   ```bash
   git checkout -b feature/nueva-guia
   ```

3. Realiza los cambios y ejecuta las verificaciones.
4. Crea un commit descriptivo:

   ```bash
   git commit -m "feat: add a new practice guide"
   ```

5. Envía la rama y abre un Pull Request.

Al contribuir:
- Mantén la accesibilidad como parte del desarrollo.
- Respeta los componentes y patrones existentes.
- No incluyas credenciales, secretos ni datos personales.
- Actualiza la documentación cuando agregues o modifiques funcionalidades.

---

## 🗺️ Roadmap

Ideas de evolución del proyecto:

- Incorporar nuevas guías prácticas.
- Ampliar las pruebas automatizadas.
- Mejorar la evaluación continua de accesibilidad.
- Explorar una experiencia PWA.
- Evaluar herramientas de administración y métricas cuando exista una necesidad funcional definida.
- Explorar soporte para otros idiomas.

El roadmap representa posibilidades de evolución y no implica que estas funciones estén implementadas actualmente.

---

## 📄 Licencia y créditos

Consulta el archivo [LICENSE](./LICENSE) para conocer los términos de uso y distribución del proyecto.

Desarrollado por **Orli Dum** para el **Hackathon AWS — Código Facilito**.

<p align="center">
  <em>Code with heart — Create with soul.</em>
</p>

---

## 💬 Soporte y reporte de problemas

¿Encontraste un problema o tienes una sugerencia?

- Utiliza la página de contacto de Pasito (`/contacto`) cuando la aplicación esté desplegada y el correo esté configurado.
- Abre un [Issue en GitHub](https://github.com/Orliluq/pasito/issues) para reportar errores o proponer mejoras.
- Consulta la documentación técnica en [`docs/`](./docs/).

Al reportar un error, incluye los pasos para reproducirlo, el comportamiento esperado, el comportamiento observado y el navegador utilizado. No incluyas contraseñas, tokens ni información personal sensible.
