# 🚀 Guía de Deployment - Pasito

Pasos detallados para deployar Pasito a producción.

---

## 📋 Pre-requisitos

Antes de deployar, asegúrate de haber completado:

- ✅ [AWS-SETUP.md](./AWS-SETUP.md) - Credenciales configuradas
- ✅ [PRE-DEPLOY-CHECKLIST.md](./PRE-DEPLOY-CHECKLIST.md) - Revisión completada
- ✅ Testing local exitoso
- ✅ Repositorio Git actualizado

---

## 🎯 Opciones de Deployment

Pasito puede deployarse en varias plataformas. Recomendamos:

1. **AWS Amplify** (Recomendado si ya usas AWS)
2. **Vercel** (Más fácil, optimizado para Next.js)
3. **Netlify** (Alternativa similar a Vercel)

---

## 🔷 Opción 1: AWS Amplify (Recomendado)

### Ventajas
- ✅ Integración nativa con AWS
- ✅ Mismo proveedor que Polly y SES
- ✅ No requiere configurar credentials (usa IAM roles)
- ✅ CI/CD automático desde Git

### Paso 1: Preparar el repositorio

```bash
# Asegúrate de tener todo commiteado
git add .
git commit -m "Preparar para deployment"
git push origin main
```

### Paso 2: Crear aplicación en Amplify

