# Configuración de AWS para Pasito

Este documento explica cómo configurar Amazon Polly y las credenciales AWS para el proyecto Pasito.

## Servicios AWS Utilizados

### 1. Amazon Polly
- **Propósito:** Text-to-Speech (TTS) para narrar instrucciones
- **Voz:** Mia (español latinoamericano, voz standard)
- **Región:** us-east-2 (Oregon) - Soporta motor standard para Mia, evita restricciones SCP
- **Formato de salida:** MP3

> **Nota sobre disponibilidad regional:** No todas las regiones AWS soportan voces standardes. La voz Mia con motor standard está disponible en regiones seleccionadas como us-east-2, eu-west-1, y ap-southeast-1. us-east-1 puede estar bloqueada por políticas SCP organizacionales.

### 2. Amazon SES (Simple Email Service)
- **Propósito:** Envío real de mensajes desde el formulario de `/contacto` (`/api/contact`)
- **SDK:** `@aws-sdk/client-ses` (usando la cadena de credenciales por defecto)
- **Variables de entorno requeridas en servidor:**
  - `AWS_REGION`: Región de AWS donde está configurado SES (ej. `us-east-2`)
  - `CONTACT_FROM_EMAIL`: Dirección remitente verificada en Amazon SES
  - `CONTACT_TO_EMAIL`: Dirección de destino que recibirá los mensajes
- **Condiciones importantes de Amazon SES:**
  - **Identidad verificada:** El correo `CONTACT_FROM_EMAIL` (o su dominio) debe estar verificado en Amazon SES.
  - **Modo Sandbox:** En cuentas nuevas de SES (modo sandbox), **tanto `CONTACT_FROM_EMAIL` como `CONTACT_TO_EMAIL` deben estar verificados** en SES para poder entregar correos. Para enviar a destinatarios arbitrarios o fuera de identidades verificadas es necesario solicitar salida del sandbox en AWS Console.
  - Si falta `CONTACT_FROM_EMAIL` o `CONTACT_TO_EMAIL`, `/api/contact` responde `503` con un aviso honesto sin simular entregas exitosas.

### 3. AWS Amplify Hosting
- **Propósito:** Hosting de aplicación Next.js con SSR
- **Características:**
  - CI/CD automático desde Git
  - Soporte para Next.js Route Handlers (API Routes)
  - IAM Role para SSR Compute
  - HTTPS habilitado por defecto

---

## Configuración de Credenciales AWS

### 🔒 Principio de Seguridad

**NUNCA** usar credenciales long-lived (Access Key ID + Secret Access Key) en variables de entorno.

Este proyecto utiliza el **AWS SDK Default Credential Provider Chain**, que busca credenciales en este orden:

1. Variables de entorno (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY) - **NO RECOMENDADO**
2. Archivo de credenciales compartido (~/.aws/credentials) - **DESARROLLO LOCAL**
3. IAM Role asociado al compute (EC2, Lambda, Amplify) - **PRODUCCIÓN**
4. ECS Task Role
5. Web Identity Token (OIDC)

---

## Configuración para Desarrollo Local

### Opción 1: AWS CLI (Recomendado)

1. **Instalar AWS CLI:**
   ```bash
   # Windows (con Chocolatey)
   choco install awscli

   # macOS (con Homebrew)
   brew install awscli

   # Linux
   curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
   unzip awscliv2.zip
   sudo ./aws/install
   ```

2. **Configurar credenciales:**
   ```bash
   aws configure
   ```

   Se te pedirá:
   - **AWS Access Key ID:** Tu access key (obtén desde IAM Console)
   - **AWS Secret Access Key:** Tu secret key
   - **Default region name:** `us-east-2` (Oregon - soporta voces standardes)
   - **Default output format:** `json`

3. **Verificar configuración:**
   ```bash
   aws sts get-caller-identity
   ```

### Opción 2: Archivo de Credenciales Manual

Crear archivo `~/.aws/credentials`:

```ini
[default]
aws_access_key_id = YOUR_ACCESS_KEY_ID
aws_secret_access_key = YOUR_SECRET_ACCESS_KEY
```

Crear archivo `~/.aws/config`:

```ini
[default]
region = us-east-2
output = json
```

### Opción 3: Múltiples Perfiles

Si tienes varias cuentas AWS, usa perfiles:

```bash
# Configurar un nuevo perfil
aws configure --profile pasito-dev

# Usar el perfil en desarrollo
export AWS_PROFILE=pasito-dev  # Linux/macOS
set AWS_PROFILE=pasito-dev     # Windows CMD
$env:AWS_PROFILE="pasito-dev"  # Windows PowerShell
```

---

## Configuración para Producción (AWS Amplify Hosting)

### Paso 1: Crear IAM Role para SSR Compute

1. **Ir a IAM Console** → Roles → Create Role

2. **Trusted Entity:**
   - Tipo: AWS Service
   - Service: Amplify

