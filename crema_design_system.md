---
name: "Crema Design System"
description: "Modern, clean minimalism and effortless café discovery for Crema, a multi-café coffee subscription platform."
---

## Overview

Crema is a subscription-based café discovery and membership marketplace launching in Pakistan (Faisalabad, Lahore, Islamabad, Karachi). The design system pairs **modern, clean minimalism** with effortless usability: airy off-white surfaces, crisp typographic hierarchy, clean hairline borders, and high-contrast obsidian-and-amber accents that feel contemporary, fast, and uncluttered.

Every screen must communicate three core promises within seconds: **one membership**, **multiple cafés**, and **more coffee and experiences for less money**.

### Do's and Don'ts
- **Do** use Obsidian (`#18181B`) for primary CTAs, Crisp Off-White (`#FAFAFA`) and Pure White (`#FFFFFF`) for clean light surfaces, Roast Amber (`#D97736`) for membership highlights, and Emerald (`#15803D`) for active/success states.
- **Do** pair `Plus Jakarta Sans` geometric headings with `Inter` functional UI copy and `Source Code Pro` for membership IDs, OTPs, and tabular PKR figures.
- **Don't** use heavy drop shadows, excessive gradients, neon colors, or cluttered card chrome.
- **Don't** crowd mobile screens; prioritize generous whitespace, one dominant focal point per section, and clean horizontal scrolling rows.

---

## Colors

The palette anchors on crisp **Obsidian (`#18181B`)** and airy **Off-White / Pure White** surfaces with hairline `#E4E4E7` borders, accented by **Roast Amber (`#D97736`)** for membership tiers and **Emerald (`#15803D`)** for verified/active states. Dark mode shifts to deep slate (`#0F0F12`) with elevated charcoal cards (`#18181B`, `#27272A`) and crisp white text (`#FAFAFA`).

```yaml
colors:
  espresso-brown: "#18181B"
  dark-mocha: "#27272A"
  coffee-brown: "#3F3F46"
  caramel: "#D97736"
  warm-beige: "#D4D4D8"
  cream: "#F4F4F5"
  warm-white: "#FFFFFF"
  soft-ivory: "#FAFAFA"
  sage-green: "#10B981"
  muted-gold: "#E08E55"
  success: "#15803D"
  on-success: "#FFFFFF"
  error: "#DC2626"
  on-error: "#FFFFFF"
  light:
    primary: "#18181B"
    on-primary: "#FFFFFF"
    primary-container: "#F4F4F5"
    on-primary-container: "#18181B"
    secondary: "#D97736"
    on-secondary: "#18181B"
    secondary-container: "#F4F4F5"
    on-secondary-container: "#18181B"
    tertiary: "#15803D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#ECFDF5"
    on-tertiary-container: "#065F46"
    surface: "#FAFAFA"
    surface-container-low: "#FFFFFF"
    surface-container: "#F4F4F5"
    surface-container-high: "#E4E4E7"
    on-surface: "#18181B"
    on-surface-variant: "#52525B"
    outline: "#71717A"
    outline-variant: "#E4E4E7"
  dark:
    primary: "#E08E55"
    on-primary: "#18181B"
    primary-container: "#27272A"
    on-primary-container: "#FAFAFA"
    secondary: "#D4D4D8"
    on-secondary: "#18181B"
    secondary-container: "#27272A"
    on-secondary-container: "#FAFAFA"
    tertiary: "#34D399"
    on-tertiary: "#064E3B"
    tertiary-container: "#064E3B"
    on-tertiary-container: "#ECFDF5"
    surface: "#0F0F12"
    surface-container-low: "#18181B"
    surface-container: "#1F1F23"
    surface-container-high: "#27272A"
    on-surface: "#FAFAFA"
    on-surface-variant: "#A1A1AA"
    outline: "#52525B"
    outline-variant: "#27272A"
```

---

## Typography

Headlines use **Plus Jakarta Sans** for clean, modern geometric clarity. Functional UI, navigation, buttons, and body copy use **Inter** for crisp legibility at small mobile sizes. **Source Code Pro** handles membership IDs, OTP codes, and tabular PKR pricing.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
```

---

## Layout & Spacing

Mobile screens target a `390px` viewport with safe-area top/bottom insets and a strict **8-point spacing scale** (with `4px` micro-steps). Horizontal discovery lists bleed to the right edge with `20px` left page margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

---

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container`) paired with subtle `1px` warm borders (`outline-variant`) and soft espresso-tinted ambient shadows (`0 8px 24px -8px rgba(48, 32, 24, 0.08)`). Heavy drop shadows and backdrop-blur glassmorphism are avoided to preserve crisp readability.

---

## Shapes

Cards use generous **16–24px** corner radii to feel welcoming and tactile, while smaller controls (buttons, inputs, chips, badges) use **12–16px** or full pill radii.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

---

## Motion & Micro-interaction

Motion is purposeful, fast, and restrained—never slowing down repeat daily redemptions. Interactive controls respond in `120ms`; screen transitions and bottom sheets decelerate smoothly over `260ms`. Only `transform` and `opacity` are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  qr-reveal:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

---

## Voice & Content Strategy

- **Tone:** Warm, welcoming, concise, and confident—never pushy or overly technical.
- **Capitalisation:** Sentence case for headings, buttons, and navigation labels; Title Case for café names, drink names, and membership tier names (`Coffee Lover`, `Starter`, `Premium`, `Duo`).
- **Action Labels:** Use clear verb-object phrases (`Explore Cafés`, `Redeem This Drink`, `Generate QR Code`, `Continue to Payment`), never generic `Submit` or `OK`.
- **Currency & Locale:** Default currency is **PKR** formatted as `Rs. 3,999/month` with `tabular-nums`. Default country code is `+92` (Pakistan), featuring realistic cities (`Faisalabad`, `Lahore`, `Islamabad`, `Karachi`) and cafés (`Brew Lab`, `Coffee Wagera`, `Second Cup`, `Gloria Jean's`, `The Coffee Bean`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
