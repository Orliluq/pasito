# Configuración de Credenciales AWS para Pasito

## 🚨 PROBLEMA ACTUAL

Las credenciales AWS en tu sistema están **incorrectamente configuradas**. Por eso el audio no funciona.

**Archivo actual:** `C:\Users\MI NENE PECHIOCHA\.aws\credentials`
```ini
[default]
aws_access_key_id = orlibet@gmail.com  ❌ INCORRECTO
aws_secret_access_key = Orliluque-07   ❌ INCORRECTO
```

**Problemas:**
1. ❌ No existe perfil `[pasito-dev]`
2. ❌ `aws_access_key_id` NO es un email, debe ser una clave como `AKIAIOSFODNN7EXAMPLE`
3. ❌ `aws_secret_access_key` es una clave de ~40 caracteres aleatorios

---

## ✅ SOLUCIÓN: Obtener Credenciales AWS Correctas

### Opción 1: Crear cuenta AWS nueva (RECOMENDADO para hackathon)

**Si no tienes cuenta AWS activa:**

1. **Ir a:** https://aws.amazon.com/free/
2. **Crear cuenta gratuita**
3. **Seguir proceso de registro:**
   - Email (orlibet@gmail.com)
   - Contraseña
   - Verificación de tarjeta (no se cobrará nada en Free Tier)
   - Verificación de teléfono

4. **Una vez dentro de la consola AWS:**
   - Ir a: https://console.aws.amazon.com/
   - Buscar "IAM" en la barra de búsqueda
   - Ir a "Users" (Usuarios)
   - Crear nuevo usuario:
     - Nombre: `pasito-dev`
     - Access type: "Programmatic access"
   - Permisos: Agregar política `AmazonPollyFullAccess`
   - **IMPORTANTE:** Guardar las credenciales que aparecen:
     ```
     Access Key ID: AKIAXXXXXXXXXXXXXXXX
     Secret Access Key: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
     ```

### Opción 2: Usar AWS IAM Identity Center (SSO)

**Si tu organización usa AWS SSO:**

1. **Obtener URL de SSO** de tu administrador
2. **Ejecutar:**
   ```bash
   aws configure sso --profile pasito-dev
   ```
3. **Seguir instrucciones** del browser

### Opción 3: Demo sin AWS (Fallback)

**Si no puedes configurar AWS ahora:**

Pasito funcionará sin audio. El texto de las instrucciones siempre está visible y el flujo completo funciona sin audio.

---

## 📝 Configurar Credenciales AWS CLI

### Método 1: Comando interactivo (RECOMENDADO)

```bash
aws configure --profile pasito-dev
```

Te preguntará:
```
AWS Access Key ID [None]: AKIAXXXXXXXXXXXXXXXX
AWS Secret Access Key [None]: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Default region name [None]: us-west-2
Default output format [None]: json
```

### Método 2: Editar archivo manualmente

**Ubicación:** `C:\Users\MI NENE PECHIOCHA\.aws\credentials`

**Contenido correcto:**
```ini
[default]
aws_access_key_id = TU_ACCESS_KEY_ANTERIOR_SI_LO_TIENES
aws_secret_access_key = TU_SECRET_KEY_ANTERIOR_SI_LO_TIENES

[pasito-dev]
aws_access_key_id = AKIAXXXXXXXXXXXXXXXX
aws_secret_access_key = xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Ubicación config:** `C:\Users\MI NENE PECHIOCHA\.aws\config`

**Contenido:**
```ini
[default]
region = us-east-1
output = json

[profile pasito-dev]
region = us-west-2
output = json
```

---

## ✅ Verificar Configuración

### Test 1: Verificar identidad

```bash
aws sts get-caller-identity --profile pasito-dev
```

**Debe devolver:**
```json
{
    "UserId": "AIDAXXXXXXXXXXXX",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/pasito-dev"
}
```

**Si devuelve error:** Credenciales incorrectas

### Test 2: Verificar región

```bash
aws configure get region --profile pasito-dev
```

**Debe devolver:** `us-west-2`

### Test 3: Probar Polly directamente

```bash
aws polly synthesize-speech \
  --profile pasito-dev \
  --region us-west-2 \
  --engine neural \
  --voice-id Mia \
  --language-code es-MX \
  --output-format mp3 \
  --text "Hola, esta es una prueba" \
  test.mp3
```

**Debe crear archivo:** `test.mp3` con audio

**Si funciona:** ✅ Credenciales correctas

---

## 🔄 Reiniciar Servidor

Después de configurar credenciales:

```bash
# 1. Detener servidor (Ctrl + C)

# 2. Reiniciar
npm run start
# O si prefieres desarrollo:
npm run dev

# 3. Recargar navegador
# Ctrl + Shift + R
```

---

## 🎯 ALTERNATIVA: Demo sin Audio (Para Hackathon)

**Si no tienes tiempo de configurar AWS:**

Pasito está diseñado para funcionar sin audio. Todas las instrucciones están en texto y el flujo completo es accesible.

**Para la presentación:**
1. ✅ Mencionar que tiene audio con Amazon Polly
2. ✅ Explicar que las credenciales no están configuradas en esta demo
3. ✅ Mostrar que el texto siempre está visible (accesibilidad)
4. ✅ Completar el flujo sin audio

**Ventaja:** Demuestra que el diseño accesible funciona incluso sin audio.

---

## 📞 Soporte

**Si tienes problemas:**

1. **Verificar que el perfil existe:**
   ```bash
   aws configure list --profile pasito-dev
   ```

2. **Verificar formato de credenciales:**
   - Access Key ID: 20 caracteres alfanuméricos mayúsculas, empieza con `AKIA`
   - Secret Access Key: 40 caracteres alfanuméricos mixtos

3. **Limpiar y reconfigurar:**
   ```bash
   # Eliminar configuración actual
   del C:\Users\"MI NENE PECHIOCHA"\.aws\credentials
   del C:\Users\"MI NENE PECHIOCHA"\.aws\config

   # Reconfigurar
   aws configure --profile pasito-dev
   ```

---

## 🎓 Para Aprender Más

- [AWS Free Tier](https://aws.amazon.com/free/)
- [IAM User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/)
- [AWS CLI Configuration](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html)
- [Amazon Polly Getting Started](https://docs.aws.amazon.com/polly/latest/dg/getting-started.html)

---

**NOTA DE SEGURIDAD:**

🔒 **NUNCA** compartas tus credenciales AWS en:
- Git/GitHub
- Slack/Discord
- Email
- Capturas de pantalla

Las credenciales dan acceso a tu cuenta y pueden generar costos si se usan maliciosamente.

---

**Fecha:** Diciembre 2024
**Para:** Proyecto Pasito - Hackathon
