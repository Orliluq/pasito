# Quick Start - AWS Credentials

**¿Ves el error "⚠️ Configuración AWS requerida"?**

Esto significa que necesitas configurar tus credenciales AWS para que Amazon Polly pueda generar audio.

---

## ✅ Solución Rápida (5 minutos)

### 1. Instalar AWS CLI

**Windows:**
```bash
# Con Chocolatey
choco install awscli

# O descargar instalador desde:
# https://awscli.amazonaws.com/AWSCLIV2.msi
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

### 2. Verificar Instalación

```bash
aws --version
```

Debe mostrar algo como: `aws-cli/2.x.x ...`

### 3. Configurar Credenciales

```bash
aws configure
```

**Se te pedirá:**

```
AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-east-1
Default output format [None]: json
```

> ⚠️ **¿No tienes credenciales?** Sigue la sección "Obtener Credenciales" más abajo.

### 4. Verificar Configuración

```bash
aws sts get-caller-identity
```

Debe retornar:
```json
{
    "UserId": "AIDAI...",
    "Account": "123456789012",
    "Arn": "arn:aws:iam::123456789012:user/tu-usuario"
}
```

### 5. Reiniciar Servidor de Desarrollo

```bash
# Detener servidor (Ctrl+C)
npm run dev
```

### 6. Recargar Navegador

```
http://localhost:3000
```

✅ Ahora el botón "🔊 Escuchar instrucciones" debería funcionar.

---

## 🔑 Obtener Credenciales AWS

### Si ya tienes cuenta AWS:

1. **Ir a IAM Console:**
   - https://console.aws.amazon.com/iam/

2. **Crear usuario (si no tienes uno):**
   - IAM → Users → Add users
   - Nombre: `pasito-dev` (o el que prefieras)
   - Access type: ✅ Programmatic access
   - Next: Permissions

3. **Agregar permisos:**
   - Attach policies directly
   - Buscar: `AmazonPollyFullAccess`
   - ✅ Marcar checkbox
   - Next → Create user

4. **Guardar credenciales:**
   - ⚠️ **Importante:** Guarda el Access Key ID y Secret Access Key
   - Se muestran solo UNA VEZ
   - Usar en `aws configure`

### Si NO tienes cuenta AWS:

1. **Crear cuenta AWS:**
   - https://aws.amazon.com/free/
   - Requiere tarjeta de crédito (pero hay Free Tier)

2. **Esperar activación:**
   - Puede tardar unas horas

3. **Seguir pasos de "Si ya tienes cuenta AWS" arriba**

---

## 🆓 Free Tier de Amazon Polly

**12 meses desde creación de cuenta:**
- 5 millones de caracteres/mes con voces neurales
- 1 millón de caracteres/mes con voces estándar

**Pasito usa:**
- ~3,000 caracteres por recorrido completo
- Puedes hacer ~1,666 recorridos completos/mes gratis

**Después de 12 meses:**
- $16 por millón de caracteres (voces neurales)
- 1,000 recorridos = ~$0.048 USD

---

## ❌ Troubleshooting

### Error: "aws: command not found"

**Causa:** AWS CLI no está instalado o no está en PATH

**Solución:**
```bash
# Verificar instalación
which aws  # Linux/macOS
where aws  # Windows

# Si no encuentra, reinstalar AWS CLI
```

### Error: "Could not load credentials"

**Causa:** No ejecutaste `aws configure` o las credenciales son incorrectas

**Solución:**
```bash
# Verificar credenciales guardadas
cat ~/.aws/credentials  # Linux/macOS
type %USERPROFILE%\.aws\credentials  # Windows

# Si está vacío, ejecutar:
aws configure
```

### Error: "AccessDeniedException"

**Causa:** Tu usuario IAM no tiene permisos `polly:SynthesizeSpeech`

**Solución:**
1. Ir a IAM Console
2. Buscar tu usuario
3. Agregar policy: `AmazonPollyFullAccess`

### Error: "The security token included in the request is invalid"

**Causa:** Credenciales expiradas, inválidas o mal configuradas

**Solución:**

1. **Eliminar credenciales actuales:**
   ```bash
   # Linux/macOS
   rm ~/.aws/credentials
   rm ~/.aws/config

   # Windows CMD
   del %USERPROFILE%\.aws\credentials
   del %USERPROFILE%\.aws\config

   # Windows PowerShell
   Remove-Item $env:USERPROFILE\.aws\credentials
   Remove-Item $env:USERPROFILE\.aws\config
   ```

2. **Reconfigurar credenciales:**
   ```bash
   aws configure
   ```

3. **Verificar nuevamente:**
   ```bash
   aws sts get-caller-identity
   ```

4. **Reiniciar servidor:**
   ```bash
   # Detener con Ctrl+C
   npm run dev
   ```

5. **Recargar navegador**

**Nota:** Este error ocurre comúnmente cuando:
- Usaste credenciales temporales que expiraron
- Copiaste/pegaste credenciales incorrectamente
- Las credenciales tienen caracteres especiales mal escapados
- Estás usando credenciales de otra cuenta AWS

---

## 🧪 Probar Polly Directamente

Antes de usar la app, verifica que Polly funciona:

```bash
aws polly synthesize-speech \
  --engine neural \
  --voice-id Mia \
  --language-code es-MX \
  --output-format mp3 \
  --text "Hola, esta es una prueba de Amazon Polly" \
  test-polly.mp3
```

**Resultado esperado:**
- Se crea archivo `test-polly.mp3`
- El archivo se puede reproducir

**Si falla:**
- Revisar región: `aws configure get region` (debe ser `us-east-1` o similar)
- Revisar permisos IAM
- Revisar credenciales válidas

---

## 🔐 Seguridad

### ✅ Buenas Prácticas

- **Usar AWS CLI:** Credenciales se guardan en `~/.aws/credentials` (seguro)
- **NO compartir credenciales:** Nunca subir a Git
- **NO usar credenciales root:** Crear usuario IAM específico
- **Permisos mínimos:** Solo `polly:SynthesizeSpeech` es necesario

### ❌ NO Hacer

- ❌ NO agregar credenciales a `.env.local`
- ❌ NO compartir Access Key en Slack/Discord/Email
- ❌ NO usar credenciales de producción para desarrollo
- ❌ NO hacer commit de credenciales

---

## 📚 Más Información

- **Documentación completa:** Ver `TESTING_GUIDE.md`
- **Configuración AWS:** Ver `AWS_CONFIGURATION.md`
- **Troubleshooting:** Ver `AWS_CONFIGURATION.md` sección "Troubleshooting"

---

## ✅ Checklist

Antes de probar Pasito con audio:

- [ ] AWS CLI instalado (`aws --version`)
- [ ] Credenciales configuradas (`aws configure`)
- [ ] Verificación exitosa (`aws sts get-caller-identity`)
- [ ] Permisos IAM correctos (incluye `polly:SynthesizeSpeech`)
- [ ] Región configurada (`us-east-1` recomendado)
- [ ] Servidor de desarrollo reiniciado (`npm run dev`)
- [ ] Navegador recargado

---

**¿Listo?** Ir a `http://localhost:3000` y hacer clic en "🔊 Escuchar instrucciones"

**¿Problemas?** Ver `TESTING_GUIDE.md` para troubleshooting detallado.
