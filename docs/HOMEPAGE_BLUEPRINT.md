# Tagbilaran City Tourism Platform — Part 1: Homepage Architecture Blueprint

> **Standard:** UNESCO-level digital tourism · **Vibe:** Immersive storytelling (sandugo.vercel.app energy) · **Brand:** City of Peace and Friendship × forward-looking creative tech

---

## 0. Information Architecture (Homepage Flow)

```
┌─────────────────────────────────────────────────────────────────┐
│  Sticky SiteNav (transparent → glass on scroll)                 │
├─────────────────────────────────────────────────────────────────┤
│  HERO — Full-bleed media + gradient/glass overlay               │
│         Headline · Subcopy · Primary CTA · Scroll indicator     │
│         [LiveWeatherWidget — fixed corner utility]              │
├─────────────────────────────────────────────────────────────────┤
│  WIDGETS STRIP — Creative City Pulse (featured card)            │
├─────────────────────────────────────────────────────────────────┤
│  BENTO — Heritage & Tech Infographic Grid (6–8 cells)           │
├─────────────────────────────────────────────────────────────────┤
│  (Future Part 2+) Destinations · Events · Footer                │
└─────────────────────────────────────────────────────────────────┘
```

**Grid system (CMO StratCom alignment):** 12-column fluid grid, `max-w-[1440px]`, gutters `clamp(1rem, 4vw, 2.5rem)`, section rhythm `py-section` (96–128px desktop / 64px mobile).

---

## 1. Design System & Tokens

### 1.1 Brand narrative → color semantics

| Token role | Semantic | Hex (light) | Usage |
|------------|----------|-------------|--------|
| `peace-500` | Trust, calm, Bohol sea | `#0E7C86` | Primary actions, links, map accents |
| `peace-700` | Deep water | `#0A5C64` | Hover states, dark-mode primary |
| `peace-50` | Morning mist | `#E8F5F6` | Soft backgrounds, cards |
| `friendship-500` | Warmth, Sandugo blood compact | `#C9922E` | Accents, badges, festival highlights |
| `friendship-400` | Sunlit gold | `#E4B04A` | Gradients, icon fills |
| `friendship-50` | Candlelight | `#FBF5E8` | Warm section washes |
| `ink-950` | Premium dark | `#0A0F14` | Hero overlays, dark sections |
| `ink-800` | Charcoal | `#151D26` | Nav glass tint base |
| `surface-0` | Crisp white | `#FAFBFC` | Page canvas |
| `surface-100` | Elevated card | `#FFFFFF` | Cards on tinted sections |
| `neutral-*` | Editorial grays | Slate scale | Body, borders, disabled |

**Gradient signatures:**
- **Hero veil:** `linear-gradient(180deg, rgba(10,15,20,0.35) 0%, rgba(10,15,20,0.75) 55%, rgba(10,15,20,0.92) 100%)`
- **Friendship glow (accent):** `radial-gradient(ellipse 80% 50% at 70% 0%, rgba(201,146,46,0.18), transparent)`
- **Peace horizon:** `radial-gradient(ellipse 60% 40% at 20% 100%, rgba(14,124,134,0.22), transparent)`

### 1.2 Typography pair (sans-serif, global heritage × innovation)

