---
name: Matthew Tan — Portfolio
description: A portfolio drawn as a set of issued technical drawings.
colors:
  vellum: "#ECEBE6"
  vellum-deep: "#E3E2DB"
  graphite: "#191C1B"
  graphite-soft: "#5A605B"
  revision: "#B33A24"
  highlight: "#E7C84B"
  rule: "rgb(25 28 27 / 0.22)"
  rule-soft: "rgb(25 28 27 / 0.11)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(4.2rem, 13.4vw, 11.5rem)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 6.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  xs: "0.625rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  xxl: "2.5rem"
  section: "4rem"
components:
  sheet:
    backgroundColor: "{colors.vellum}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.25rem 1.25rem"
  title-block:
    backgroundColor: "{colors.vellum}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
  mono-label:
    textColor: "{colors.graphite-soft}"
    typography: "{typography.label}"
  revision-stamp:
    backgroundColor: "{colors.vellum}"
    textColor: "{colors.revision}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.125rem 0.375rem"
---

# Design System: Matthew Tan — Portfolio

## Overview

**Creative North Star: "The Issued Drawing"**

The portfolio is a set of issued technical drawings. A sheet frame, a title block,
dimension lines, leader-line labels, and revision stamps carry the page before any
copy does. The world is drafting vellum and graphite, not a blueprint costume: no
cyan ground, no glowing scanlines, no terminal chrome. Every mark is a measurement
or a revision, so decoration and information are the same material.

The page is read as a document, not watched as a landing page. Each sheet fills one
small viewport, the fixed sheet index marks the current sheet, and proximity snap
lets a visitor settle on a sheet without hijacking the scroll. The portrait is a
detail callout with a leader line; the facts sit in a title block; the footer carries
issue date and contact links. Red is reserved for revision and annotation, yellow
for the active sheet, and mono for measured things.

**Key Characteristics:**
- A 12-column construction grid drawn on vellum, visible behind the composition.
- One square, unframed sheet per section, separated by a 1px rule, never a card.
- Display type at poster scale; labels at instrument scale.
- Flat surfaces and 1px rules instead of shadows, radii, or glass.
- Meaningful motion only: a dimension line draws once, the title settles, snap is proximity.

## Colors

A neutral drafting paper palette with one oxide-red revision mark and one highlighter.

### Primary
- **Revision Oxide** (`#B33A24`): revision stamps, the hero period, the About
  heading accent, focus rings, selection, and leader markers. It is darker than the
  prototype's `#C2452D` so 10px labels still hold 4.5:1 on vellum (4.96:1).

### Secondary
- **Drafting Highlighter** (`#E7C84B`): the active sheet number only. It marks the
  sheet a visitor is on; it never fills a section or colors body text.

### Neutral
- **Drafting Vellum** (`#ECEBE6`): the ground of every sheet and the page itself.
- **Vellum Deep** (`#E3E2DB`): recessed image mats and the scrollbar track.
- **Graphite** (`#191C1B`): primary ink, rules, dimension lines, active index.
- **Graphite Soft** (`#5A605B`): secondary copy, metadata, inactive index numbers
  (5.4:1 on vellum). Never lighten it below AA.
- **Rule** (`rgb(25 28 27 / 0.22)`): structural borders and header rules.
- **Rule Soft** (`rgb(25 28 27 / 0.11)`): construction grid hairlines.

### Named Rules
**The One Red Rule.** Oxide red is a revision mark. It appears as a stamp, a mark,
a focus ring, or one heading accent — never as a section background except the
future Contact sheet, and never as body text.

**The Vellum Ground Rule.** The ground is drafting vellum, a neutral paper with a
faint warm cast. Do not drift to cream, bone, or warm beige; the value is the point.

## Typography

**Display Font:** Archivo (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Archivo (same family)
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace)

**Character:** Archivo is a neutral grotesque that holds poster scale without
becoming a fashion display face; its square bowls and tight apertures read as
drafting lettering rather than editorial serif. Martian Mono is wider and more
mechanical than a coding default, so it carries measurements and metadata without
looking like a terminal costume.

### Hierarchy
- **Display** (800, `clamp(4.2rem, 13.4vw, 11.5rem)`, 0.82, -0.04em): the name on
  the title sheet. It is the only element allowed at this scale.
- **Headline** (800, `clamp(2.8rem, 6.4vw, 6rem)`, 0.9, -0.04em): sheet headings
  such as "Evidence over adjectives."
- **Body** (400, 0.875rem–1rem, 1.6): reading copy, capped near 46–58ch; secondary
  copy uses Graphite Soft.
- **Label** (400, 0.625rem, 0.14em, uppercase): title-block labels, sheet numbers,
  dimension labels, captions, and contact metadata.

### Named Rules
**The Measurement Monopoly Rule.** Martian Mono is for measurement, metadata, sheet
numbers, and captions. It never sets body copy, a headline, or a decorative label.

**The Tracking Floor Rule.** Display tracking stops at -0.04em. Tighter is a
different typeface, not a refinement.

