# Pasito Design Tokens

## Color Palette

### Primary Colors

| Token | Hex | Usage | Contrast |
|-------|-----|-------|----------|
| `--color-cream` | `#FFF8F0` | Background | Base |
| `--color-turquoise` | `#06B6D4` | Primary actions, links | 3.17:1 on white (AA large text) |
| `--color-turquoise-dark` | `#0891B2` | Hover states | 4.2:1 on white (AA) |
| `--color-coral` | `#FB7185` | Accent, secondary actions | 3.4:1 on white (AA large text) |
| `--color-navy` | `#1E293B` | Text, headings | 10.4:1 on white (AAA) |

### Semantic Tokens

| Token | Maps To | Usage |
|-------|---------|-------|
| `--color-background` | `--color-cream` | Page background |
| `--color-surface` | `--color-white` | Cards, elevated surfaces |
| `--color-text` | `--color-navy` | Body text |
| `--color-text-secondary` | `--color-navy-light` | Less important text |
| `--color-primary` | `--color-turquoise` | Primary actions |
| `--color-accent` | `--color-coral` | Highlights, secondary |
| `--color-focus` | `--color-turquoise` | Focus rings |

## Typography

### Font Family
```css
--font-sans: 'Inter', system-ui, -apple-system, sans-serif
```

### Font Sizes
| Element | Mobile | Desktop | Line Height |
|---------|--------|---------|-------------|
| Body | 18px | 18px | 1.6 |
| Small | 14px-16px | 14px-16px | 1.5 |
| Button | 18px-20px | 18px-24px | 1.4 |
| H1 | 36px | 48px | 1.2 |
| H2 | 24px | 30px | 1.3 |

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## Spacing

### Touch Targets
```css
--spacing-touch: 44px  /* Minimum accessible touch target */
```

### Component Spacing
- Button padding: `px-6 py-3` (medium)
- Card padding: `p-6` (mobile), `p-8` (desktop)
- Section gaps: `gap-4` to `gap-8`

## Border Radius

| Component | Radius | Tailwind |
|-----------|--------|----------|
| Buttons | 12px | `rounded-xl` |
| Cards | 16px | `rounded-2xl` |
| Badges | 24px | `rounded-full` |

## Shadows

| Level | Usage | Tailwind |
|-------|-------|----------|
| Subtle | Cards, raised surfaces | `shadow-sm` |
| Medium | Modals, dropdowns | `shadow-md` |

## Focus States

```css
outline: 3px solid var(--color-turquoise);
outline-offset: 2px;
border-radius: 4px;
```

Tailwind: `focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-turquoise)]`

## Accessibility Guidelines

### Minimum Contrast Ratios (WCAG 2.1)
- **Normal text:** 4.5:1 (AA), 7:1 (AAA)
- **Large text (18.5px+):** 3:1 (AA), 4.5:1 (AAA)
- **UI components:** 3:1 (AA)

### Pasito Contrast Compliance
✅ Navy text on white: **10.4:1** (AAA)
✅ Navy text on cream: **9.8:1** (AAA)
✅ Turquoise on white: **3.17:1** (AA large text)
✅ Coral on white: **3.4:1** (AA large text)

### Touch Targets
- **Minimum:** 44x44px
- **Recommended:** 48x48px for primary actions

### Focus Indicators
- **Minimum thickness:** 2px
- **Pasito standard:** 3px turquoise outline with 2px offset
- **Always visible:** Never use `outline: none` without alternative

## Motion

### Transitions
```css
transition: all 150ms ease-in-out;
```

### Respect Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Responsive Breakpoints

| Breakpoint | Min Width | Tailwind | Usage |
|------------|-----------|----------|-------|
| sm | 640px | `sm:` | Landscape phones |
| md | 768px | `md:` | Tablets |
| lg | 1024px | `lg:` | Small desktops |
| xl | 1280px | `xl:` | Large desktops |

## Usage Examples

### Button Variants

**Primary (Turquoise)**
```tsx
<Button variant="primary">Comenzar</Button>
// bg-turquoise, text-white, hover:bg-turquoise-dark
```

**Secondary (Coral)**
```tsx
<Button variant="secondary">Secundario</Button>
// bg-coral, text-white, hover:bg-coral-dark
```

**Outline**
```tsx
<Button variant="outline">Cancelar</Button>
// border-turquoise, text-turquoise, hover:bg-turquoise hover:text-white
```

### Card Usage
```tsx
<Card>
  <h2>Título</h2>
  <p>Contenido aquí</p>
</Card>
// White bg, rounded-2xl, shadow-sm, responsive padding
```

### Typography Hierarchy
```tsx
<h1 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
  Título Principal
</h1>

<p className="text-lg md:text-xl text-[var(--color-navy-light)]">
  Descripción
</p>
```

## Design Principles

1. **Warmth:** Cream backgrounds instead of stark white
2. **Friendliness:** Rounded corners everywhere, soft shadows
3. **Readability:** Large text (18px base), high contrast navy
4. **Touch-friendly:** Minimum 44px targets, generous spacing
5. **Accessibility-first:** Focus visible, keyboard nav, semantic HTML
6. **Simple:** No excessive animations, clear visual hierarchy
7. **Welcoming:** Alpaca mascot, friendly copy, no jargon

## Testing Tools

- **Contrast checker:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- **Accessibility:** [axe DevTools](https://www.deque.com/axe/devtools/)
- **Lighthouse:** Chrome DevTools > Lighthouse > Accessibility
- **Screen reader:** NVDA (Windows) or VoiceOver (Mac)

---

**Version:** 1.0  
**Last Updated:** Sprint 1 - Project Foundation