1. Ve a [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click "New app" → "Host web app"
3. Selecciona tu proveedor Git (GitHub/GitLab/Bitbucket)
4. Autoriza AWS Amplify
5. Selecciona tu repositorio `pasito`
6. Selecciona la rama `main`

### Paso 3: Configurar build

Amplify debería detectar automáticamente Next.js. Verifica:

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

### Paso 4: Variables de entorno

En "Advanced settings" → "Environment variables", agrega:

```
AWS_REGION = us-east-2
POLLY_REGION = us-east-2
SES_REGION = us-east-2
SES_FROM_EMAIL = noreply@tudominio.com
SES_TO_EMAIL = contacto@tudominio.com
SES_FROM_NAME = Pasito
NEXT_PUBLIC_SITE_URL = https://main.xxxxxx.amplifyapp.com
```

**IMPORTANTE:** En Amplify, NO necesitas `AWS_ACCESS_KEY_ID` ni `AWS_SECRET_ACCESS_KEY` porque usa IAM roles.

### Paso 5: Configurar IAM Role

1. En Amplify Console, ve a "App settings" → "General"
2. Click en el Service role (si no existe, créalo)
3. Ve a IAM Console
4. Busca el role (ej: `amplifyconsole-backend-role`)
5. Attach policies:
   - `PasitoPollyPolicy` (creada en AWS-SETUP.md)
   - `PasitoSESPolicy` (creada en AWS-SETUP.md)

### Paso 6: Deploy

1. Click "Save and deploy"
2. Espera ~3-5 minutos
3. Amplify mostrará el URL temporal
4. Visita el URL y prueba

### Paso 7: Dominio personalizado (Opcional)

1. En Amplify Console → "Domain management"
2. Click "Add domain"
3. Ingresa tu dominio (ej: `pasito.com`)
4. Sigue las instrucciones para configurar DNS
5. Espera verificación (~15-30 min)
6. SSL automático con ACM

---

## ▲ Opción 2: Vercel (Más Rápido)

### Ventajas
- ✅ Deploy en 2 minutos
- ✅ Optimizado para Next.js
- ✅ CI/CD automático
- ✅ Preview deployments por PR
- ✅ Edge functions globales

### Paso 1: Crear cuenta en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Sign up con GitHub
3. Autoriza Vercel

### Paso 2: Import proyecto

1. Click "New Project"
2. Selecciona tu repositorio `pasito`
3. Vercel detecta automáticamente Next.js

### Paso 3: Configurar variables de entorno

En "Environment Variables", agrega:

```
AWS_ACCESS_KEY_ID = AKIAXXXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY = xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_REGION = us-east-2
POLLY_REGION = us-east-2
SES_REGION = us-east-2
SES_FROM_EMAIL = noreply@tudominio.com
SES_TO_EMAIL = contacto@tudominio.com
SES_FROM_NAME = Pasito
NEXT_PUBLIC_SITE_URL = https://pasito.vercel.app
```

**IMPORTANTE:** En Vercel, SÍ necesitas las credenciales AWS.

### Paso 4: Deploy

1. Click "Deploy"
2. Espera ~2 minutos
3. Vercel te da un URL: `https://pasito.vercel.app`
4. Visita y prueba

### Paso 5: Dominio personalizado (Opcional)

1. Settings → Domains
2. Add domain: `pasito.com`
3. Sigue instrucciones DNS
4. SSL automático

---

## 🌐 Opción 3: Netlify

### Paso 1: Crear cuenta

1. Ve a [netlify.com](https://netlify.com)
2. Sign up con GitHub

### Paso 2: Import proyecto

1. "Add new site" → "Import an existing project"
2. GitHub → Selecciona `pasito`
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

### Paso 3: Variables de entorno

Site settings → Environment variables:

```
AWS_ACCESS_KEY_ID = AKIAXXXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY = xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_REGION = us-east-2
POLLY_REGION = us-east-2
SES_REGION = us-east-2
SES_FROM_EMAIL = noreply@tudominio.com
SES_TO_EMAIL = contacto@tudominio.com
SES_FROM_NAME = Pasito
NEXT_PUBLIC_SITE_URL = https://pasito.netlify.app
```

### Paso 4: Deploy

1. Deploy site
2. Espera ~3 minutos
3. URL: `https://pasito.netlify.app`

---

## 🧪 Post-Deployment Testing

Después de deployar, verifica:

### 1. Páginas principales
- [ ] https://tudominio.com/
- [ ] https://tudominio.com/guides
- [ ] https://tudominio.com/guide/course-registration
- [ ] https://tudominio.com/contacto

### 2. Audio con Polly
- [ ] Click "Escuchar instrucciones"
- [ ] Debe reproducir audio sin errores
- [ ] Si falla, revisa logs de la plataforma

### 3. Formulario de contacto
- [ ] Llena el formulario
- [ ] Envía
- [ ] Verifica que llegue el email a `SES_TO_EMAIL`

### 4. Performance
- [ ] Corre [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Meta: >90 en desktop, >80 en mobile

### 5. Accesibilidad
- [ ] Corre [WAVE](https://wave.webaim.org/)
- [ ] Verifica navegación por teclado
- [ ] Prueba con lector de pantalla si es posible

### 6. SEO
- [ ] Verifica meta tags en view source
- [ ] Open Graph tags presentes
- [ ] Favicon cargando

---

## 🔄 CI/CD Automático

Todas las plataformas tienen CI/CD automático:

### Git Workflow

```bash
# Desarrollo local
git checkout -b feature/nueva-funcionalidad
# ... hacer cambios ...
git commit -m "Agregar nueva funcionalidad"
git push origin feature/nueva-funcionalidad

# En GitHub/GitLab: crear Pull Request
# La plataforma creará un Preview Deploy automáticamente

# Una vez aprobado, merge a main
git checkout main
git merge feature/nueva-funcionalidad
git push origin main

# Deploy automático a producción
```

### Preview Deployments

- **Vercel:** Cada PR obtiene un URL preview
- **Netlify:** Deploy previews automáticos
- **Amplify:** Branch deployments configurables

---

## 📊 Monitoring Post-Deploy

### 1. AWS CloudWatch (si usas Amplify)

```bash
# Ver logs en tiempo real
aws logs tail /aws/amplify/pasito --follow
```

### 2. Vercel Analytics (si usas Vercel)

1. Analytics → Enable
2. Web Vitals automáticos
3. Real User Monitoring

### 3. Uptime Monitoring

Recomendaciones:
- [UptimeRobot](https://uptimerobot.com/) - Free
- [Pingdom](https://www.pingdom.com/)
- [StatusCake](https://www.statuscake.com/)

Configura:
- URL: `https://tudominio.com`
- Intervalo: 5 minutos
- Alerta email si está down

### 4. Error Tracking (Opcional pero recomendado)

#### Sentry

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

Seguir wizard y agregar:
```
SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
```

#### LogRocket (alternativa)

```bash
npm install logrocket
```

---

## 🔐 Seguridad Post-Deploy

### 1. HTTPS
- ✅ Todas las plataformas tienen SSL automático
- ✅ Verifica que redirige HTTP → HTTPS

### 2. Security Headers

Agregar en `next.config.ts`:

```typescript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        }
      ]
    }
  ]
}
```

### 3. Rate Limiting

Para `/api/contact` y `/api/speech`:

**Vercel:** Edge Config + Middleware
**Amplify:** AWS WAF
**Netlify:** Netlify Edge Functions

---

## 🐛 Troubleshooting en Producción

### Audio no funciona

1. **Verifica variables de entorno:**
   ```bash
   # En la plataforma, busca "Environment Variables"
   # Verifica que AWS_ACCESS_KEY_ID y AWS_SECRET_ACCESS_KEY están definidas
   ```

2. **Verifica IAM permissions:**
   - El usuario debe tener `polly:SynthesizeSpeech`

3. **Verifica logs:**
   - Amplify: CloudWatch logs
   - Vercel: Function logs
   - Netlify: Function logs

4. **Test manual:**
   ```bash
   curl -X POST https://tudominio.com/api/speech \
     -H "Content-Type: application/json" \
     -d '{"instructionId":"welcome"}'
   ```

### Formulario no envía emails

1. **Verifica SES:**
   - Email verificado en SES Console
   - Si está en Sandbox, solo envía a emails verificados

2. **Request production access:**
   - SES Console → Account dashboard
   - Request production access

3. **Verifica variables:**
   - `SES_FROM_EMAIL` verificado
   - `SES_TO_EMAIL` correcto

### Build falla

1. **Verifica package.json:**
   - Versiones compatibles
   - `npm install` local funciona

2. **Verifica Node version:**
   ```json
   // package.json
   "engines": {
     "node": ">=18.0.0"
   }
   ```

3. **Revisa logs de build** en la plataforma

---

## 📈 Optimization Tips

### 1. Imágenes

Ya usas Next.js Image component (optimización automática)

### 2. Fonts

Ya usas `next/font` con `display: "swap"`

### 3. Analytics

```bash
npm install @vercel/analytics
```

```tsx
// src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 4. Cache de audio

Ya implementado en `InstructionAudio.tsx`

---

## ✅ Deployment Checklist Final

### Pre-Deploy
- [ ] `npm run build` local sin errores
- [ ] Testing manual completo
- [ ] AWS credentials configuradas
- [ ] Variables de entorno documentadas
- [ ] Repositorio Git limpio y pusheado

### Deploy
- [ ] Plataforma seleccionada (Amplify/Vercel/Netlify)
- [ ] Proyecto importado desde Git
- [ ] Variables de entorno configuradas
- [ ] Deploy exitoso

### Post-Deploy
- [ ] URL funciona
- [ ] Todas las páginas cargan
- [ ] Audio funciona
- [ ] Formulario envía emails
- [ ] Performance >80 en PageSpeed
- [ ] No hay errores en consola
- [ ] SSL/HTTPS activo
- [ ] Dominio personalizado configurado (si aplica)
- [ ] Monitoring configurado

---

## 🎉 ¡Felicidades!

Tu aplicación Pasito está en producción. 

### Próximos pasos:

1. **Monitorea:** Revisa logs y analytics regularmente
2. **Mejora:** Basado en feedback de usuarios
3. **Actualiza:** `git push origin main` y deploy automático
4. **Escala:** Si tienes mucho tráfico, considera:
   - CDN adicional
   - Database para analytics
   - Rate limiting más agresivo

---

## 📞 Soporte

- **Documentación:** Revisa los README en el repo
- **Issues:** https://github.com/Orliluq/pasito/issues
- **Email:** orlibet@gmail.com

---

**Happy Deploying! 🚀**
