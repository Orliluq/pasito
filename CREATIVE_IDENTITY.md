# Pasito — Creative Identity by Orli Dum

## Overview

Pasito no es un template genérico de SaaS. Es un proyecto original con identidad creativa personal que refleja la visión de su creadora.

---

## Developer Identity

**Creado por:** Orli Dum  
**LinkedIn:** https://www.linkedin.com/in/orlibetdungonzalez/  
**Filosofía:** "Code with heart — Create with soul."

---

## Visual Identity Updates

### Color Palette (Refined)

| Color | Hex | Usage | Update |
|-------|-----|-------|--------|
| **Warm Cream** | `#F5F5DC` | Background | ✅ Updated from #FFF8F0 |
| **Turquoise** | `#40CFC3` | Primary actions | ✅ Updated from #06B6D4 |
| **Coral** | `#FF8066` | Accent, secondary | ✅ Updated from #FB7185 |
| **Soft Green** | `#7ED957` | Success, progress | ✅ NEW |
| **Navy** | `#1E293B` | Text (unchanged) | ✓ |

**Design rationale:**
- Warmer cream creates a cozier, more inviting background
- Brighter turquoise feels more modern and energetic
- Coral is more vibrant and friendly
- Green specifically for positive progress feedback

### Typography

- **Font:** Inter (Google Fonts)
- **Base size:** 18px (large, readable)
- **Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Line height:** 1.6 (relaxed, comfortable)

---

## Alpi — The Alpaca Companion

### Philosophy

Alpi no es solo una mascota decorativa. Es el pequeño compañero que aparece en momentos importantes:

✅ **Cuando comienza el recorrido** - Da la bienvenida  
✅ **Cuando alguien completa un paso** - Celebra el logro  
✅ **Cuando necesita ayuda** - Ofrece ánimo  

### Component API

```tsx
import { Alpi, AlpiWelcome, AlpiSuccess, AlpiEncouragement } from '@/components/Alpi';

// General use
<Alpi 
  size="lg"           // sm | md | lg | xl
  mood="happy"        // happy | excited | curious | proud
  animate={true}      // Gentle floating animation
  message="¡Hola!"    // Optional speech bubble
/>

// Pre-configured variants
<AlpiWelcome />         // Welcome screen
<AlpiSuccess />         // Step completion
<AlpiEncouragement />   // Help/support
```

### Moods & Colors

| Mood | Gradient | When to use |
|------|----------|-------------|
| **Happy** | Turquoise | Welcome, general guidance |
| **Excited** | Coral | Starting activities |
| **Curious** | Turquoise | Questions, help |
| **Proud** | Green | Success, completion |

### Accessibility

- ✅ `role="img"` with descriptive `aria-label`
- ✅ Optional message has `role="status"` and `aria-live="polite"`
- ✅ Animation respects `prefers-reduced-motion`
- ✅ Decorative emoji has `aria-hidden="true"` when no message

---

## Motion & Animations

### Principles

1. **Accessibility first** - All animations respect `prefers-reduced-motion`
2. **Meaningful, not decorative** - Animations guide attention, not distract
3. **Subtle and smooth** - 200-400ms transitions, gentle easing
4. **Never block interaction** - Animations don't prevent user input

### Implemented Animations

**Float animation (Alpi)**
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
/* Duration: 3s, infinite loop */
```

**Fade in (Cards)**
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
/* Duration: 400ms, ease-out */
```

**Slide in (Steps)**
```css
@keyframes slideIn {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}
/* Duration: 350ms, ease-out */
```

### Usage

```tsx
// Apply fade-in to cards
<Card className="fade-in">...</Card>

// Alpi floats automatically
<Alpi animate={true} />

// Step transitions
<div className="slide-in">Step content</div>
```

---

## Component Enhancements

### Button

**Updates:**
- ✅ Added `shadow-md` and `hover:shadow-lg` for depth
- ✅ Smooth transitions (200ms)
- ✅ Updated colors to new palette

**Example:**
```tsx
<Button variant="primary" size="lg">
  Comenzar recorrido
</Button>
```

### Card

**Updates:**
- ✅ Increased shadow: `shadow-lg` with `hover:shadow-xl`
- ✅ Smooth transition on hover
- ✅ Maintains rounded corners and white background

**Example:**
```tsx
<Card className="text-center fade-in">
  <AlpiWelcome />
  <h2>Bienvenido a Pasito</h2>
</Card>
```

### Footer

**New component** reflecting Orli's identity:

```tsx
import { Footer } from '@/components/Footer';

<Footer />
```