| Role | Family | Weight range | Tracking | Use |
|------|--------|--------------|----------|-----|
| **Display / Editorial** | [Syne](https://fonts.google.com/specimen/Syne) | 600–800 | `-0.02em` | H1–H2, hero, section titles |
| **UI / Body** | [Manrope](https://fonts.google.com/specimen/Manrope) | 400–700 | `0` / `0.01em` caps | Nav, buttons, widgets, paragraphs |

**Type scale (fluid, `clamp`):**

| Step | CSS variable | Desktop approx | Mobile approx |
|------|--------------|----------------|---------------|
| `display-xl` | `--text-display-xl` | 4.5rem / 1.05 | 2.75rem |
| `display-lg` | `--text-display-lg` | 3rem | 2rem |
| `heading-md` | `--text-heading-md` | 1.5rem | 1.25rem |
| `body-lg` | `--text-body-lg` | 1.125rem | 1rem |
| `body-sm` | `--text-body-sm` | 0.875rem | 0.8125rem |
| `label` | `--text-label` | 0.75rem | 0.6875rem |

### 1.3 Spacing, radius, elevation, motion

```css
/* Spacing — 4px base */
--space-1: 0.25rem … --space-24: 6rem
--section-y: clamp(4rem, 8vw, 8rem)

/* Radius */
--radius-sm: 0.5rem
--radius-md: 1rem
--radius-lg: 1.5rem
--radius-glass: 1.25rem

/* Shadows */
--shadow-card: 0 4px 24px -4px rgba(10, 15, 20, 0.08)
--shadow-glass: 0 8px 32px rgba(10, 15, 20, 0.12)

/* Motion (respect prefers-reduced-motion) */
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)
--duration-fast: 200ms
--duration-normal: 400ms
--duration-slow: 800ms
--stagger-children: 80ms
```

### 1.4 Accessibility & branding guardrails

- **Contrast:** Body text ≥ 4.5:1 on `surface-0`; hero headlines on dark veil ≥ 7:1.
- **Focus:** `2px` offset ring `peace-500` — never remove outlines.
- **Touch targets:** Minimum 44×44px for nav and widget controls.
- **Locale:** `lang="en-PH"` with hooks for Cebuano/Boholano strings via i18n keys (e.g. `hero.title`, `hero.title_ceb`).
- **Official marks:** Reserve header zone for CMO StratCom lockup; do not distort seal aspect ratio.

---

## 2. Hero Section — "The Gateway of Friendship"

### 2.1 Visual composition

| Layer | Z-index | Description |
|-------|---------|-------------|
| Media | 0 | Full-viewport `video` (muted, loop, poster fallback) or `picture` with WebP/AVIF |
| Gradient veil | 1 | Dual-tone peace + ink vertical gradient (see §1.1) |
| Friendship glow | 2 | Subtle top-right radial amber wash |
| Content | 10 | Headline, subcopy, CTAs, scroll indicator |
| Nav | 50 | Sticky, transparent → `backdrop-blur-xl` + `bg-ink-950/70` after 80px scroll |
| Weather widget | 60 | Fixed top-right below nav safe-area |

### 2.2 Copy architecture (localized + global)

- **H1:** `Tagbilaran: Where Heritage Meets Tomorrow`
- **Sub:** `City of Peace and Friendship — your gateway to Bohol's stories, seas, and creative spirit.`
- **Primary CTA:** `Explore the City` → `/destinations`
- **Secondary CTA:** `Sandugo & Culture` → `/heritage` (ghost button, friendship border)

### 2.3 Motion spec (Framer Motion)

| Element | Initial | Animate (on mount) | Scroll |
|---------|---------|-------------------|--------|
| Eyebrow label | `opacity: 0, y: 12` | fade + rise, delay 0.2s | — |
| H1 | `opacity: 0, y: 24` | fade + rise, delay 0.35s | optional parallax `y: scroll * 0.15` |
| Subcopy | `opacity: 0` | fade, delay 0.5s | — |
| CTAs | `opacity: 0, y: 16` | stagger 0.1s, delay 0.65s | — |
| Scroll indicator | `opacity: 0` | pulse loop after 1.2s | hide after `scrollY > 120` |

**Nav transition:** `background-color` and `backdrop-filter` over 300ms `--ease-out-expo`; logo scale `0.98 → 1` on scroll state change.

### 2.4 Media requirements

- **Video:** 1920×1080, H.264 + WebM, ≤ 8MB, 24fps; subject: drone city hall / waterfront / Sandugo reenactment B-roll.
- **Poster:** High-res still, `object-cover`, `min-height: 100dvh`.
- **Performance:** `loading="eager"` for hero only; `prefers-reduced-motion` → static poster.

---

## 3. Reusable Widgets — UI/UX Specifications

### 3.1 Creative City Pulse Widget

**Purpose:** UNESCO Creative City narrative — live cultural pulse.

| Property | Spec |
|----------|------|
| Layout | Horizontal card, `min-h-[140px]`, icon rail left + content + micro chart right |
| Data | `events[]` — title, date, category badge; optional `liveCount` for "happening now" |
| States | Loading skeleton (shimmer), empty ("No events this week"), error (retry) |
| Interaction | Whole card hover: `scale(1.01)`, shadow lift; category pills use `friendship-500` |
| Animation | Pulse dot on live events (`scale` keyframe 2s infinite); list stagger on reveal |
| A11y | `role="region"` `aria-label="Creative City cultural pulse"`; live region for updates |

### 3.2 Heritage & Tech Infographic Grid (Bento)

**Purpose:** Split storytelling — landmarks vs innovation.

| Cell type | Aspect | Content |
|-----------|--------|---------|
| `heritage-lg` | 2×2 | Blood Compact / City Hall — large imagery + stat |
| `heritage-sm` | 1×1 | Church, plaza icons + year |
| `tech-lg` | 2×1 | Smart city / digital services banner |
| `tech-sm` | 1×1 | Startup, transport, e-gov icons |
| `stat` | 1×1 | Big number + label (e.g. "400+ years of friendship") |

**Grid CSS:** `grid-template-columns: repeat(4, 1fr)` desktop; `repeat(2, 1fr)` tablet; stack mobile.

**Interaction:** Hover — image `scale(1.05)` inside `overflow-hidden`; border gradient shift peace → friendship; `cursor-pointer` → detail modal (Part 2).

### 3.3 Live Weather / Time Widget

**Purpose:** Utility — localized Tagbilaran conditions.

| Property | Spec |
|----------|------|
| Position | `fixed` / `absolute` top-right, below nav (`top: 5.5rem`, `right: 1.5rem`) |
| Size | Compact `~200px` width, glass card |
| Data | Open-Meteo or PAGASA proxy; `Asia/Manila` clock |
| Icons | Custom SVG — sun, cloud, rain, partly cloudy (1.5px stroke, rounded caps) |
| Motion | Temperature crossfade on update; icon subtle rotate on hover |
| A11y | `aria-live="polite"` for temp; don't rely on color alone for conditions |

---

## 4. UX & Micro-interaction Guidelines

### 4.1 Buttons

| Variant | Default | Hover | Active | Focus |
|---------|---------|-------|--------|-------|
| Primary (peace) | `bg-peace-500 text-white` | `scale(1.02)`, `bg-peace-600`, shadow | `scale(0.98)` | ring |
| Ghost (friendship) | `border friendship-500/40` | `border-friendship-500`, `bg-friendship-50/10` | — | ring |
| Magnetic (optional) | — | cursor-attract `translate` ≤ 8px via spring physics | — | — |

### 4.2 Page & section transitions

- Route changes: fade `opacity` 0→1, 400ms (View Transitions API when supported).
- Section enter (viewport): `whileInView` once, `margin: -80px`, stagger children 80ms.

### 4.3 Lazy loading

- Below-fold images: `loading="lazy"`, blurred LQIP `background-image` placeholder.
- Skeleton: `animate-pulse` on `neutral-200` bars, respect reduced motion → static gray.

### 4.4 Scroll behavior

- `scroll-behavior: smooth` on `html` (honor reduced motion).
- Optional Lenis smooth scroll (Part 2) — not required for Part 1.

---

## 5. React Component Tree

```
App
└── HomePage
    ├── SiteNav
    ├── HeroSection
    │   ├── HeroMedia
    │   ├── HeroContent
    │   └── ScrollIndicator
    ├── LiveWeatherWidget (portal or fixed)
    ├── WidgetsSection
    │   └── CreativeCityPulse
    └── HeritageTechGrid
```

**File map:** See `src/` — tokens in `src/design/tokens.ts`, motion presets in `src/lib/motion.ts`.

---

## 6. Implementation checklist (Part 1)

- [x] Design tokens → CSS variables + Tailwind extend
- [x] Semantic HTML5 landmarks (`header`, `main`, `section`, `nav`)
- [x] Hero with glass overlay + motion
- [x] Three homepage widgets (static demo data; API-ready props)
- [ ] Connect weather API + CMS for events (Part 2)
- [ ] i18n (EN / Cebuano)
- [ ] Official CMO logo assets

---

## 7. Visual reference alignment (sandugo.vercel.app)

| Pattern | Application on Tagbilaran homepage |
|---------|-----------------------------------|
| Full-bleed hero | `100dvh` media + cinematic gradient |
| Minimal chrome | Thin nav, few links, no clutter |
| Scroll storytelling | Section fade-ins, parallax hint on hero |
| Data-forward cards | Pulse + bento widgets as "living" UI |
| Premium whitespace | Generous `section-y`, restrained copy |
| Cultural color pops | Friendship gold accents on neutral canvas |

---

*Document version: 1.0 · Part 1 Brand Identity & Homepage · Tagbilaran City Tourism Web Platform*
