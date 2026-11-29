---
name: Matthew Tan — Portfolio
description: Living Storybook × Interactive Engineering Showcase portfolio where the craft, interactive workflow previews, and engineering notes carry the proof.
colors:
  paper: "#f5ecdc"
  paper-lifted: "#fbf6eb"
  rail: "#eadcc4"
  ink: "#262019"
  muted: "#655847"
  ochre: "#c69346"
  ochre-soft: "#e9d4aa"
  olive: "#6c7249"
  olive-tint: "#ecefe2"
  dusk: "#18323f"
  dusk-elevated: "#214252"
  dusk-muted: "#c8bca8"
  sky: "#2c647d"
  sky-blend: "#3d7d98"
  haze: "#1f4c61"
  cream: "#f8f1e3"
  status-ok: "#266b47"
  status-ok-bg: "#dff1e6"
  status-ok-dark: "#7de0ab"
  status-warn: "#9a520c"
  status-warn-bg: "#f9ead2"
  status-warn-dark: "#f2be72"
  status-err: "#b43939"
  status-err-dark: "#f28b82"
typography:
  hero:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 15vw, 4.25rem)"
    fontWeight: 600
    fontStretch: "80%"
    lineHeight: 0.84
    letterSpacing: "-0.028em"
  hero-desktop:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(5.25rem, 8.6vw, 7.75rem)"
    fontWeight: 600
    fontStretch: "80%"
    lineHeight: 0.86
    letterSpacing: "-0.028em"
  h2:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.65rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  h3:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  body-large:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  ui:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  metadata:
    fontFamily: "Onest / Courier Prime"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Onest / Courier Prime"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.14em"
  whisper:
    fontFamily: "La Belle Aurore, Georgia, serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.01em"
    color: "cream at 94%"
  wordmark:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  wordmark-small:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  work-edge: "28px"
  plate: "16px"
  pill: "9999px"
spacing:
  gutter-mobile: "1.5rem"
  gutter-desktop: "1.75rem"
  section-mobile: "4rem / 6rem"
  section-desktop: "6rem / 8rem"
  hero-block: "54rem"
  whisper-block: "32rem"
  whisper-block-desktop: "22rem"
  measure-copy: "48ch"
  measure-contact: "13ch"
components:
  shell:
    maxWidth: "1240px"
    padding: "0 1.5rem, 0 1.75rem from 1024px"
  site-header:
    heroLayer: "absolute inset-x-0 top-0 z-30 over sky; cream wordmark + frosted dusk/25 nav capsule"
    floatingDock: "fixed inset-x-0 top-0 z-40; max-w-2xl paper-lifted/92 capsule with border-ink/12 & backdrop-blur-md"
  wordmark:
    typography: "{typography.wordmark}"
    dotColor: "{colors.ochre}"
  hero:
    illustration: "2752×1536 shipped webp + desktop 15s seamless video loop"
    mobileFeather: "top 6rem gradient from sky via sky/75 to transparent"
    scrimDesktop: "top dusk/35; left haze/55 → sky/25 → sky/0"
    textBlock: "54rem"
  work-edge:
    backgroundColor: "{colors.paper} with .studio-canvas 24px dot-grid"
    roundedTop: "{rounded.work-edge}"
    overlap: "-mt-6 (-1.5rem)"
  work-grid:
    layout: "asymmetric 12-column grid (Wassist full-width paper-lifted, TechGadget dusk + Rentara olive-tint side-by-side)"
  toolkit-index:
    backgroundColor: "{colors.rail}"
    border: "1px solid ink/10"
    columns: 4
  contact-panel:
    surface: ".dusk-atmosphere (dusk + subtle top-left radial sky wash)"
    textColor: "{colors.cream}"
  footer:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.dusk-muted}"
    borderTop: "1px solid cream/15"
---

# Design System: Matthew Tan — Portfolio

## Overview

**Creative North Star: "Living Storybook × Interactive Engineering Showcase"** (evolved from Open Sky in `ADR-0009`)

