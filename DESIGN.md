---
name: Matthew Tan — Portfolio
description: A warm, type-led studio introduction for a full-stack developer in the making.
colors:
  paper: "#F3F5EF"
  ink: "#151810"
  muted: "#4F5549"
  lime: "#C7F04A"
  lime-strong: "#B8E33B"
  lilac: "#A88BFF"
  blue: "#3B5BFF"
  surface: "#E6E9DD"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 5.8rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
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
    lineHeight: 1.65
    letterSpacing: "0em"
  metadata:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  ui:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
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
  portrait: "16px"
  pill: "9999px"
spacing:
  gutter-mobile: "1.5rem"
  gutter-desktop: "1.75rem"
  hero-top-mobile: "2rem"
  hero-top-tablet: "3rem"
  hero-top-desktop: "3.5rem"
  footer-top: "3.5rem"
  gap-text: "1.75rem"
  gap-actions: "2rem"
  hero-gap-mobile: "4rem"
  hero-gap-tablet: "5rem"
  hero-gap-desktop: "2.5rem"
components:
  shell:
    maxWidth: "1240px"
    padding: "0 1.5rem, 0 1.75rem from 1024px"
  site-header:
    padding: "1.5rem 0, 2rem 0 from 1024px"
  wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
  social-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0 0.875rem"
    minHeight: "2.75rem"
  social-link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    transform: "scale(1.05)"
    marginInline: "3px"
  primary-action:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.875rem 1.5rem"
  primary-action-hover:
    backgroundColor: "{colors.lime-strong}"
  secondary-action:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    border: "1px solid rgb(21 24 16 / 0.25)"
    rounded: "{rounded.pill}"
    padding: "0.875rem 1.5rem"
  portrait:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.portrait}"
    aspectRatio: "4 / 5"
  footer:
    textColor: "{colors.muted}"
    borderTop: "1px solid rgb(21 24 16 / 0.10)"
    padding: "1.5rem 0"
---

# Design System: Matthew Tan — Portfolio

## Overview

**Creative North Star: "Warm Studio"**

The portfolio opens like a small design studio: a warm sage paper ground, dark
ink type, and one sharp lime accent. The hero is a type-led split composition,
not a stack list or a card grid. A thesis headline carries the left side; a
full-colour portrait holds the right, with a lime halo breaking its top-right
edge. Three precise marks — a lime star, a lilac ring, and a blue plus — give the
page energy without doodle clutter.

The interface recedes. There are no sheets, index rails, construction grids,
mono labels, sheet numbers, or revision marks. The page flows normally, with no
entrance animation and no scroll snap. What the visitor remembers is the point of
view, the portrait, and the fact that the same person can design the surface and
build the system behind it.

**Key Characteristics:**
- Sage paper ground, ink type, and lime used only as a fill or mark.
- Bricolage Grotesque at display scale; Onest for body and UI.
- A shared 1240px shell with generous gutters, not a full-bleed poster.
- One photograph: a 4:5 full-colour portrait with a 16px radius.
- Three authored geometric marks, all hidden from assistive technology.
- Motion limited to hover and focus transitions.

## Colors

A warm neutral ground with one committed accent and two small chromatic marks.

### Primary
- **Studio Paper** (`#F3F5EF`): the page ground and every quiet surface.
- **Studio Ink** (`#151810`): headlines, body emphasis, wordmark, focus rings.
- **Lime** (`#C7F04A`): primary action fill, portrait halo, wordmark dot, star.
  It is never body text.

### Accent
- **Lime Strong** (`#B8E33B`): primary action hover.
- **Lilac** (`#A88BFF`): the ring at the portrait's bottom-left corner only.
- **Blue** (`#3B5BFF`): the plus at the text block's bottom-right corner only.

### Neutral
- **Studio Muted** (`#4F5549`): supporting copy, navigation, footer metadata.
- **Soft Surface** (`#E6E9DD`): the portrait's loading surface.

### Named Rules
**The Lime Fill Rule.** Lime is a fill and a mark colour. It never sets body
text, a headline, or a link label on paper.

**The Two-Mark Rule.** Lilac belongs to the ring; blue belongs to the plus. They
never become section backgrounds, text colours, or extra decoration.

**The Paper Ground Rule.** The ground is a faint sage paper, not cream, bone, or
warm beige. The cool cast is what keeps the page from becoming a generic warm
portfolio.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Onest (with ui-sans-serif, system-ui, sans-serif)

**Character:** Bricolage Grotesque has a compact, slightly irregular display
voice that feels drawn rather than corporate. Onest is a calm, open workhorse
that keeps a long supporting sentence readable at 17–18px. The pairing is
type-led but not editorial: one voice carries the thesis, the other gets out of
the way.

### Hierarchy
- **Display** (700, `clamp(3rem, 7.2vw, 5.8rem)`, 0.95, -0.035em): the hero
  headline only, capped near 13ch.
