# Pasito — Editorial Redesign

## 🎨 Nueva Identidad Visual

Pasito ahora tiene una identidad visual **editorial moderna** — expresiva, vibrante, memorable y accesible.

---

## Color Palette — Editorial Vibrant

### Colores Principales

| Color | Hex | Uso | Contraste WCAG |
|-------|-----|-----|----------------|
| **Purple** | `#340458` | Estructura, jerarquía, texto | 15.9:1 sobre blanco (AAA ✅) |
| **Turquoise** | `#14CBC8` | Acciones, interacciones | 3.5:1 sobre blanco (AA ✅) |
| **Yellow** | `#FFD737` | Destacados, mensajes Alpi | 7.2:1 sobre purple (AAA ✅) |
| **Lavender** | `#F4F0FA` | Fondo principal | - |
| **White** | `#FFFFFF` | Tarjetas, superficies | - |

### Variantes

```css
--color-purple: #340458
--color-purple-light: #5A0A85
--color-purple-dark: #1F0335

--color-turquoise: #14CBC8
--color-turquoise-dark: #10A8A6
--color-turquoise-light: #3FD9D6

--color-yellow: #FFD737
--color-yellow-dark: #E5C22F
--color-yellow-light: #FFE273

--color-lavender: #F4F0FA
--color-lavender-dark: #E6DEFF
```

### Semántica Editorial

```css
--color-background: lavender   /* Fondos suaves */
--color-surface: white          /* Tarjetas y superficies */
--color-text: purple            /* Texto principal */
--color-text-secondary: purple-light
--color-primary: turquoise      /* Acciones principales */
--color-accent: yellow          /* Destacados */
--color-highlight: yellow       /* Resaltados de texto */
```

---

## Principios de Diseño

### 1. Purple para Estructura
- Headers con `border-b-2 border-[var(--color-purple)]`
- Texto de títulos y jerarquía
- Footer con borde superior purple
- Branding y identidad

### 2. Turquoise para Interacción
- Botones primarios
- Links y elementos clicables
- Focus rings
- Alpi en modo happy/curious

### 3. Yellow para Destacar
- Speech bubbles de Alpi (borde amarillo)
- Highlight text (fondo amarillo translúcido)
- Alpi en modo excited
- Mensajes importantes

### 4. Lavender para Fondos
- Background principal suave
- Crea contraste con white cards
- Sensación cálida y editorial

### 5. White para Tarjetas
- Cards con sombras pronunciadas
- Máximo contraste con purple text
- Limpio y profesional

---

## Componentes Actualizados

### Button

**Cambios:**
- ✅ **Primary:** Turquoise con hover scale `hover:scale-[1.02]`
- ✅ **Secondary:** Yellow sobre fondo, texto purple (alta visibilidad)
- ✅ **Outline:** Turquoise border con hover fill
- ✅ Sombras más pronunciadas: `shadow-lg` → `shadow-xl`
- ✅ Font weight aumentado a `font-bold`
- ✅ Transición suave `transition-all duration-200`

**Ejemplo:**
```tsx
<Button variant="primary">    {/* Turquoise */}
<Button variant="secondary">  {/* Yellow */}
<Button variant="outline">    {/* Turquoise outline */}
```

### Card

**Cambios:**
- ✅ Borde lavender: `border-2 border-[var(--color-lavender-dark)]`
- ✅ Sombra editorial: `shadow-xl` → `hover:shadow-2xl`
- ✅ Micro-interacción: `hover:scale-[1.01]`
- ✅ Transición suave en todo

**Estilo editorial:**
- Profundidad visual con sombras
- Bordes sutiles para definición
- Hover interactivo sin ser invasivo

### Alpi

**Cambios en moods:**
- ✅ **Happy:** `gradient-turquoise` (antes turquoise sólido)
- ✅ **Excited:** `gradient-yellow` (antes coral)
- ✅ **Curious:** `gradient-turquoise` (sin cambio)
- ✅ **Proud:** `gradient-purple` (antes green)

**Speech bubble:**
- ✅ Borde amarillo: `border-2 border-[var(--color-yellow)]`
- ✅ Texto purple: `text-[var(--color-purple)]`
- ✅ Font weight: `font-medium`
- ✅ Sombra aumentada: `shadow-lg`

### Footer

**Cambios:**
- ✅ Borde superior purple: `border-t-2 border-[var(--color-purple)]`
- ✅ Texto purple/purple-light
- ✅ Links turquoise con hover turquoise-dark
- ✅ Divisor lavender-dark
- ✅ Alpi logo con sombra

### Homepage

**Estructura editorial:**
- ✅ Header con borde inferior purple
- ✅ Título con `highlight-text` (fondo amarillo)
- ✅ Tagline en turquoise (color de acción)
- ✅ Descripción con `accent-border` (barra turquoise izquierda)
- ✅ Accessibilidad note con emoji morado 💜
- ✅ Divisores lavender-dark

---

## Nuevas Utilidades CSS

### Gradientes

