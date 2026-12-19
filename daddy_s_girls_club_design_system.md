---
name: "Daddy's Girls Club  -  Design System"
description: "An editorial, vibrant, and trustworthy design system for Daddy's Girls Club (associated with Girls Beyond Reach Education Foundation), balancing deep indigo authority with vibrant magenta energy and warm gold accents."
---

## Overview

Daddy's Girls Club is an initiative associated with Girls Beyond Reach Education Foundation, a Nigerian nonprofit organisation dedicated to girls' education, mentorship, scholarship support, and leadership development. The visual identity feels like a modern, youthful, and credible sibling to contemporary girls' leadership movements: expressive display typography, floating pill-shaped navigation, high-contrast section blocking (crisp white, warm off-white, soft lavender, and deep indigo), and authentic storytelling photography.

The design avoids generic NGO templates, cluttered dashboards, or excessive gradients. Every section alternates rhythm intentionally - pairing bold editorial headings with spacious grids, clean card containers, and clear, verb-led calls to action.

## Colors

The palette is anchored by the official Girls Beyond Reach Education Foundation emblem: **Deep Indigo** (`#17105C`), **Vibrant Magenta** (`#E500C8`), and **Warm Gold** (`#E9C64B`). Deep Indigo grounds hero banners, dark sections, and the footer; Vibrant Magenta drives energy in highlights, active states, and accents; Warm Gold adds optimistic warmth for badges, decorative rays, and key callouts. White (`#FFFFFF`), warm off-white (`#FFFBFF`), and soft lavender (`#F3EFFD`) keep content sections airy and legible.

For interactive buttons with white text, `light-secondary` (`#AE0098`) provides an accessible, high-contrast magenta tone while preserving `vibrant-magenta` (`#E500C8`) for decorative accents, borders, and dark-ink badges.

```yaml
colors:
  deep-indigo: "#17105C"
  vibrant-magenta: "#E500C8"
  warm-gold: "#E9C64B"
  soft-lavender: "#F3EFFD"
  soft-rose: "#FFECF5"
  warm-offwhite: "#FFFBFF"
  gold-tint: "#FFF0C8"
  indigo-tint: "#E3DFFF"
  success: "#1B6E3A"
  on-success: "#FFFFFF"
  warning: "#8F7400"
  on-warning: "#FFFFFF"
  light:
    primary: "#17105C"
    on-primary: "#FFFFFF"
    primary-container: "#E3DFFF"
    on-primary-container: "#140C59"
    secondary: "#AE0098"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFECF5"
    on-secondary-container: "#3A0031"
    tertiary: "#725C00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFF0C8"
    on-tertiary-container: "#231B00"
    surface: "#FFFFFF"
    surface-dim: "#F3EFF6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFFBFF"
    surface-container: "#F3EFFD"
    surface-container-high: "#E4E1EE"
    on-surface: "#1C1B20"
    on-surface-variant: "#474650"
    outline: "#787682"
    outline-variant: "#C8C5D2"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#C4C0FF"
    on-primary: "#140C59"
    surface: "#140C59"
    on-surface: "#F3EFFD"
    on-surface-variant: "#C8C5D2"
    outline: "#928F9C"
```

## Typography

Expressive, geometric **Plus Jakarta Sans** commands attention in display and section headings with tight tracking and confident weights (`700`-`800`), while **DM Sans** delivers warm, effortless readability across body paragraphs, navigation links, and form labels. Every heading above `32px` includes a `-mobile` counterpart for small viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 50px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The website uses a **Fixed-Max-Width Container** (`max-w-7xl`, ~1280px) on desktop with generous horizontal padding (`24px` on mobile, `48px` on desktop) and a 12-column CSS Grid for asymmetrical compositions, programme cards, and masonry-style photography galleries. Sections alternate vertical padding (`64px`-`96px`) and background polarity so each chapter of the story feels distinct without visual clutter.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is communicated primarily through **tonal surface contrast** (crisp white cards on soft lavender `#F3EFFD` or deep indigo `#17105C` sections) rather than heavy drop shadows. The floating pill navigation bar and elevated form cards use a soft, diffused indigo-tinted ambient shadow (`0 12px 32px -8px rgba(23, 16, 92, 0.12)`) and subtle `1px` `outline-variant` borders where separation is needed.

## Shapes

The system pairs **pill-shaped (`full`) navigation and action buttons** with **generously rounded (`xl` / `24px`) photographic frames and feature cards**, echoing the approachable, contemporary feel of the reference design while keeping inner nested elements stepped down (`lg` / `16px` or `md` / `12px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, warm, and restrained. Interactive buttons, navigation pills, and programme cards respond within `150ms`-`200ms` with subtle `transform` (`-translate-y-0.5` or `scale-[1.02]`) and color transitions. Gallery and section reveals decelerate smoothly (`300ms`) and respect `prefers-reduced-motion: reduce`. Never animate layout properties (`width`, `height`, `top`, `left`).

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Inspiring, warm, transparent, and grounded - never patronising or overly bureaucratic.
- **Capitalisation:** Title Case for major section headings and navigation labels; Sentence case for body copy, FAQ questions, and form labels.
- **Terminology:** Always refer to **Daddy's Girls Club** as the primary initiative, acknowledging **Girls Beyond Reach Education Foundation** accurately in the About section and footer. Present the October 2023 Angwan-Shao, Karmo, Abuja scholarship award (₦2 million total across three girls; ₦150,000 per academic session for 4-5 years) strictly as a documented historical milestone, and clearly label all unconfirmed details (founder name, team, testimonials, contact info, payment details) as placeholders pending confirmation.
- **Button labels:** Action-oriented and specific (`Support a Girl's Education`, `Send Message`, `Explore Programmes`, `Donate Now`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html`  -  `accordion-single`, `accordion-group`
- **Button** → `@components/button.html`  -  `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`  -  `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html`  -  `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html`  -  `typography-display`, `typography-body`, `typography-label`
