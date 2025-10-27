# CareerZo Brand Guidelines

## Overview
A warm, memorable logo system for **CareerZo** — an AI career companion for people of all ages and backgrounds. The design conveys **direction, progress, and support** with a human coach approach rather than a tech gadget feel.

---

## Brand Story

**Who we are:** A friendly AI career companion that organizes job searches, gives insights, and boosts confidence.

**Values:** Inclusive, encouraging, practical, optimistic, privacy-first.

**Metaphors:** *Path → Progress → Offer.* Compass for direction; "Zo" as a friendly helper.

---

## Logo System

### Primary Components

1. **"Zo" Icon Mark**
   - Letter "Z" with softened terminals (optical rounding)
   - Letter "o" doubles as compass/wayfinding dot
   - Inner path: gentle up-right curve with arrow indicator at 1-2 o'clock (progress metaphor)
   - Can be used as standalone app icon, favicon, or chat bubble

2. **Wordmark: "CareerZo"**
   - "Career" in solid Ink 900 (#111827)
   - "Zo" with accent gradient (Plum → Magenta → Peach)
   - Typography: DM Sans Medium (Career) / DM Sans Semibold (Zo)
   - Fallbacks: Inter, Poppins, sans-serif

### Variants Available

1. **Horizontal Lockup** - Icon + wordmark side by side
2. **Horizontal with Tagline** - Icon + wordmark + tagline below
3. **Stacked** - Icon above, wordmark centered below
4. **Icon Only** - "Zo" mark for app icons, favicons, chat bubbles
5. **Monochrome Set** - Light and dark versions for print/emboss

---

## Color System

### Primary Gradient (Warm, Accessible)
```
Plum:    #8B5CF6  (Start)
Magenta: #D946EF  (Mid - 50%)
Peach:   #F59E0B  (End)
Angle: 35° diagonal
```

### Ink / Neutral
```
Ink 900: #111827  (Primary text, monochrome logos)
Ink 700: #374151  (Secondary text)
```

### Support Tints (UI Backgrounds)
```
Lavender 50: #F5F3FF
Blush 50:    #FFF1F2
Sky 50:      #F0F9FF
```

### Accessibility
- Minimum contrast ratio: 4.5:1
- Gradient only on "Zo" or icon, never on "Career"
- High-contrast variant (Plum → Magenta only) for small sizes

---

## Typography

### Primary: DM Sans
- **Wordmark weights:** Medium (500) for "Career", Semibold (600) for "Zo"
- **Tracking:** 0 to +1px; slightly tighten kerning between "rZ"
- **Fallbacks:** Inter, Poppins (for French accents), Noto Sans

### Secondary: Inter
- **Usage:** UI elements, taglines, body copy
- **Weights:** Regular (400), Medium (500)

### Taglines
- **EN:** "Your AI Career Companion"
- **FR:** "Votre compagnon de carrière IA"

---

## Spacing & Sizes

### Clearspace
- **Safe area:** 0.5x around all sides (where x = height of lowercase "e")

### Minimum Sizes
- **Wordmark:** 120px width (screen)
- **Icon:** 24px minimum, 16px for favicon
- **Marketing:** 256px+ for high-quality renders

### Size Variants
- **XS:** 24px icon, 16px wordmark height
- **SM:** 32px icon, 20px wordmark height
- **MD:** 40px icon, 24px wordmark height
- **LG:** 56px icon, 32px wordmark height
- **XL:** 80px icon, 48px wordmark height

---

## Usage Guidelines

### ✅ Do
- Use gradient only on "Zo" or the icon, keep "Career" solid
- Maintain minimum clearspace of 0.5x
- Use monochrome variants on complex backgrounds
- Ensure 4.5:1 contrast ratio for accessibility
- Use high-contrast gradient variant for small sizes

### ❌ Don't
- Don't apply heavy glow, noisy textures, or neon-AI sparkles
- Don't stretch, distort, or rotate the logo
- Don't place gradient text on gradient backgrounds without contrast layer
- Don't add spark particles, robo-stars, or "AI chip" motifs
- Don't letter-space widely or use tight tracking

---

## Motion Guidelines (Optional)

### Micro-interactions
- **Intro:** 300–400ms ease-out, compass arrow rotates +8° then settles
- **Hover:** Gentle gradient shift (±10°), scale 1.02, drop shadow (y=4, blur=8, 12% opacity)
- **Click:** Scale 0.98 then spring to 1.00 (180ms)

---

## Component Usage

### React Component
```tsx
import CareerZoLogo, { ZoIconOnly } from './components/CareerZoLogo';

// Horizontal lockup
<CareerZoLogo variant="horizontal" size="md" lang="en" />

// With tagline
<CareerZoLogo variant="horizontal" size="lg" showTagline lang="fr" />

// Stacked
<CareerZoLogo variant="stacked" size="md" showTagline lang="en" />

// Icon only
<CareerZoLogo variant="icon-only" size="sm" />
<ZoIconOnly size={64} />

// Monochrome
<CareerZoLogo variant="horizontal" size="md" monochrome theme="dark" />
```

### Props
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
- `variant`: 'horizontal' | 'stacked' | 'icon-only'
- `showTagline`: boolean (default: false)
- `lang`: 'en' | 'fr' (default: 'en')
- `monochrome`: boolean (default: false)
- `theme`: 'light' | 'dark' (default: 'light')

---

## Files & Exports

### Component Files
- `/components/CareerZoLogo.tsx` - Main logo component with all variants
- `/components/BrandShowcase.tsx` - Interactive brand guidelines showcase

### Viewing the Brand Guidelines
Navigate to the "Brand" page in the app to see:
- All logo variants (horizontal, stacked, icon-only, monochrome)
- Complete color system with hex values
- Typography examples
- Usage do's and don'ts
- Spacing and size demonstrations
- Interactive size comparisons

---

## Inclusive Design Notes

- The mark feels welcoming across ages & backgrounds
- Softer geometry and warm accent hues (no aggressive metallics or cyber motifs)
- Avoids age-coded or tech-elitist visual cues
- French accents render crisply in all exports
- Accessible contrast ratios for light and dark modes

---

## Sample Usage Contexts

### App Icon (1024px)
- Rounded square with R=20% of size
- "Zo" mark on gradient background or solid color
- Minimum 256px for marketing assets

### Favicon (16px/32px)
- Icon-only variant
- High-contrast gradient for clarity
- Clean edges, no excessive detail

### Website Header
- Horizontal lockup, MD or LG size
- Clickable logo returns to home/onboarding

### Loading States
- Icon-only with subtle rotation animation
- Compass arrow rotates to indicate progress

### Chat/AI Assistant
- Icon-only in chat bubbles
- SM size (32px) for message headers

---

## Brand Personality

**Tone:** Empowering, encouraging, non-technical — "You belong here"

**Voice:** Warm, optimistic, supportive — like a trusted career coach

**Visual Style:** Clean, modern, approachable — not cold or corporate

---

© 2025 CareerZo Labs | All Rights Reserved
