# 🔐 Configuración de AWS para Pasito

Esta guía te ayudará a configurar las credenciales de AWS necesarias para que funcione el audio con Amazon Polly y el envío de emails con Amazon SES.

---

## 📋 Requisitos Previos

- [ ] Cuenta de AWS activa
- [ ] AWS CLI instalado ([Descargar aquí](https://aws.amazon.com/cli/))
- [ ] Permisos para crear usuarios IAM y políticas

---

## 🚀 Opción 1: Configuración Rápida para Desarrollo Local

### Paso 1: Instalar AWS CLI (si no lo tienes)

**Windows:**
```bash
# Descargar e instalar desde:
https://awscli.amazonaws.com/AWSCLIV2.msi
```

**macOS:**
```bash
brew install awscli
```

**Linux:**
```bash
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

### Paso 2: Verificar instalación

```bash
aws --version
# Debe mostrar: aws-cli/2.x.x ...
```

### Paso 3: Configurar credenciales

```bash
aws configure --profile pasito-dev
```

Te pedirá:
```
AWS Access Key ID [None]: AKIAXXXXXXXXXXXXXXXX
AWS Secret Access Key [None]: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Default region name [None]: us-west-2
Default output format [None]: json
```

### Paso 4: Verificar que funciona

```bash
aws sts get-caller-identity --profile pasito-dev
```

Deberías ver algo como:
```json
{
    "UserId": "AIDAXXXXXXXXXXXXXXXXX",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/pasito-dev"
}
```

### Paso 5: Probar Polly

```bash
aws polly synthesize-speech \
  --profile pasito-dev \
  --output-format mp3 \
  --voice-id Mia \
  --text "Hola, soy Pasito" \
  test-audio.mp3
```

Si funciona, se creará un archivo `test-audio.mp3` que puedes reproducir.

---

## 🔒 Opción 2: Crear Usuario IAM con Permisos Mínimos (Recomendado para Producción)

### Paso 1: Acceder a la consola IAM

1. Ve a [IAM Console](https://console.aws.amazon.com/iam/)
2. Click en "Users" → "Add users"

### Paso 2: Crear usuario

- **User name:** `pasito-app`
- **Access type:** ✓ Programmatic access
- Click "Next: Permissions"

### Paso 3: Crear política personalizada

Click en "Attach existing policies directly" → "Create policy"

#### Política para Polly:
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

Nombre: `PasitoPollyPolicy`

#### Política para SES:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ses:SendEmail",
        "ses:SendRawEmail"
      ],
      "Resource": "*",
      "Condition": {
        "StringEquals": {
          "ses:FromAddress": "noreply@pasito.com"
        }
      }
    }
  ]
}
```

Nombre: `PasitoSESPolicy`

### Paso 4: Asignar políticas al usuario

1. Busca y marca:
   - ✓ `PasitoPollyPolicy`
   - ✓ `PasitoSESPolicy`
2. Click "Next: Tags" (opcional)
3. Click "Next: Review"
4. Click "Create user"

### Paso 5: Guardar credenciales

⚠️ **MUY IMPORTANTE:** Esta es la única vez que verás la Secret Access Key.

```
Access key ID: AKIAXXXXXXXXXXXXXXXX
Secret access key: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Guárdalas en un lugar seguro** (1Password, LastPass, etc.)

### Paso 6: Configurar en desarrollo local

Opción A - Perfil específico:
```bash
aws configure --profile pasito-dev
# Pega las credenciales cuando te las pida
```

Opción B - Variables de entorno:
```bash
# En tu archivo .env.local
AWS_ACCESS_KEY_ID=AKIAXXXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_REGION=us-west-2
```

---

## 📧 Configuración de Amazon SES

### Paso 1: Verificar email sender

1. Ve a [SES Console](https://console.aws.amazon.com/ses/)
2. Region: **us-west-2** (Oregon)
3. Click "Verified identities" → "Create identity"
4. Selecciona "Email address"
5. Ingresa: `noreply@pasito.com` (o tu dominio)
6. Click "Create identity"

### Paso 2: Verificar el email

1. Revisa tu bandeja de entrada
2. Busca email de "Amazon Web Services"
3. Click en el link de verificación

### Paso 3: Salir del Sandbox (Producción)

Por default, SES está en "Sandbox mode" (solo puedes enviar a emails verificados).

Para producción:
1. En SES Console → "Account dashboard"
2. Click "Request production access"
3. Llena el formulario:
   - Use case: "Transactional emails for web application contact form"
   - Website URL: `https://pasito.com`
   - Expected volume: por ejemplo "100 emails/día"
4. Submit request (aprobación en 24-48 horas)

### Paso 4: Configurar variables de entorno

```bash
# .env.local o en tu plataforma de hosting
SES_REGION=us-west-2
SES_FROM_EMAIL=noreply@pasito.com
SES_TO_EMAIL=contacto@pasito.com
SES_FROM_NAME=Pasito
```

---

## 🌐 Configuración para Deploy en Producción

### AWS Amplify

1. Ve a tu app en Amplify Console
2. Environment variables → Manage variables
3. Agregar:
```
AWS_ACCESS_KEY_ID = AKIAXXXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY = xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_REGION = us-west-2
POLLY_REGION = us-west-2
SES_REGION = us-west-2
SES_FROM_EMAIL = noreply@pasito.com
SES_TO_EMAIL = contacto@pasito.com
SES_FROM_NAME = Pasito
NEXT_PUBLIC_SITE_URL = https://pasito.com
```
4. Redeploy

### Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agregar las mismas variables de arriba
4. Scope: Production (y Preview si quieres)
5. Redeploy

### Netlify

1. Site settings → Environment variables
2. Agregar las mismas variables
3. Redeploy

---

## 🧪 Testing

### Test 1: Polly desde la terminal

```bash
# Con perfil
aws polly synthesize-speech \
  --profile pasito-dev \
  --output-format mp3 \
  --voice-id Mia \
  --text "Prueba de audio" \
  output.mp3

# Con variables de entorno
export AWS_ACCESS_KEY_ID=AKIAXXXXXXXXXXXXXXXX
export AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
export AWS_REGION=us-west-2

aws polly synthesize-speech \
  --output-format mp3 \
  --voice-id Mia \
  --text "Prueba de audio" \
  output.mp3
```

### Test 2: SES desde la terminal

```bash
aws ses send-email \
  --profile pasito-dev \
  --from noreply@pasito.com \
  --to tumail@ejemplo.com \
  --subject "Test de Pasito" \
  --text "Este es un email de prueba"
```

### Test 3: Desde la aplicación

1. Levanta el servidor: `npm run dev`
2. Ve a: http://localhost:3000/guide/course-registration
3. Click en "Escuchar instrucciones"
4. Deberías escuchar audio sin errores

---

## ❌ Troubleshooting

### Error: "Your session has expired"

**Causa:** Credenciales no configuradas o expiradas

**Solución:**
```bash
aws configure --profile pasito-dev
# Vuelve a ingresar tus credenciales
```

### Error: "AccessDeniedException"

**Causa:** El usuario IAM no tiene los permisos necesarios

**Solución:**
1. Ve a IAM Console
2. Busca tu usuario
3. Verifica que tenga las políticas `PasitoPollyPolicy` y `PasitoSESPolicy`

### Error: "MessageRejected" (SES)

**Causa:** Email no verificado o SES en sandbox mode

**Solución:**
1. Verifica el email sender en SES Console
2. Si estás en sandbox, solo puedes enviar a emails verificados
3. Request production access para emails a cualquier dirección

### Error: "Could not load credentials"

**Causa:** Variables de entorno mal configuradas

**Solución:**
```bash
# Verifica que las variables estén definidas
echo $AWS_ACCESS_KEY_ID
echo $AWS_SECRET_ACCESS_KEY

# Si están vacías, configura nuevamente
aws configure --profile pasito-dev
```

### Audio funciona en local pero no en producción

**Causa:** Variables de entorno no configuradas en la plataforma

**Solución:**
1. Ve a tu plataforma (Amplify/Vercel/Netlify)
2. Settings → Environment Variables
3. Agrega todas las variables necesarias
4. Redeploy

---

## 📊 Costos Estimados

### Amazon Polly
- Primeros 5 millones de caracteres/mes: **GRATIS** (12 meses)
- Después: **$4 por 1 millón de caracteres**
- Voz neural: **$16 por 1 millón de caracteres**

**Estimado para Pasito:**
- ~200 caracteres por instrucción
- 1000 usuarios/mes × 10 instrucciones = 10,000 síntesis
- 10,000 × 200 = 2,000,000 caracteres/mes
- **Costo: $0** (dentro del free tier)

### Amazon SES
- Primeros 62,000 emails/mes: **GRATIS** (siempre)
- Después: **$0.10 por 1,000 emails**

**Estimado para Pasito:**
- ~100 mensajes de contacto/mes
- **Costo: $0** (dentro del free tier permanente)

---

## ✅ Checklist Final

Antes de considerar la configuración completa:

- [ ] AWS CLI instalado y configurado
- [ ] Perfil `pasito-dev` funciona con `aws sts get-caller-identity`
- [ ] Usuario IAM creado con permisos mínimos
- [ ] Test de Polly exitoso (genera archivo mp3)
- [ ] Email verificado en SES
- [ ] Test de SES exitoso (recibe email de prueba)
- [ ] Variables de entorno configuradas en `.env.local`
- [ ] Audio funciona en http://localhost:3000
- [ ] Variables de entorno configuradas en plataforma de producción
- [ ] Audio funciona en URL de producción

---

## 📞 Soporte

Si tienes problemas con la configuración de AWS:

1. **Documentación oficial:**
   - [AWS CLI](https://docs.aws.amazon.com/cli/)
   - [Amazon Polly](https://docs.aws.amazon.com/polly/)
   - [Amazon SES](https://docs.aws.amazon.com/ses/)

2. **Contacto:**
   - Email: orlibet@gmail.com
   - GitHub Issues: https://github.com/Orliluq/pasito/issues

---

**NOTA:** Mantén tus credenciales AWS seguras. Nunca las compartas públicamente ni las subas a Git. El archivo `.env.local` está en `.gitignore` para protegerlas.