The portfolio opens on a wide illustrated blue sky with a character working on a laptop in the grass, then flows down into a warm tactile paper studio canvas where interactive engineering previews and architecture notes demonstrate how Matthew builds software.

All colour, typography, and spacing tokens are defined CSS-first in `src/app/globals.css` (`@theme`) and self-hosted via `next/font/google` in `src/app/layout.tsx`.

## Colors

Warm studio neutrals paired with deep slate sky/dusk fields, ochre accents, olive tinting, and high-contrast status tones for both light (`paper`) and dark (`dusk`) surfaces.

### Surfaces & Ink
- **Paper** (`#f5ecdc`): default page canvas and dot-grid ground (`.studio-canvas`).
- **Paper Lifted** (`#fbf6eb`): featured `Wassist` panel, `Floating Dock`, `Architecture Drawer`, and subtle interactive controls.
- **Rail** (`#eadcc4`): `Toolkit Index` band, mobile `Navigation Panel`, and pill tracks.
- **Ink** (`#262019`): primary headings and body text on light grounds.
- **Muted** (`#655847`): secondary descriptions, labels, and captions on paper.
- **Ochre** (`#c69346`) & **Ochre Soft** (`#e9d4aa`): wordmark dot, focus/selection highlights, bullet markers, and text-link underlines.
- **Olive** (`#6c7249`) & **Olive Tint** (`#ecefe2`): secondary `Rentara` showcase surface.

### Sky & Dusk
- **Sky** (`#2c647d`), **Sky Blend** (`#3d7d98`), **Haze** (`#1f4c61`): Hero panel and horizon scrims.
- **Dusk** (`#18323f`), **Dusk Elevated** (`#214252`), **Dusk Muted** (`#c8bca8`): `TechGadget` dark panel, `Contact` twilight panel (`.dusk-atmosphere`), and footer.
- **Cream** (`#f8f1e3`): primary text on sky and dusk.

### Semantic Status
- Light surface: `status-ok` (`#266b47`) / `status-ok-bg` (`#dff1e6`), `status-warn` (`#9a520c`) / `status-warn-bg` (`#f9ead2`), `status-err` (`#b43939`).
- Dark (`dusk`) surface: `status-ok-dark` (`#7de0ab`), `status-warn-dark` (`#f2be72`), `status-err-dark` (`#f28b82`).

## Typography

Five open-source Google Fonts loaded via `next/font/google`:
- **Hero Poster (`Archivo` variable, `wdth`, 80% stretch, weight 600):** condensed headline voice for `look up. stay curious.` (`0.84` mobile / `0.86` desktop line-height, `-0.028em`).
- **Section Display & Wordmark (`Bricolage Grotesque` variable, weight 700):** warm, organic display voice for section `h2`, project `h3`, `Contact` email headline, and `matthew` wordmark.
- **Body & UI (`Onest` variable):** warm humanist sans for body (`17px` / `18px`), UI controls (`15px`), and descriptions.
- **Monospace Data (`Courier Prime`, 400 / 700):** used strictly for technical data, HTTP statuses, timestamps, Jakarta WIB clock (`tabular-nums`), uppercase labels (`12px`, `0.14em`), and stack badges — never as decorative filler.
- **Handwritten Accent (`La Belle Aurore`, 400):** `Whisper` below the Hero headline (`clamp(1.375rem, 2.2vw, 1.75rem)`, `cream/94` with soft desktop dusk shadow).

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`; tracking never goes tighter than `-0.03em` (respecting the `-0.04em` floor).

## Layout & Components

- **Shared Shell:** `max-width: 1240px`, `1.5rem` horizontal padding on mobile and `1.75rem` from `1024px`.
- **Dual-Layer Header (`SiteHeader`):**
  - **Hero layer** (`absolute inset-x-0 top-0 z-30`): transparent over the Hero sky, scrolls naturally with the Hero, and becomes `aria-hidden` + `inert` when `Floating Dock` is active so only one `<nav>` is reachable.
  - **Floating Dock** (`fixed inset-x-0 top-0 z-40` inside `AnimatePresence`): constant `max-w-2xl` pill (`border-ink/12 bg-paper-lifted/92 backdrop-blur-md`) triggered with `#hero-title` hysteresis (`<= 72px` enter, `>= 132px` exit), animated strictly via GPU `transform` + `opacity`. Active nav item shares `motion.span layoutId="active-nav-pill"`.