## Layout

The page is a stack of full-viewport sheets. Each sheet is a 12-column grid with a
1px frame, a header rule, and a footer rule. Desktop reserves a right gutter of 6rem
for the fixed sheet index; content uses 9 columns on the left and 3 on the right for
detail callouts and title blocks. The construction grid is a one-axis 12-column
hairline grid, reduced to 4 columns below 861px. Sheet padding is 1.25rem on phones,
2rem at sm, 2.5rem at lg.

Proximity snap applies only at 861px and wider, and only when reduced motion is not
requested; it is never mandatory and never runs on mobile. The sheet index observes
the live sheets and highlights the active number in highlighter. Mobile replaces the
fixed index with a 01/09 indicator in the sheet header. The hero and About are built;
sheets 03–09 are listed but disabled until their content exists.

## Elevation & Depth

There are no shadows. Depth comes from the sheet frame, 1px rules, the vellum-deep
mat behind the portrait, z-order between construction lines and content, and the
grayscale photographic plate. A shadow would read as a different world.

### Named Rules
**The Flat Sheet Rule.** Declare elevation once, with a 1px border. No soft shadow,
no glass, no card radius.

## Shapes

The system is square. Sheet frames, title blocks, image mats, and rules use 0px
radius. The only curves are two 6px circles: the revision dot that terminates a
leader line and the dot in the site's selection language. Pills are not used. The
portrait is a 4:5 plate; project and certificate plates will be 16:10 and 4:3 when
those sheets land.

## Components

### Sheet
- **Shape:** full viewport, 1px Graphite/30 border, 0px radius.
- **Background:** Vellum; the construction grid sits above the ground at 0.11 alpha.
- **Header:** mono metadata left, 01/09 highlighter indicator on mobile, location right.
- **Footer:** 1px top rule, scroll/back link, contact links, issue note.

### Title Block
- **Shape:** 1px Graphite/35 border, 0px radius, Vellum fill.
- **Header:** "Title block" in mono, a rotated REV A stamp in Revision Oxide.
- **Rows:** a fixed 4.5rem label column and a flexible value column, 1px separators.
- **Content:** role, location, status, sheet on sheet 01; sheet, scale, issued on
  sheet 02. Values are Archivo 12px; labels are Martian Mono 10px.
- **Behavior:** the mobile role uses a short value so the phrase breaks at a hyphen,
  not into four fragments.

### Sheet Index
- **Style:** fixed right rail on desktop; mono numbers with a 1px tick.
- **Default:** Graphite Soft (5.4:1); future sheets are listed but disabled.
- **Active:** Graphite on a highlighter chip, tick 9 units wide.
- **Hover / Focus:** the sheet label expands from zero width; focus-visible matches.

### Dimension Line
- **Style:** 1px Graphite/70 line with two 11px end ticks and a centered label on a
  Vellum patch.
- **Motion:** the line span draws from the left over 900ms with `--ease-draft`;
  ticks and label are siblings and stay static.

### Detail Callout
- **Style:** 1px Graphite/40 frame around a Vellum Deep mat with a 4:5 grayscale
  plate; a leader line and revision dot connect the label to the frame.
- **Caption:** mono, Graphite Soft, always present; mobile uses a short label.

### Revision Stamp
- **Style:** 1px Revision Oxide border, 0px radius, 10px mono, rotated -2 degrees.
- **Use:** one per title block; it is a mark, not a button.

### Contact Links
- **Style:** mono 10px, Graphite Soft, GitHub with a 10px authored external arrow,
  email lowercase with a 1px underline at 4px offset.
- **Hover / Focus:** ink darkens; the email underline turns Revision Oxide; focus ring
  is 2px Revision Oxide at 3px offset.

## Do's and Don'ts

### Do:
- **Do** set every section as a full-viewport sheet with a 1px frame and a 12-column
  construction grid; the grid is a measuring tool, not decoration.
- **Do** route color, type, spacing, and rules through the CSS tokens in
  `src/app/globals.css`; no raw hex in components.
- **Do** use Martian Mono only for measurements, metadata, sheet numbers, and captions.
- **Do** give every image a stable aspect ratio and descriptive alt text; the portrait
  is 4:5, projects 16:10, certificates 4:3.
- **Do** keep the active sheet marked in highlighter and the revision marks in oxide red.
- **Do** preserve the 390px and 1440px compositions; the hero and About are exactly
  one viewport at 390x844 and 1440x900.

### Don't:
- **Don't** use shadows, glass, gradient text, rounded cards, or soft grey cards; the
  system is flat and square.
- **Don't** use oxide red for body copy, large background fields, or decorative accents.
- **Don't** use Martian Mono for paragraphs, headlines, or "technical" flavor.
- **Don't** add an eyebrow or kicker above a heading; the heading carries its own weight.
- **Don't** use snap on mobile, mandatory snap, or scroll hijacking; proximity is the only mode.
- **Don't** ship placeholder project, experience, or certification claims; the current
  placeholders are marked for replacement before launch.
