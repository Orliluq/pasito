# Requirements - Pasito

## Información del Proyecto

**Nombre:** Pasito  
**Hackathon:** AWS desde Cero - Código Facilito  
**Propósito:** Reducir barreras digitales para personas mayores y con necesidades de accesibilidad mediante recorridos guiados paso a paso.

---

## Objetivos del MVP

### Funcionales

1. **Página de bienvenida** con identidad visual clara y accesible
2. **Selección de actividad** - inscripción ficticia a un curso gratuito
3. **Explicación de requisitos** en lenguaje sencillo y comprensible
4. **Recorrido guiado** de 4 pasos progresivos
5. **Indicador de progreso visual** claro y accesible
6. **Narración de audio** mediante Amazon Polly para cada instrucción
7. **Formulario de demostración** con datos ficticios (sin persistencia)
8. **Pantalla de finalización** confirmando la actividad completada

### No Funcionales

- **Accesibilidad WCAG 2.1 Nivel AA** como prioridad principal
- **Responsive design** para móviles, tablets y escritorio
- **Rendimiento** - carga inicial < 3 segundos
- **Compatibilidad** con navegadores modernos (Chrome, Firefox, Safari, Edge)
- **Código mantenible** - tipado estricto, modular, documentado

---

## Stack Tecnológico (Obligatorio)

### Frontend
- **Next.js 16.2+** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first

### Backend & AWS
- **Next.js Route Handlers** - API endpoints del lado del servidor (SSR)
- **AWS Amplify Hosting** - Despliegue de Next.js con soporte SSR
- **Amazon Polly** - Text-to-speech (TTS)
- **AWS SDK for JavaScript v3** - Integración con servicios AWS
- **IAM Role para SSR Compute** - Autenticación sin credenciales long-lived

---

## Requisitos de Accesibilidad

### Navegación
- ✅ Navegación completa mediante teclado (Tab, Enter, Espacio, Flechas)
- ✅ Orden lógico de foco (top-to-bottom, left-to-right)
- ✅ Skip links para saltar navegación

### Visual
- ✅ Alto contraste (ratio 4.5:1 para texto normal, 3:1 para texto grande)
- ✅ Texto ajustable hasta 200% sin pérdida de funcionalidad
- ✅ Indicadores de foco visibles (outline de 2px mínimo)
- ✅ Paleta de colores accesible con alternativas no dependientes de color

### Lectores de Pantalla
- ✅ Etiquetas ARIA apropiadas (`aria-label`, `aria-describedby`, `aria-live`)
- ✅ Landmarks semánticos (`<nav>`, `<main>`, `<section>`)
- ✅ Roles ARIA donde sea necesario (`role="button"`, `role="progressbar"`)
- ✅ Mensajes de progreso anunciados (`aria-live="polite"`)
- ✅ Descripciones alternativas para contenido no textual

### Interacción
- ✅ Botones y enlaces con área de clic mínima de 44x44px
- ✅ Mensajes de error claros y descriptivos
- ✅ Tiempo suficiente para leer y actuar (sin límites de tiempo)

---

## Integración con AWS

### Amazon Polly (Text-to-Speech)

**Arquitectura:**
- Route Handler en `/api/speech` procesa solicitudes del cliente
- El servidor utiliza AWS SDK v3 para invocar Amazon Polly
- Las credenciales AWS **nunca** llegan al navegador
- El audio se transmite o convierte a base64 para el cliente
- **No se utilizan credenciales long-lived** en variables de entorno
- En producción: IAM Role asociado al compute de Amplify Hosting
- En desarrollo: AWS SDK default credential provider chain

