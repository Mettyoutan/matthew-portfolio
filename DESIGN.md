---
name: Matthew Tan — Portfolio
description: A calm, illustrated portfolio where the site itself is the proof.
colors:
  paper: "#F4E9D6"
  ink: "#221E18"
  muted: "#6B5F4E"
  ochre: "#C9A25E"
  olive: "#7E7A52"
  dusk: "#1E3A47"
  dusk-muted: "#C7B9A3"
  rail: "#EADCC4"
  sky: "#2F6278"
  cream: "#F7EFDF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 7.5vw, 7.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  h2:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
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
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.16em"
  accent:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
    fontStyle: "italic"
  quote:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
    fontStyle: "italic"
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
  rail: "24px"
  plate: "12px"
  pill: "9999px"
spacing:
  gutter-mobile: "1.5rem"
  gutter-desktop: "1.75rem"
  section-mobile: "6rem"
  section-desktop: "8rem"
  hero-top-mobile: "7rem"
  hero-top-desktop: "9rem"
  hero-block: "40rem"
  measure-hero: "38ch"
  measure-copy: "47ch"
  measure-contact: "12ch"
  measure-display: "10ch"
components:
  shell:
    maxWidth: "1240px"
    padding: "0 1.5rem, 0 1.75rem from 1024px"
  site-header:
    padding: "1.5rem 0, 2rem 0 from 1024px"
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
  wordmark:
    textColor: "{colors.cream}"
    typography: "{typography.wordmark}"
    dotColor: "{colors.ochre}"
  nav-link:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    minHeight: "2.75rem"
    textTransform: "uppercase"
  text-link:
    textColor: "currentColor"
    underlineColor: "{colors.ochre}"
    typography: "{typography.ui}"
    minHeight: "2.75rem"
  section-rail:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.ink}"
    roundedTop: "{rounded.rail}"
    borderTop: "1px solid rgb(34 30 24 / 0.10)"
    padding: "2rem 0, 2.25rem 0 from 1024px"
  rail-icon:
    size: "24px"
    stroke: "1.6px"
    color: "{colors.ochre}"
  work-plate:
    backgroundColor: "{colors.rail}"
    rounded: "{rounded.plate}"
    aspectRatio: "16 / 10"
  contact-panel:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.cream}"
    padding: "6rem 0, 8rem 0 from 1024px"
  footer:
    backgroundColor: "{colors.dusk}"
    textColor: "{colors.dusk-muted}"
    borderTop: "1px solid rgb(247 239 223 / 0.15)"
    padding: "2rem 0"
---

# Design System: Matthew Tan — Portfolio

## Overview

**Creative North Star: "Open Sky"**

The portfolio opens like a page tucked into a field: a wide illustrated sky, a
character working on a laptop in the grass, warm paper below, and a cream rail
rising out of the hill. The interface recedes. The point of view, the character,
and the craft of the page are what remain.

The page is type-led without being editorial. Bricolage Grotesque carries the
thesis at display scale; Onest keeps the body calm; Fraunces Italic gives the
supporting line a human voice. The palette is warm paper, deep ink, sun ochre,
olive, and dusk, with the illustration's blue as the one large field. There are
no cards, no shadows, no raised buttons, no glass, and no entrance animation.

**Key Characteristics:**
- A full-bleed illustrated hero with a character at work, not a portrait.
- Cream paper, deep ink, ochre as a mark, olive as a quiet echo, dusk as a close.
- Bricolage at display scale; Onest for body and UI; Fraunces Italic for one
  supporting voice.
- A cream Section Rail at the bottom of the hero, with three line icons.
- Flat text links, no raised depth, no card chrome, no page-load motion.
- Own-world recognition: the sky field, the rail, and the wordmark dot are
  enough to identify the page with all content removed.

## Colors

A warm neutral ground, one committed blue field, and a small ochre mark.

### Primary
- **Warm Paper** (`#F4E9D6`): the page ground and every quiet surface.
- **Field Ink** (`#221E18`): body text, headings, rails, and focus rings on
  paper.