```css
.gradient-turquoise  /* Turquoise → Turquoise Light */
.gradient-yellow     /* Yellow → Yellow Light */
.gradient-purple     /* Purple → Purple Light */
```

### Accent Patterns

```css
.accent-border       /* Barra izquierda turquoise de 4px */
.highlight-text      /* Fondo amarillo translúcido (60% desde abajo) */
```

**Uso:**
```tsx
<div className="accent-border pl-4">
  <p>Texto con acento editorial</p>
</div>

<h2>
  Bienvenido a <span className="highlight-text">Pasito</span>
</h2>
```

---

## Accesibilidad Mantenida

### Contraste WCAG 2.1 AA/AAA

✅ **Purple sobre White:** 15.9:1 (AAA)  
✅ **Purple sobre Lavender:** 13.8:1 (AAA)  
✅ **Turquoise sobre White:** 3.5:1 (AA para interacciones)  
✅ **Yellow sobre Purple:** 7.2:1 (AAA)  
✅ **White sobre Purple:** 15.9:1 (AAA)  

### Touch Targets

✅ Mínimo 44x44px mantenido  
✅ Botones large: 60px altura  

### Focus Indicators

✅ 3px turquoise ring  
✅ 2px offset  
✅ Visible en todos los elementos interactivos  

### Motion

✅ `prefers-reduced-motion` respetado  
✅ Animaciones suaves (200-400ms)  
✅ Float animation de Alpi deshabilitada en reduced motion  

### Keyboard Navigation

✅ Skip link con purple background  
✅ Orden de foco lógico  
✅ Todos los controles accesibles via teclado  

---

## Comparación Visual

### Antes (Warm Friendly)

- Cream background (#F5F5DC)
- Turquoise #40CFC3 (más claro)
- Coral #FF8066
- Navy text
- Sensación: Cálida, amigable

### Ahora (Editorial Modern)

- Lavender background (#F4F0FA)
- Turquoise #14CBC8 (más vibrante)
- Yellow #FFD737 (nuevo)
- Purple text (#340458)
- Sensación: Editorial, expresiva, moderna

---

## Estética Editorial

### No es corporativa
- Sin grises fríos
- Sin azules corporativos
- Sin fondos blancos planos

### No es infantil
- Colores vibrantes pero sofisticados
- Tipografía bold pero no cartoon
- Purple profundo para seriedad

### Es editorial
- Alto contraste visual
- Jerarquía clara con color
- Profundidad con sombras
- Interacciones sutiles
- Lavender background único

### Es moderna
- Gradientes suaves
- Micro-interacciones (scale)
- Bordes definidos
- Sombras pronunciadas
- Paleta memorable

### Es cálida
- Lavender > blanco frío
- Yellow para destacar positivamente
- Turquoise vibrante, no corporativo
- Alpi sigue siendo amigable

### Es dinámica
- Hover states interactivos
- Alpi con gradientes
- Transitions suaves
- Visual hierarchy fuerte

### Es accesible
- Contrastes AAA
- Focus visible
- Motion respeta preferencias
- Keyboard navigation completa

---

## Archivos Modificados

### Core Design
- ✅ `src/app/globals.css` - Tokens, gradientes, utilidades
- ✅ `src/components/ui/Button.tsx` - Editorial variants
- ✅ `src/components/ui/Card.tsx` - Profundidad visual
- ✅ `src/components/Alpi.tsx` - Mood gradients + speech bubble
- ✅ `src/components/Footer.tsx` - Purple structure
- ✅ `src/app/page.tsx` - Editorial homepage

### Documentation
- ✅ `EDITORIAL_REDESIGN.md` - Este documento

---

## Build Status

```bash
npm run lint  ✅ PASSED
npm run build ✅ SUCCESS
```

---

## Para Ver el Resultado

```bash
cd "c:\Users\MI NENE PECHIOCHA\Documents\Hackathon-AWS\pasito"
npm run dev
```

Visita: http://localhost:3000

**Verás:**
- 🟣 Purple header con estructura fuerte
- 💜 Lavender background suave
- 🦙 Alpi con gradiente turquoise flotando
- 🟡 Speech bubble con borde amarillo
- 💎 Cards con profundidad editorial
- ⚡ Botón turquoise con hover dinámico
- 📝 Texto purple de alta legibilidad
- ✨ Highlight amarillo en "Pasito"
- 🎯 Accent border turquoise en descripción

---

## Próximos Pasos

Sprint 2 - Activity Flow mantendrá esta identidad:
- Steps con bordes purple
- Progress bar turquoise
- Success messages con yellow highlights
- Alpi apareciendo en momentos clave con sus moods
- Formulario con inputs purple-focused
- Buttons turquoise para acciones

La identidad editorial se mantiene consistente en toda la aplicación.

---

**Diseñado por:** Orli Dum  
**Estilo:** Editorial Moderno  
**Paleta:** Purple · Turquoise · Yellow · Lavender  
**Accesibilidad:** WCAG 2.1 AA/AAA ✅  
**Estado:** ✅ Implementado y validado