**IAM Role para SSR Compute (Amplify Hosting):**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "polly:SynthesizeSpeech"
      ],
      "Resource": "*"
    }
  ]
}
```

**Desarrollo Local:**
- Usar `aws configure` o AWS SSO
- El SDK usa el default credential provider chain
- No agregar `AWS_ACCESS_KEY_ID` ni `AWS_SECRET_ACCESS_KEY` a `.env.local`

**Parámetros Polly:**
- `Engine`: `standard` (mejor calidad)
- `VoiceId`: `Mia` (español latinoamericano, femenino)
- `OutputFormat`: `mp3`
- `TextType`: `text` o `ssml` (según necesidad)

**Gestión de errores:**
- Fallback a texto escrito si falla la síntesis
- Timeout de 10 segundos para generación de audio
- Manejo de errores de red y credenciales

**Instrucciones predefinidas:**
Las instrucciones de cada paso se almacenan en un objeto TypeScript con identificadores fijos (e.g., `welcome`, `step1`, `step2`, etc.). El cliente solicita audio por ID, no enviando texto arbitrario.

---

## Restricciones y Límites

### ❌ Fuera de Alcance del MVP
- Autenticación de usuarios
- Base de datos o persistencia
- Recopilación de información personal real
- Amazon Bedrock (IA generativa)
- Múltiples actividades (solo inscripción a curso)
- Traducción a otros idiomas
- Integración con servicios externos (email, SMS, etc.)

### ✅ Permitido
- Datos ficticios en formularios
- Instrucciones hardcodeadas
- Simulación de flujo sin backend real
- Uso de localStorage para estado de UI (opcional)

---

## Requisitos de Despliegue

### AWS Amplify Hosting (SSR)
- Deployment automático desde repositorio Git
- Soporte nativo para Next.js SSR y Route Handlers
- IAM Role para SSR Compute (sin credenciales long-lived)
- URL pública accesible
- HTTPS habilitado por defecto
- **No se requiere Amplify Gen 2 backend** (sin base de datos, sin autenticación)

### Configuración del IAM Role
El compute de Amplify Hosting necesita un IAM Role con:
- Permiso `polly:SynthesizeSpeech`
- Configurado automáticamente en Amplify Console o mediante IaC

### Desarrollo Local
- Usar AWS CLI configurado (`aws configure`) o AWS SSO
- El AWS SDK usa el default credential provider chain
- **No usar variables de entorno con credenciales long-lived**

---

## Criterios de Aceptación

### Página de Bienvenida
- [ ] Logo y nombre "Pasito" visible
- [ ] Descripción clara del propósito
- [ ] Botón "Comenzar" accesible y funcional
- [ ] Narración de audio de bienvenida disponible

### Selección de Actividad
- [ ] Muestra actividad: "Inscripción a curso gratuito"
- [ ] Explica requisitos (ej: nombre, email ficticio)
- [ ] Botón para iniciar recorrido

### Recorrido Guiado
- [ ] 4 pasos claramente numerados (1/4, 2/4, 3/4, 4/4)
- [ ] Indicador de progreso visual (barra o steps)
- [ ] Instrucción de texto clara en cada paso
- [ ] Botón "Escuchar instrucción" funcional con Polly
- [ ] Botón "Siguiente" para avanzar
- [ ] Botón "Anterior" para retroceder (excepto paso 1)

### Formulario de Demostración
- [ ] Paso 3: **Formulario claramente etiquetado como demostración ficticia**
- [ ] Texto visible: "Este es un formulario de demostración. No envía datos reales."
- [ ] Labels accesibles
- [ ] Validación básica de formato
- [ ] **Los datos ficticios no se envían a ningún servidor**
- [ ] Usar placeholders como "Ejemplo: María García" / "ejemplo@correo.com"

### Finalización
- [ ] Mensaje de confirmación: **"Has completado el recorrido guiado. Ningún dato fue enviado o registrado."**
- [ ] Resumen de pasos completados
- [ ] Opción para volver al inicio

### Accesibilidad
- [ ] Navegación completa con teclado funciona
- [ ] Lector de pantalla anuncia cambios correctamente
- [ ] Contraste pasa validación WCAG AA
- [ ] Responsive en móviles y tablets

---

## Entregables

1. **Aplicación funcional** desplegada en AWS Amplify Hosting
2. **Código fuente** organizado en repositorio Git
3. **README.md** con:
   - Instrucciones de instalación local
   - Arquitectura del proyecto
   - Configuración de AWS (IAM Role)
   - Comandos de desarrollo y deployment
4. **Documentación AWS:**
   - Servicios utilizados (Polly, Amplify Hosting)
   - Configuración de Polly
   - IAM Role para SSR compute
5. **Instrucciones de despliegue** paso a paso en Amplify Hosting

---

## Notas Adicionales

- El proyecto prioriza **accesibilidad sobre diseño complejo**
- Cada decisión técnica debe considerar usabilidad para personas mayores
- El código debe ser **educativo** - claro para otros desarrolladores
- No crear recursos AWS sin autorización explícita
- Testear con herramientas de accesibilidad (axe DevTools, Lighthouse)