- **Sun Ochre** (`#C9A25E`): the wordmark dot, rail icons, quote mark, and link
  underlines. It never sets body text on paper.

### Field
- **Deep Sky** (`#2F6278`): the mobile hero panel and the scrim colour over the
  illustration.
- **Dusk** (`#1E3A47`): the Contact panel, the footer, and the deepest scrim.
- **Rail Cream** (`#EADCC4`): the Section Rail and the project plate ground.
- **Cream** (`#F7EFDF`): text on dusk and on the scrimmed illustration.

### Accent
- **Olive** (`#7E7A52`): a quiet secondary fill, used only in the Wassist cover
  and as a supporting earth tone. It never sets text on paper.
- **Dusk Muted** (`#C7B9A3`): supporting copy on dusk.

### Named Rules
**The Ochre Mark Rule.** Ochre is a fill, underline, dot, or icon colour. It never
sets body text on paper; its contrast is roughly 2:1.

**The Cream on Dusk Rule.** Text on the dusk panel is cream or dusk-muted. Ink is
never used on dusk.

**The Scrim Rule.** The illustration's horizon is pale. Small cream text sits on
a same-hue scrim that reaches at least 4.5:1. The scrim is functional, not
decoration.

**The No Old Accents Rule.** Lime, lilac, electric blue, and sage are retired.
They do not return as section backgrounds, text colours, or decoration.

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Onest (with ui-sans-serif, system-ui, sans-serif)
**Accent Font:** Fraunces (italic, with ui-serif, Georgia, serif)

**Character:** Bricolage has a compact, slightly irregular display voice that
feels drawn rather than corporate; it belongs beside the illustration. Onest is a
calm workhorse for long body copy. Fraunces Italic appears exactly twice in the
page's grammar: the hero's supporting line and the optional rail quote.

### Hierarchy
- **Display** (700, `clamp(3.25rem, 7.5vw, 7.5rem)`, 0.9, -0.04em): the hero
  headline only, capped near 10ch.
- **H2** (700, `clamp(2.25rem, 4.4vw, 3.75rem)`, 1, -0.03em): section headings.
- **H3** (700, `clamp(1.5rem, 2.4vw, 1.875rem)`, 1.15, -0.02em): project titles.
- **Body** (400, 17px, 1.65): project summaries and About copy.
- **Body large** (400, 18px, 1.6): the hero supporting line and section intros.
- **UI** (500, 15px): rail descriptions, project problem/outcome, links.
- **Metadata** (400, 13px; 500 as a rail label): rail labels, stack lines,
  footer metadata, periods.
- **Label** (500, 12px, 0.16em, uppercase): Problem/Outcome labels and section
  eyebrows.
- **Accent** (400 italic, 18px, 1.6): the hero supporting line.
- **Quote** (400 italic, 20px, 1.45): the optional rail quote.

### Named Rules
**The One Display Rule.** Bricolage sets the hero headline, section headings,
project titles, the contact heading, and the wordmark. It never sets body copy,
navigation, or metadata.

**The Measure Rule.** The hero supporting line stays near 38ch; body copy stays
near 47ch; the display stays near 10ch. A longer measure turns the thesis into a
paragraph.

**The Tracking Floor Rule.** Display tracking stops at -0.04em. Tighter is a
different typeface, not a refinement.

**The Italic Rule.** Fraunces Italic is a voice, not a family. It appears only in
the hero's supporting line and the optional rail quote.

### Measured Contrast
- Ink on paper: 13.79:1.
- Muted on paper: 5.18:1.
- Muted on rail: 4.61:1.
- Cream on sky: 5.85:1.
- Cream/90 on the left scrim: 5.49:1.
- Cream on the header scrim: 6.64:1.
- Cream on dusk: 10.49:1.
- Dusk muted on dusk: 6.22:1.
- Ochre on paper: 1.98:1; mark and underline only.
- Ochre on dusk: 5.03:1; hover text only.

## Layout

The page uses one shared shell: maximum width 1240px, 24px gutters on mobile,
28px from 1024px up. The header, hero text, sections, and footer align to it; the
hero illustration is full-bleed.