3. **Permisos:**

   Crear una política inline con estos permisos:

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "polly:SynthesizeSpeech",
           "ses:SendEmail"
         ],
         "Resource": "*"
       }
     ]
   }
   ```

   > Si deseas restringir `ses:SendEmail` a una identidad específica, puedes reemplazar `"*"` en `Resource` únicamente en un `Statement` separado con el ARN de la identidad SES verificada.

4. **Nombre del Role:**
   - `PasitoAmplifySSRRole`

### Paso 2: Configurar Amplify App

1. **Crear App en Amplify Console:**
   - Ir a AWS Amplify Console
   - New App → Host Web App
   - Conectar repositorio Git (GitHub/GitLab/Bitbucket)

2. **Build Settings:**

   Amplify detecta automáticamente Next.js. Si necesitas personalizar:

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

3. **Configurar IAM Role:**
   - En Amplify Console → App Settings → General
   - Service Role → Usar `PasitoAmplifySSRRole`

4. **Variables de Entorno:**
   - En Amplify Console → App Settings → Environment Variables
   - Agregar las variables necesarias según los servicios que utilices:
     ```
     AWS_REGION=us-east-2
     CONTACT_FROM_EMAIL=no-reply@tu-dominio-verificado.com
     CONTACT_TO_EMAIL=soporte@tu-dominio-verificado.com
     ```

5. **Deploy:**
   - Amplify hace build y deploy automáticamente
   - Verifica que el build sea exitoso
   - Accede a la URL pública generada

---

## Verificación de Configuración

### Local

1. **Verificar credenciales:**
   ```bash
   aws sts get-caller-identity
   ```

2. **Probar Polly directamente:**
   ```bash
   aws polly synthesize-speech \
     --region us-east-2 \
     --engine standard \
     --voice-id Mia \
     --language-code es-MX \
     --output-format mp3 \
     --text "Hola, esta es una prueba de Amazon Polly" \
     test-output.mp3
   ```

3. **Ejecutar app localmente:**
   ```bash
   npm run dev
   ```

4. **Probar endpoint de audio:**
   ```bash
   curl -X POST http://localhost:3000/api/speech \
     -H "Content-Type: application/json" \
     -d '{"instructionId":"welcome"}'
   ```

### Producción

1. **Verificar deployment en Amplify Console:**
   - Revisar logs de build
   - Verificar que no hay errores de permisos IAM

2. **Probar endpoint en URL pública:**
   ```bash
   curl -X POST https://tu-app.amplifyapp.com/api/speech \
     -H "Content-Type: application/json" \
     -d '{"instructionId":"welcome"}'
   ```

3. **Testear en navegador:**
   - Ir a la URL de Amplify
   - Hacer clic en "Escuchar instrucciones"
   - Verificar que el audio se reproduce correctamente

---

## Troubleshooting

### Error: "No se pudo generar el audio"

**Posibles causas:**

1. **Credenciales no configuradas:**
   ```bash
   aws configure
   ```

2. **Permisos insuficientes:**
   - Verificar que el IAM User o Role tiene `polly:SynthesizeSpeech`

3. **Región incorrecta:**
   - Verificar que la voz `Mia` está disponible en tu región
   - Cambiar a `us-east-1` si es necesario

### Error: "AccessDeniedException"

**Solución:**

1. Verificar permisos IAM:
   ```bash
   aws iam get-user-policy --user-name tu-usuario --policy-name PollyAccess
   ```

2. Agregar política inline al usuario o role:
   ```bash
   aws iam put-user-policy \
     --user-name tu-usuario \
     --policy-name PollyAccess \
     --policy-document file://polly-policy.json
   ```

### Error: "CORS" al llamar a /api/speech

**Solución:**

Los Route Handlers de Next.js no tienen problemas de CORS por defecto (mismo origen).

Si necesitas permitir CORS desde otro dominio:

```typescript
// src/app/api/speech/route.ts
export async function POST(request: NextRequest) {
  // ... tu código existente ...

  return NextResponse.json(data, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
```

### Error: Timeout al generar audio

**Solución:**

1. Reducir longitud del texto en `src/lib/instructions.ts`
2. Aumentar timeout en `src/app/api/speech/route.ts`:
   ```typescript
   const REQUEST_TIMEOUT_MS = 15000; // 15 segundos
   ```

---

## Costos Estimados

### Amazon Polly

**Pricing (us-east-1):**
- standard voices: $16.00 por millón de caracteres
- Standard voices: $4.00 por millón de caracteres

**Estimación para Pasito:**

5 instrucciones × 100 palabras promedio × 6 caracteres/palabra = **3,000 caracteres totales**

Si cada usuario escucha las 5 instrucciones una vez:
- 1,000 usuarios = 3M caracteres = **$0.048 USD**
- 10,000 usuarios = 30M caracteres = **$0.48 USD**

**Free Tier (12 meses):**
- 5 millones de caracteres/mes con voces standardes
- 1 millón de caracteres/mes con voces estándar

### AWS Amplify Hosting

**Pricing:**
- Build minutes: $0.01 por minuto de build
- Hosting (storage + data transfer): $0.15/GB servido
- SSR compute: $0.30 por GB-hora

**Estimación para Pasito:**

MVP con tráfico bajo:
- Builds: ~5 builds/mes × 2 min = **$0.10/mes**
- Hosting: ~1 GB transferido = **$0.15/mes**
- SSR compute: mínimo, negligible

**Total estimado:** ~$0.25/mes + costos de Polly

---

## Monitoreo

### CloudWatch Logs

Ver logs de Polly:
```bash
aws logs tail /aws/amplify/pasito --follow
```

### Métricas de Polly

Ver uso de Polly en CloudWatch:
1. Ir a CloudWatch Console
2. Metrics → Polly
3. Revisar `RequestCount` y `ResponseTime`

### Costos

Ver costos en AWS Cost Explorer:
1. Ir a AWS Billing Console
2. Cost Explorer → Service: Polly
3. Filtrar por período (mes actual)

---

## Referencias

- [Amazon Polly Documentation](https://docs.aws.amazon.com/polly/)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
- [AWS Amplify Hosting](https://docs.aws.amazon.com/amplify/)
- [IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
- [Next.js on Amplify](https://docs.aws.amazon.com/amplify/latest/userguide/server-side-rendering-amplify.html)
