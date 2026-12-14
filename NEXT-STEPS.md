# 🚀 Próximos Pasos - Configuración AWS

## ✅ Estado Actual

Tu configuración muestra:
```
Account ID: 432772480229
Role: AccountFullAccessRole (acceso completo ✅)
Región actual: us-east-1 (necesita cambiar a us-west-2)
```

**¡Tienes acceso completo a AWS!** Solo necesitamos ajustar la región.

---

## 📝 Pasos para Completar Setup

### 1. Instalar Dependencia para Testing

```bash
npm install @aws-sdk/client-sts --save-dev
```

### 2. Actualizar Región del Perfil AWS

**Opción A: Editar manualmente** (recomendado)

Abre el archivo: `C:\Users\MI NENE PECHIOCHA\.aws\config`

Cambia:
```ini
[profile pasito-dev]
login_session = arn:aws:sts::432772480229:assumed-role/AccountFullAccessRole/0488e4f8-0091-7063-6403-7e53808782ee
region = us-east-1  # ← Cambiar esto
output = json
```

A:
```ini
[profile pasito-dev]
login_session = arn:aws:sts::432772480229:assumed-role/AccountFullAccessRole/0488e4f8-0091-7063-6403-7e53808782ee
region = us-west-2  # ← us-west-2 para Polly con voz Mia
output = json
```

**Opción B: Por comando**

En Git Bash:
```bash
aws configure set region us-west-2 --profile pasito-dev
```

### 3. Verificar Configuración AWS

```bash
# Verificar identidad
aws sts get-caller-identity --profile pasito-dev

# Debe mostrar:
# {
#     "UserId": "...",
#     "Account": "432772480229",
#     "Arn": "arn:aws:sts::432772480229:assumed-role/AccountFullAccessRole/..."
# }
```

### 4. Verificar Permisos de Polly

```bash
# Test rápido de Polly
aws polly synthesize-speech \
  --profile pasito-dev \
  --region us-west-2 \
  --output-format mp3 \
  --voice-id Mia \
  --text "Hola desde Pasito" \
  test-polly.mp3

# Si funciona, se creará el archivo test-polly.mp3
```

### 5. Configurar Amazon SES (Email)

#### a. Verificar Email Sender

1. Ve a: https://us-west-2.console.aws.amazon.com/ses/
2. Click en **"Verified identities"**
3. Click **"Create identity"**
4. Selecciona: **Email address**
5. Email: `orlibet@gmail.com` (o el que uses para Pasito)
6. Click **"Create identity"**
7. **Revisa tu bandeja de entrada** y click en el link de verificación

#### b. Verificar Email Destinatario (Opcional, solo en Sandbox)

Si SES está en modo Sandbox (default), necesitas verificar también el email destinatario:

1. Repite el proceso anterior para: `orlibet@gmail.com` (si es el mismo)
2. O el email donde quieras recibir los mensajes del formulario de contacto

#### c. Actualizar .env.local

Abre `.env.local` y actualiza:

```bash
# SES Configuration
SES_REGION=us-west-2
SES_FROM_EMAIL=orlibet@gmail.com  # Email verificado
SES_TO_EMAIL=orlibet@gmail.com    # Email destino (tu email)
SES_FROM_NAME=Pasito
```

### 6. Ejecutar Tests de Conexión AWS

```bash
# Test completo de AWS (Polly + SES + Credenciales)
npm run test:aws
```

Deberías ver:
```
✓ Credenciales válidas
✓ Polly funciona correctamente
✓ SES funciona correctamente

✓ Todos los tests pasaron
```

### 7. Levantar Servidor de Desarrollo

```bash
npm run dev
```

### 8. Probar Audio en la App

1. Abre: http://localhost:3000/guide/course-registration
2. Click en **"Escuchar instrucciones"**
3. Deberías escuchar: *"Vamos a practicar cómo inscribirte en un curso gratuito..."*

### 9. Probar Formulario de Contacto

1. Ve a: http://localhost:3000/contacto
2. Llena el formulario
3. Envía
4. Revisa tu email (el configurado en `SES_TO_EMAIL`)

---

## 🎯 Verificación Completa

### ✅ Checklist

Marca cada item cuando lo completes:

- [ ] Dependencia `@aws-sdk/client-sts` instalada
- [ ] Región cambiada a `us-west-2` en config AWS
- [ ] `aws sts get-caller-identity` funciona
- [ ] Test de Polly genera archivo `test-polly.mp3`
- [ ] Email verificado en Amazon SES
- [ ] `.env.local` actualizado con emails
- [ ] `npm run test:aws` pasa todos los tests
- [ ] Servidor dev corriendo (`npm run dev`)
- [ ] Audio funciona en `/guide/course-registration`
- [ ] Formulario de contacto envía email

---

## 🐛 Troubleshooting

### "ExpiredToken" o "Session has expired"

Tu sesión de AWS CLI expiró. Vuelve a hacer login:

```bash
aws sso login --profile pasito-dev
# O si usas otro método de autenticación, repite el proceso
```

### "AccessDeniedException" en Polly

Aunque tienes `AccountFullAccessRole`, verifica que tu sesión actual tenga permisos activos:

```bash
aws iam get-role --role-name AccountFullAccessRole --profile pasito-dev
```

### "AccessDeniedException" en SES

Amazon SES requiere verificar emails. Asegúrate de:
1. Haber verificado el email en la consola SES
2. Haber hecho click en el link de verificación del email

### Audio no reproduce en el navegador

1. Verifica consola del navegador (F12) para errores
2. Revisa logs del servidor Next.js
3. Ejecuta `npm run test:aws` para verificar que Polly funciona

### Email no llega

1. Verifica que SES esté en región `us-west-2`
2. Verifica que el email esté verificado (debe mostrar "Verified" en verde)
3. Si está en Sandbox, verifica AMBOS emails (from y to)
4. Revisa spam/junk folder
5. Revisa logs en CloudWatch: https://console.aws.amazon.com/cloudwatch/

---

## 📞 Si Necesitas Ayuda

### Logs Útiles

```bash
# Ver logs de servidor Next.js (mientras npm run dev está corriendo)
# Los errores aparecen en la terminal

# Test de AWS con output detallado
npm run test:aws

# Test manual de Polly
aws polly synthesize-speech \
  --profile pasito-dev \
  --region us-west-2 \
  --output-format mp3 \
  --voice-id Mia \
  --text "Test" \
  test.mp3 \
  2>&1  # Ver errores
```

### Información para Debug

Si necesitas ayuda, comparte:
1. Output de `npm run test:aws`
2. Logs de la terminal cuando ejecutas `npm run dev`
3. Errores en consola del navegador (F12)
4. Screenshot de la configuración de SES

---

## 🎉 Una Vez Todo Funcione

Cuando tengas:
- ✅ Audio funcionando
- ✅ Email funcionando
- ✅ No errores en consola

**Estás listo para deploy:**

```bash
# Commitear cambios
git add .
git commit -m "Configure AWS credentials and test connections"
git push origin main

# Deploy (ver DEPLOYMENT-GUIDE.md)
```

---

## 📚 Documentación de Referencia

- **AWS CLI Config:** https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html
- **Amazon Polly:** https://docs.aws.amazon.com/polly/
- **Amazon SES:** https://docs.aws.amazon.com/ses/
- **Next.js Environment Variables:** https://nextjs.org/docs/app/building-your-application/configuring/environment-variables

---

**Última actualización:** ${new Date().toISOString()}

---

**¡Estás muy cerca! Solo necesitas verificar los emails en SES y actualizar la región.** 🚀