### Hero
- **Desktop:** the illustration fills the area between the viewport top and the
  Section Rail. The rail sits below the image with a 16px overlap, so its rounded
  top corners read against the grass. The header floats over the sky and scrolls
  away. The text column is six columns maximum at the left, with a 40rem block.
- **Scrims:** a top scrim for the header and a left scrim for the text column,
  both from dusk to transparent. They are the only overlays on the illustration.
- **Mobile:** a solid deep-sky panel carries the header, headline, supporting
  line, and actions. Below it, a 4:3 image band anchored at 80% keeps the
  character and laptop visible. The rail stacks under the band.
- **Rail:** three links (Work, About, Contact) and an optional quote. Desktop is
  a 3-column index; the quote, when present, takes a fourth column. Each item has
  a 24px line icon, a 12px label, a 15px description, and an Explore affordance.
  On mobile the rail is a single column.

### Work
- One H2 and a short intro on a 12-column grid: heading five columns, intro six
  columns from column seven.
- Each project is a 7/5 row: a 16:10 plate at the left, text at the right. Rows
  are separated by 1px ink/10 rules; there is no card chrome.
- The text carries the project title, summary, Problem and Outcome as a
  definition list, a stack line, and repository/demo text links.
- Mobile stacks the plate, title, summary, problem, outcome, stack, and links.

### About
- One H2 at the left, four columns; the content sits seven columns from column
  six.
- Two short bio paragraphs at 62ch, a Toolkit block with three plain groups, and
  a Background block of rows.
- No skill pills, percentage bars, separate Skills/Experience/Education
  sections, or badges.

### Contact
- A dusk panel with one H2, one invitation sentence, the email as a large link,
  and GitHub and LinkedIn as quiet links.
- The footer shares the dusk ground, separated by a 1px cream/15 rule.
- No form, no social icons in the header, no availability badge.

## Elevation & Depth

The page is flat. There are no shadows on content, no raised buttons, no glass,
and no floating cards. Depth comes from the illustration's horizon, the contrast
between paper and dusk, and the cream rail sitting over the grass. The only
horizontal rules are 1px ink/10 on paper and 1px cream/15 on dusk.

**The Flat Content Rule.** If an element needs to float, it is a mistake. The
rail is a page-level band, not a card; the project plates are images, not tiles.

## Shapes

- **Plates:** 12px radius on the 16:10 project covers.
- **Rail:** 24px top radius only; the bottom is flush with the section.
- **Controls:** text links, no pills. The mobile menu button is a 44px circle.
- **Icons:** 24px authored line icons at 1.6px stroke; no icon library, no emoji.
- **Wordmark dot:** 8px header, 6px footer; ochre.
- No geometric marks, blobs, gradients as decoration, or border accents.

## Components

### Shell
- **Width:** 1240px maximum, centred.
- **Gutters:** 24px mobile, 28px from 1024px.
- **Use:** header, hero text, sections, and footer share it.

### Site Header
- **Layout:** wordmark left, Work/About/Contact right, one flex row over the sky.
- **Desktop:** 12px uppercase labels with 0.16em tracking, 44px targets, cream.
- **Mobile:** a native `<details>` disclosure with a 44px circle button; the
  panel is rail cream with ink links. No focus trap; no JavaScript.
- **Behavior:** the header is absolute and scrolls away. No social links.

### Wordmark
- **Style:** lowercase `matthew`, Bricolage 19px, 700, cream on the hero and
  dusk, ink on paper; an ochre dot.
- **Accessible name:** "Matthew Tan, home"; the full name stays in metadata and
  the hero alt text.

### Hero
- **Illustration:** 1376×768, priority, 100vw, object-cover, centered on desktop
  and anchored at 80% on mobile. Alt describes the character as an illustration.
- **Text:** headline, Fraunces supporting line, two text links. Both carry a
  small arrow; the primary sits first.
- **Scrims:** top and left, dusk to transparent, only above 1024px.

### Section Rail
- **Style:** rail cream, 24px top radius, 1px ink/10 top edge, 16px overlap over
  the grass.