- **Wordmark** (700, 19px, -0.02em): lowercase `matthew` plus a lime dot.
- **Body** (400, 17px mobile / 18px desktop, 1.65): the supporting sentence,
  capped near 47ch.
- **UI** (500, 15px): navigation and calls to action.
- **Metadata** (400, 13px): footer location, links, and copyright.
- **Footer wordmark** (700, 16px, -0.02em): the smaller wordmark in the footer.

### Named Rules
**The One Display Rule.** Bricolage Grotesque sets the hero headline and the
wordmark. It never sets body copy, navigation, or footer metadata.

**The Measure Rule.** The supporting sentence stays near 47ch. A longer measure
turns the thesis into a paragraph.

**The Tracking Floor Rule.** Display tracking stops at -0.035em. Tighter is a
different typeface, not a refinement.

## Layout

The page uses one shared shell: maximum width 1240px, 24px gutters on mobile,
28px from 1024px up. The header, hero, and footer all align to it. At 1440px the
portrait's right edge sits at 1312px, roughly 30px closer to the viewport than the
1180px prototype shell.

The hero is a 12-column grid at 1024px and above: seven columns for the text
block, five for the portrait, with a 2.5rem gap. On mobile it stacks in reading
order: header, lime star, headline, supporting sentence, calls to action, then
portrait. At 640px the hero uses 3rem top padding and a 5rem gap before the
desktop 3.5rem/2.5rem rhythm. The star is 24px on mobile and 32px from 640px; the
blue plus is desktop-only.

The header is one flex row: wordmark left, Social Links right, adjoined by space
rather than by a grid. Below 768px the Social Links collapse behind a menu button
and open a Navigation Panel under the header, which pushes the page down. The
footer sits below a 1px ink/10 rule with the wordmark left and location, GitHub,
email, and copyright right.

The header and the active section together fill one viewport from 1024px up; the
footer sits below the fold. The hero flexes into the height left after the
header, and the 4:5 portrait is capped at 60svh tall (470×588 maximum) so the
section never overflows. At 1440×900 the portrait plate renders 432×540. On
mobile the hero may grow beyond one viewport. Later sections follow the same
rule with `min-height: 100svh`; no section uses snap or sticky rails, and the
header scrolls away.

## Elevation & Depth

Depth belongs to the two calls to action and is built from their own material: a
1px sheen on the top edge, a darker rim inside the bottom edge, a short contact
shadow, and a soft cast. The primary reads as a soft lime key; the secondary as a
paper pill that gains a sage surface on hover. Both lift 2px on hover and press
1px into the page when clicked. Everything else stays flat: the portrait has no
border and no shadow, the marks layer without blur, and a 1px rule separates the
footer.

**The Raised Action Rule.** Shadows stay inside the two calls to action. Content
surfaces never float: no shadowed cards, glass panels, or blurred decoration.

## Shapes

The system mixes two soft controls with precise geometry. Calls to action and
Social Links are pills. The portrait is a 4:5 plate with a 16px radius. The marks
are a 32px four-point star, a 48px ring with a 6px lilac border, a 20px blue
plus, and one small dot (wordmark). There are no cards, no nested containers, and
no decorative blobs.

## Components

### Shell
- **Width:** 1240px maximum, centred.
- **Gutters:** 24px mobile, 28px from 1024px up.
- **Use:** header, main, and footer share it so the composition reads as one page.

### Site Header
- **Layout:** wordmark left, Social Links right, one flex row on the shared
  shell. No centred column and no badge.
- **Desktop:** each Social Link is an icon plus its label, 15px medium, 44px
  minimum target, quiet at rest.
- **Mobile:** the links collapse behind a 44px menu button that opens a
  Navigation Panel under the header. The panel pushes content down instead of
  covering it.
- **Links:** GitHub and LinkedIn open in a new tab; Email opens a mailto. No
  label carries a decorative arrow.

### Social Link
- **Style:** pill, muted label and icon, transparent at rest, 18px icon, 0.875rem
  inline padding.
- **Hover and focus:** the item gains 3px of inline margin on each side and
  scales to 1.05 over 200ms; neighbours shift about 6px. The surface becomes
  sage and the label reaches ink.
- **Reduced motion:** the growth is removed; colour and surface states stay.
- **Use:** the header's primary links. The style lives in the shared
  `.social-link` class.

### Navigation Panel
- **Style:** paper panel with a 1px ink/15 border, 16px radius, and the three
  Social Links as icon plus label rows.
- **Behavior:** a native disclosure under the header; it works without
  JavaScript, pushes the page down, and has no focus trap.
- **Limits:** it closes on toggle only; choosing a link does not close it.
  Escape and outside click are not wired, by design, to keep the header
  server-rendered.