- **Hero:** Preserves `public/hero-field.webp` and desktop `15s` `<video>` loop (pauses offscreen via `IntersectionObserver`, fades in `onCanPlay`). Mobile includes a top `h-24` `from-sky via-sky/75 to-transparent` feather merging the sky panel cleanly into the illustration. Primary cream pill (`See the work`) + frosted secondary pill (`Get in touch`), plus subtle scroll transform (`useScroll` / `useTransform`).
- **Work (`#work`):** `.studio-canvas` rounded top edge (`rounded-t-[28px]`, `-mt-6`) overlapping the illustration bottom cleanly. Asymmetric 12-column showcase:
  - `Wassist` (`lg:col-span-12`, `bg-paper-lifted`): 5/7 split with interactive WhatsApp chat-to-order + Midtrans webhook `Workflow Preview`.
  - `TechGadget` (`lg:col-span-6`, `bg-dusk`): interactive `POST /api/orders` Redis sliding-window rate limiter + purchase-time snapshot `Workflow Preview`.
  - `Rentara` (`lg:col-span-6`, `bg-olive-tint`): interactive `CarModel` tabs + physical `FleetVehicle` status cycler `Workflow Preview`.
  - Each project opens the accessible `Architecture Drawer` (`role="dialog"`, `aria-modal="true"`, Escape & backdrop close, body scroll lock).
- **About (`#about`):** Editorial `6 / 5` split with a live hydration-safe `Asia/Jakarta` WIB clock pill (`tabular-nums`), followed by the full-bleed 4-column `Toolkit Index` (`Languages`, `Frameworks`, `Tools`, `Now`) where skill pills toggle project highlighting in Work and link directly into `Architecture Drawer`.
- **Contact (`#contact`) & Footer:** `.dusk-atmosphere` panel with `mailto:`, one-click `Copy email` (`aria-live="polite"`), GitHub & LinkedIn links, and a shared-dusk footer.

## Elevation & Craft Constraints

- Elevation is declared once per surface via subtle `1px` borders (`border-ink/8`–`border-ink/15`) and tonal contrast (`paper` vs `paper-lifted` vs `dusk` vs `olive-tint`) — no border + wide drop-shadow ghost cards.
- Zero eyebrow labels above headings, zero emoji UI icons (`src/components/icons.tsx` SVGs only), zero `feTurbulence` filters, zero raw hex values in components.

## Motion

- Uses `motion` wrapped in `<MotionConfig reducedMotion="user">` (`src/components/motion-provider.tsx`).
- Purposeful, state-driven motion only: `Floating Dock` GPU entrance/exit, `active-nav-pill` and `rentara-model-tab` shared `layoutId` continuity, `Architecture Drawer` spring slide-over, subtle Hero scroll depth, and `Workflow Preview` transitions.
- Under `prefers-reduced-motion: reduce`, spatial transforms/scroll loops are suppressed while state/opacity feedback remains legible.

## Assets

- `public/hero-field.webp`, `public/hero-field-loop.webm`, `public/hero-field-loop.mp4`: shipped Hero Field image and desktop loop (`ADR-0008`).
- `public/work/wassist.svg`, `public/work/techgadget.svg`, `public/work/rentara.svg`: legacy static 16:10 SVG covers retained on disk and in `Project.image` while Work renders `Workflow Preview` components directly.
- `assets/my-profile-picture.jpeg`, `assets/my-portfolio-hero-section-image.jpeg`, `assets/reference/`: private source & reference files (unshipped).