- **Items:** 24px line icon, 13px label, 15px description, 13px Explore link.
  The whole item is a link; the icon is aria-hidden. The rail is a list with an
  accessible label, not a second navigation landmark.
- **Quote:** optional; a Fraunces italic line with an ochre quotation mark; no
  invented attribution.

### Work Entry
- **Plate:** 16:10, 12px radius, local SVG cover or future screenshot; required
  alt text.
- **Text:** H3 project title, summary, Problem/Outcome definition list, stack
  line, repository/demo links.
- **Rules:** 1px ink/10 between entries; no shadow, no card, no hover lift.

### About
- **Bio:** two paragraphs, first person, 47ch.
- **Toolkit:** three groups; terms in ink, items in muted; no pills.
- **Background:** rows with period, organisation, and role; 1px ink/10 rules.

### Contact
- **Panel:** dusk, cream text, 8rem vertical padding at desktop.
- **Email:** large Bricolage link with an ochre underline; hover shifts to ochre.
- **Links:** GitHub and LinkedIn with 16px icons; 44px targets.
- **Footer:** wordmark, location, links, copyright; dusk-muted metadata.

### Text Link
- **Style:** 15px medium, 44px target, ochre underline that becomes currentColor
  on hover; a 2px arrow shift.
- **Use:** hero actions, project repository/demo links. Not for body copy.

### Navigation Link
- **Style:** 12px uppercase, 0.16em tracking, 44px target, cream on the sky.
- **Hover:** underline; no colour change that would drop below AA on the scrim.

## Motion

There is no entrance animation, no scroll choreography, no parallax, and no
page-load choreography. Hover and focus transitions are the only motion: 150ms
ease-out for colour, underline, and a 2px arrow shift. The mobile menu opens
natively. Under `prefers-reduced-motion`, transitions are reduced to 0.01ms and
smooth scrolling is disabled.

## Assets

- `assets/my-portfolio-hero-section-image.jpeg` — the supplied hero illustration.
  `public/hero-field.jpg` is the shipped copy. Source 1376×768; the image is soft
  on a 2x display at full-bleed, and that limitation is accepted for this pass.
  The framework serves an optimized variant at request time; no build-time
  converter is installed.
- `public/work/techgadget.svg`, `wassist.svg`, `rentara.svg` — required 16:10
  project covers for the three real projects. They are geometric diagrams, not
  screenshots, and not additional character or spot illustrations.
- `assets/my-profile-picture.jpeg` — private source only. It is not shipped, and
  `public/portrait.jpg` is removed.
- `assets/reference/` — design references, not shipped.

**The One Character Rule.** The hero character is the only illustration of
Matthew. Do not add a second character, a dog, or spot illustrations without a
new decision.

## Do's and Don'ts

### Do:
- **Do** route colour and type through the tokens in `src/app/globals.css`; no
  raw hex in components.
- **Do** keep the hero illustration as the only full-bleed field.
- **Do** keep the rail cream, flat, and overlapped by 16px over the grass.
- **Do** keep small text on the scrimmed image or on paper; never on the pale
  horizon.
- **Do** keep the mobile hero as a solid sky panel, a 4:3 band, and a stacked
  rail.
- **Do** keep one H1, one H2 per section, and the 12/44px type/label rhythm.
- **Do** keep the wordmark dot ochre and the social links out of the header.
- **Do** preserve 390px and 1440px compositions with no horizontal overflow.
- **Do** run lint and build before claiming the page is done.

### Don't:
- **Don't** bring back the portrait, lime, lilac, electric blue, sage, raised
  buttons, glass, shadows on content, or entrance animation.
- **Don't** add cards, nested cards, gradient text, or decorative arrows.
- **Don't** use ochre for body text on paper.
- **Don't** add a second character, a dog, or sketch-style SVG scenes.
- **Don't** copy the reference's "look up. stay curious.", its journal sections,
  or its quote.
- **Don't** add a contact form, CMS, analytics, dark-mode toggle, or new
  dependencies.
- **Don't** ship placeholder projects, testimonials, metrics, certifications,
  or employer names.
- **Don't** let the rail's Explore affordance drift between items; align it to
  the bottom of each item.