### Wordmark
- **Style:** lowercase `matthew`, Bricolage 19px, 700, with a 8px lime dot in
  the header and a 6px dot in the footer.
- **Accessible name:** "Matthew Tan, home"; the full name stays in metadata and
  the portrait's alt text.
- **Use:** header and footer.

### Hero
- **Text block:** lime star, headline, supporting sentence, primary and secondary
  actions, blue plus at the bottom-right on desktop.
- **Portrait:** 4:5, full colour, 16px radius, priority-loaded, explicit intrinsic
  dimensions. A lime halo sits behind the top-right; a lilac ring overlaps the
  bottom-left.
- **Mobile:** the star moves above the headline; the halo and ring stay; the plus
  is hidden.

### Primary Action
- **Style:** lime pill, ink label, 15px semibold, 0.875rem by 1.5rem padding.
- **Depth:** 1px white sheen, 3px ink/12 inset rim, contact shadow, and a soft
  cast.
- **Hover:** lifts 2px, deepens to lime-strong, and widens the cast.
- **Active:** presses 1px down and compresses the shadow.
- **Focus:** 2px ink outline at 3px offset.

### Secondary Action
- **Style:** paper pill with a 1px ink/25 border and a 1px ink/5 inset rim.
- **Hover:** lifts 2px, border darkens to ink/50, and the surface becomes sage.
- **Active:** presses 1px down; border reaches ink/60.
- **Use:** email contact.

### Portrait
- **Aspect:** 4:5, `object-cover`, maximum 380px on mobile, five columns on
  desktop.
- **Treatment:** full colour, no filter, no border, no shadow.
- **Loading:** priority, explicit width and height, soft surface behind.

### Footer
- **Layout:** wordmark left; location, GitHub, email, copyright right.
- **Style:** 1px ink/10 top rule, 13px muted metadata, no mono labels.
- **Behavior:** email is a mailto link; GitHub opens in a new tab.

### Marks
- **Star:** 24px mobile / 32px desktop, lime, four points.
- **Ring:** 48px, 6px lilac border, bottom-left of the portrait.
- **Plus:** 20px, blue, desktop only, bottom-right of the text block.
- **Accessibility:** every mark is `aria-hidden` and purely decorative.

## Motion

There is no entrance animation. Hover and focus transitions are the only motion.
The calls to action lift 2px over 240ms on an ease-out curve and press 1px down
on active; the primary deepens to lime-strong, the secondary border darkens, and
its surface gains sage. A Social Link gains 6px of inline size and scales to 1.05
over 200ms, shifting its neighbours; the effect is anchored to the right edge of
the shell. Links move from muted to ink, and the wordmark softens slightly. The
lifts, presses, and growth are removed under `prefers-reduced-motion`, while
colour and surface states remain.

No marquee, parallax, scroll snap, scroll hijacking, custom cursor, grain, or
page-load choreography.

## Assets

- `public/portrait.jpg` — the final portrait supplied by Matthew, copied from
  `assets/my-profile-picture.jpeg`. Source 672×1536; displayed as a 4:5 crop.
  Do not generate a replacement or alter his likeness.

## Do's and Don'ts

### Do:
- **Do** route colour, type, and spacing through the tokens in
  `src/app/globals.css` or Tailwind's spacing scale; no raw hex in components.
  Type sizes use `--text-*`, tracking uses `--tracking-*`, and measures use
  `--container-*`.
- **Do** keep one full-colour portrait and one 4:5 ratio.
- **Do** keep every mark decorative and out of the reading order.
- **Do** use the same shell for header, hero, and footer.
- **Do** keep the supporting sentence near 47ch and the headline near 13ch.
- **Do** keep a 2px ink focus ring on every interactive control. The shipped
  hero has no ink surface, so the paper-on-ink variant is not exercised.
- **Do** build calls to action from the shared `.action` classes in
  `src/app/globals.css` so depth, hover, and press stay in one place.
- **Do** build header Social Links from `.social-link` so growth, hover, and
  reduced motion stay in one place. Panel rows are list rows, not pills, and do
  not grow.
- **Do** preserve the 390px and 1440px compositions with no horizontal overflow.

### Don't:
- **Don't** bring back sheets, construction grids, sheet numbers, mono labels,
  revision stamps, or proximity snap.
- **Don't** use lime for text on paper.
- **Don't** spread lilac or blue beyond the ring and plus.
- **Don't** add a stack list, BINUS badge, CS sticker, or student label to the
  hero. BINUS appears once, in the supporting sentence.
- **Don't** add cards, glass, gradient text, or decorative arrows.
- **Don't** import the dark-glass dock look into the header; the growth motion is
  borrowed, the theme is not.
- **Don't** put shadows on content. Raised depth belongs to calls to action.
- **Don't** add entrance animation or scroll choreography.
- **Don't** ship placeholder projects, experience, certifications, metrics, or
  testimonials.