**Contains:**
- Pasito branding with mini Alpi
- Developer credit: "Desarrollado por Orli Dum" (linked to LinkedIn)
- Tagline: "Code with heart — Create with soul."
- Copyright: "© 2026 Pasito. Todos los derechos reservados."
- Context: "Hackathon AWS desde Cero · Código Facilito"

---

## Product Personality

### Copy Tone

**Warm, simple, encouraging Spanish**

✅ **Good examples:**
- "¡Vamos pasito a pasito!"
- "¡Muy bien! Has completado este paso."
- "No te preocupes, vamos juntos."
- "Aquí te explicamos qué necesitas."

❌ **Avoid:**
- Childish language
- Technical jargon
- Corporate speak
- Overly formal tone

### Target Experience

**Una persona mayor entra a Pasito y no siente que está intentando descifrar otra página web complicada. Siente que alguien pensó en ella.**

This means:
- Clear, simple language
- Large, readable text (18px base)
- Generous spacing and touch targets (44px min)
- Warm colors and friendly companion
- No overwhelming visual clutter
- Respectful, not patronizing

---

## "Mi camino Pasito" — Navigation System

### Concept (To be implemented in Sprint 2)

An interactive visual roadmap that helps users always understand:
- 📍 **Where they are** - Current step highlighted
- ✅ **What they completed** - Green checkmarks, Alpi celebrates
- 🔜 **What comes next** - Upcoming step preview
- 📊 **Progress remaining** - Visual progress bar

### Design Options (TBD)

1. **Horizontal roadmap** - Desktop-friendly, steps in a row
2. **Vertical roadmap** - Mobile-friendly, scrollable
3. **Step cards** - Interactive, clickable (with restrictions)
4. **Progress bar** - Simple, always visible

**Requirements:**
- Must work with keyboard navigation
- Screen reader announces progress changes
- Clear visual indicators (not just color)
- No automatic carousels that can't be paused

---

## Gradients

### Available Classes

```css
.gradient-turquoise
.gradient-coral
.gradient-green
```

**Usage:**
```tsx
<div className="gradient-turquoise rounded-full">
  Turquoise gradient background
</div>
```

**Applied to:**
- Alpi backgrounds (mood-based)
- Future: buttons, badges, progress indicators

---

## Accessibility Commitments

✅ **Keyboard navigation** - All interactions accessible via Tab/Enter/Space  
✅ **Screen reader support** - Proper ARIA labels and live regions  
✅ **High contrast** - Navy text on cream/white exceeds WCAG AAA  
✅ **Large touch targets** - 44x44px minimum  
✅ **Focus indicators** - 3px turquoise ring, always visible  
✅ **Motion respect** - `prefers-reduced-motion` honored  
✅ **Zoom support** - Up to 500% without loss of functionality  
✅ **Spanish language** - Proper `lang="es"` attribute  

---

## Files Created/Modified

### New Files
- ✅ `src/components/Alpi.tsx` - Alpaca companion component
- ✅ `src/components/Footer.tsx` - Footer with Orli's identity
- ✅ `CREATIVE_IDENTITY.md` - This document

### Modified Files
- ✅ `src/app/globals.css` - Updated color palette, animations, gradients
- ✅ `src/app/page.tsx` - Integrated Alpi and Footer
- ✅ `src/components/ui/Button.tsx` - Enhanced shadows and transitions
- ✅ `src/components/ui/Card.tsx` - Enhanced shadows and hover effects

---

## Next Steps

### Sprint 2 - "Mi camino Pasito" (Activity Flow)

1. **Create activity page** (`/activity`)
2. **Implement step system** with visual progress
3. **Add Alpi moments:**
   - Start of journey (excited)
   - After each step (proud)
   - On form page (curious/helpful)
4. **Build progress roadmap** (horizontal or vertical)
5. **Demo form** with clear fictional labeling
6. **Completion screen** with AlpiSuccess

### Future Enhancements

- 🎨 Custom Alpi SVG illustration (replace emoji)
- 🎵 Optional sound effects (respecting audio preferences)
- 🌈 More gradient combinations
- 📱 Enhanced mobile gestures (swipe between steps)
- 🌙 Optional dark mode toggle

---

## Philosophy

> "Que una persona mayor entre a Pasito y no sienta que está intentando descifrar otra página web complicada. Que sienta que alguien pensó en ella."

This isn't just about accessibility checkboxes. It's about **human-centered design** where:
- Every color choice considers contrast
- Every animation can be disabled
- Every interaction has multiple input methods
- Every word is chosen for clarity
- Every element serves a purpose

**Pasito is code with heart. Created with soul.**

---

**Version:** Creative Identity v1.0  
**Author:** Orli Dum  
**Date:** 2026-12-13  
**Status:** Foundational identity complete, ready for activity flow
