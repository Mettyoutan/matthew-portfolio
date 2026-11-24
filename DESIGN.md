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
  haze: "#244655"
  whisper: "#B7C6C8"
typography:
  hero:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 16.4vw, 4rem)"
    fontWeight: 600
    fontStretch: "78.5%"
    lineHeight: 0.714
    letterSpacing: "-0.031em"
  hero-desktop:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(6.25rem, 9.72vw, 8.75rem)"
    fontWeight: 600
    fontStretch: "78.5%"
    lineHeight: 0.786
    letterSpacing: "-0.031em"
  h2:
    fontFamily: "Special Gothic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.4vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  h3:
    fontFamily: "Special Gothic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  body-large:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  ui:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  metadata:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.16em"
  whisper:
    fontFamily: "Caveat, ui-serif, Georgia, serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.01em"
    color: "{colors.whisper}"
    desktopColor: "Field Ink at 65%"
  wordmark:
    fontFamily: "Special Gothic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  wordmark-small:
    fontFamily: "Special Gothic, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  work-edge: "24px"
  plate: "12px"
  pill: "9999px"
spacing:
  gutter-mobile: "1.5rem"
  gutter-desktop: "1.75rem"
  section-mobile: "6rem"
  section-desktop: "8rem"
  hero-top-mobile: "7rem"
  hero-top-desktop: "7.5rem"
  hero-bottom-desktop: "8rem"
  hero-block: "54rem"
  whisper-block: "32rem"
  whisper-block-desktop: "18.5rem"
  whisper-slot-desktop: "3.75rem"
  measure-copy: "47ch"
  measure-contact: "12ch"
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
  hero:
    illustration: "1376×768 source, 2752×1536 shipped webp"
    scrim: "top dusk/40; left haze/40 → sky/30 → transparent"
    textBlock: "54rem"
  whisper:
    color: "{typography.whisper.color}"
    desktopColor: "{typography.whisper.desktopColor}"
    typography: "{typography.whisper}"
    block: "32rem, 18.5rem from 1024px"
    gapAfterHeadline: "1.5rem, 2rem from 1024px"
    gapBeforeActions: "2.5rem, 3rem from 1024px"
    desktopSlot: "3.75rem"
  text-link:
    textColor: "currentColor"
    underlineColor: "{colors.ochre}"
    underlineOffset: "3px"
    underlineScope: "label text only"
    typography: "{typography.ui}"
    minHeight: "2.75rem"
  work-edge:
    backgroundColor: "{colors.paper}"
    roundedTop: "{rounded.work-edge}"
    overlap: "none"
  work-plate:
    backgroundColor: "{colors.rail}"
    rounded: "{rounded.plate}"
    aspectRatio: "16 / 10"
  toolkit-index:
    backgroundColor: "{colors.rail}"
    border: "1px solid rgb(34 30 24 / 0.1)"
    columns: 4
    padding: "3rem 0, 4rem 0 from 1024px"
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
character working on a laptop in the grass, and warm paper waiting below. The
interface recedes. The point of view, the character, and the craft of the page
are what remain.

The hero is one composed poster: a condensed Archivo headline, a single
Caveat whisper in ink, and two uppercase exits. The cream Section Rail is gone;
the Work section begins at the illustration's bottom edge, so the illustration
fills the first viewport.

The page is type-led without being editorial. Archivo condensed carries the
thesis at poster scale; Special Gothic keeps the section headings and wordmark
compact; Inter keeps the body calm; Caveat gives the supporting line a human
voice. The palette is warm paper, deep ink, sun ochre, olive, dusk, and the
illustration's blue as the one large field. There are no cards, no shadows, no
raised buttons, no glass, and no entrance animation.

**Key Characteristics:**
- A full-bleed illustrated hero with a character at work, not a portrait.
- One poster voice (Archivo condensed 600) for the hero, one compact display
  voice (Special Gothic 700) for sections, one workhorse (Inter), one
  handwritten whisper (Caveat).
- Cream paper, deep ink, ochre as a mark, olive as a quiet echo, dusk as a close.
- No Section Rail. The Work section starts at the illustration's bottom edge;
  the hero fills the first viewport.
- A full-bleed cream Toolkit Index inside About, not a page-level rail. It holds
  the stack and the current education.
- One handwritten whisper under the headline: teal on the mobile panel, ink
  over the desktop scrim.
- Flat text links, no raised depth, no card chrome, no page-load motion.
- Own-world recognition: the sky field, the full-height edge, the whisper, and
  the wordmark dot are enough to identify the page with all content removed.

## Colors

A warm neutral ground, one committed blue field, and a small ochre mark.

### Primary
- **Warm Paper** (`#F4E9D6`): the page ground and every quiet surface.
- **Field Ink** (`#221E18`): body text, headings, plates, and focus rings on
  paper.
- **Sun Ochre** (`#C9A25E`): the wordmark dot, link underlines, and the email
  underline. It never sets body text on paper.

### Field
- **Deep Sky** (`#2F6278`): the mobile hero panel and the mid stop of the scrim
  over the illustration.
- **Dusk** (`#1E3A47`): the Contact panel, the footer, and the top scrim.
- **Scrim Haze** (`#244655`): the deep teal the left hero scrim starts from; it
  keeps the illustration lighter than the first pass.
- **Cream** (`#F7EFDF`): the headline, navigation, and actions on the scrimmed
  illustration; text on dusk.
- **Whisper Teal** (`#B7C6C8`): the supporting line on the mobile hero panel. On
  desktop the whisper switches to Field Ink at 65%, so it holds against the
  scrim without introducing a second accent.

### Supporting
- **Rail Cream** (`#EADCC4`): project plates, the mobile menu panel, and the
  About Toolkit Index band. The band is a content surface inside About, not a
  full-width navigation rail.
- **Muted** (`#6B5F4E`): secondary copy on paper; metadata.
- **Olive** (`#7E7A52`): the quiet secondary fill in the Wassist cover only.
- **Dusk Muted** (`#C7B9A3`): supporting copy on dusk.

### Named Rules
**The Ochre Mark Rule.** Ochre is a fill, underline, dot, or icon colour. It never
sets body text on paper; its contrast is roughly 2:1.

**The Cream on Dusk Rule.** Text on the dusk panel is cream or dusk-muted. Ink is
never used on dusk.

**The Scrim Rule.** The illustration's horizon is pale. The scrim fades from
top dusk and left haze into clear sky so the image stays visible; the same-hue
alpha stops avoid a grey band. The lighter 2026 scrim knowingly leaves the hero
text below AA — the owner chose the composition (ADR-0005). Every non-hero
surface still meets AA.

**The Whisper Rule.** The handwritten voice is used for exactly one statement:
the hero supporting sentence. It is set at 24px. Mobile keeps Whisper Teal;
desktop uses Field Ink at 65%, which measures about 3.2:1 against the sampled
scrim. This sits at the large-text AA line and is an owner-approved departure
from the earlier teal treatment, recorded in ADR-0006. If the copy grows, the
line moves right, or the scrim is lightened again, re-check it.

**The No Old Accents Rule.** Lime, lilac, electric blue, and sage are retired.
They do not return as section backgrounds, text colours, or decoration.

## Typography

**Hero Font:** Archivo 600, width 78.5% (with ui-sans-serif, system-ui, sans-serif)
**Display Font:** Special Gothic 700 (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Inter (with ui-sans-serif, system-ui, sans-serif)
**Accent Font:** Caveat (with ui-serif, Georgia, serif)

**Character:** Archivo at 78.5% width is the closest web face to Franklin Gothic
Demi Cond in the design source: a condensed American grotesque with a heavy
poster rhythm. It sets the hero thesis only. Special Gothic is a single-voice
display grotesque with angled cuts; it holds the section headings and the
wordmark. Inter is the calm workhorse for body, navigation, and UI. Caveat
appears exactly once, for the whisper under the headline.

### Hierarchy
- **Hero** (600, `clamp(3.25rem, 16.4vw, 4rem)` then `clamp(6.25rem, 9.72vw,
  8.75rem)` from 1024px, 0.714 on mobile and 0.786 on desktop, -0.031em, width
  78.5%): the hero headline only, broken into two explicit lines.
- **H2** (700, `clamp(2.25rem, 4.4vw, 3.75rem)`, 1, -0.03em): section headings.
- **H3** (700, `clamp(1.5rem, 2.4vw, 1.875rem)`, 1.15, -0.02em): project titles.
- **Body** (400, 17px, 1.65): project summaries and About copy.
- **Body large** (400, 18px, 1.6): section intros and the About bio.
- **UI** (500, 15px): project problem/outcome, links.
- **Metadata** (400, 13px): stack lines, footer metadata, periods.
- **Label** (500, 12px, 0.16em, uppercase): Problem/Outcome labels, section
  eyebrows, navigation, hero actions.
- **Whisper** (400, 24px, 1.25): the hero supporting line only.
- **Wordmark** (Special Gothic 700, 19px / 16px): identity.

### Named Rules
**The Two Voices Rule.** Archivo condensed sets the hero thesis. Special Gothic
sets section headings, project titles, the contact heading, and the wordmark.
Neither display face sets body copy, navigation, or metadata.

**The Measure Rule.** The hero block stops at 54rem so the two headline lines
finish before the character; the whisper stops at 32rem on mobile and 18.5rem
from 1024px so it sets on two lines; body copy stays near 47ch. A longer measure
turns the thesis into a paragraph.

**The Tracking Floor Rule.** Display tracking stops at -0.04em. The hero sits at
-0.031em; tighter is a different typeface, not a refinement.

**The Whisper Rule.** Caveat is a voice, not a family. It appears only in the
hero's supporting line, never as body, navigation, or a caption.

**The Fallback Rule.** Special Gothic has no precomputed Next fallback metrics.
Keep `adjustFontFallback: false` and `fallback: ["Arial"]` on its loader; do not
re-enable the lookup without rechecking the warning. Archivo must load as a
variable font: `axes: ["wdth"]` requires `weight: "variable"` in Next.

### Measured Contrast
- Ink on paper: 13.79:1.
- Muted on paper: 5.18:1.
- Ink on rail: 12.5:1.
- Muted on rail: 4.6:1.
- Cream on sky (mobile hero panel): 5.85:1.
- Cream on the hero's lighter desktop scrim: 2.3–4.1:1 depending on position;
  below AA for the 12px action labels and the right end of the headline. Owner
  decision, recorded in ADR-0005.
- Cream on the header scrim: 4.4–4.6:1 at the right navigation; borderline AA
  for the 12px labels and part of the ADR-0005 exception.
- Cream on dusk: 10.49:1.
- Dusk muted on dusk: 6.22:1.
- Whisper on the mobile sky: 3.80:1 at 24px; large-text AA.
- Whisper on the desktop scrim: about 3.2:1 at 24px; at the large-text AA line.
  Owner decision, ADR-0006.
- Ochre on paper: 1.98:1; mark and underline only.
- Ochre on dusk: 5.03:1; hover text only.

## Layout

The page uses one shared shell: maximum width 1240px, 24px gutters on mobile,
28px from 1024px up. The header, hero text, sections, and footer align to it; the
hero illustration is full-bleed.

### Hero
- **Desktop:** the illustration fills the full first viewport, from the top edge
  to the Work boundary. The hero text block is 54rem, vertically centred with a
  7.5rem top and 8rem bottom padding, so the headline sits a little higher than
  centre. The header floats over the sky and scrolls away.
- **Rhythm:** headline to whisper 24px on mobile and 32px on desktop; whisper to
  actions 40px on mobile and 48px on desktop. The whisper keeps a 60px slot at
  desktop where it sets on two lines, so the action row keeps the reference
  spacing.
- **Scrims:** a 192px top scrim at dusk 40%, and a left scrim at 66.7% width that
  runs haze 40% → sky 30% at its midpoint → sky 0%. Both fade to the same-hue
  transparent stop, not to black.
- **Mobile:** a solid deep-sky panel carries the header, headline, whisper, and
  actions. Below it, a 4:3 image band anchored at 80% keeps the character and
  laptop visible; nothing overlaps the band.
- **No rail:** there is no index between the hero and Work. The Work heading is
  the first thing below the image.

### Work
- The section starts at the hero's bottom edge on `bg-paper`; it does not rise
  over the illustration. The 24px top radius remains a surface detail.
- One H2 and a short intro on a 12-column grid: heading five columns, intro six
  columns from column seven.
- Each project is a 7/5 row: a 16:10 plate at the left, text at the right. Rows
  are separated by 1px ink/10 rules; there is no card chrome.
- The text carries the project title, summary, Problem and Outcome as a
  definition list, a stack line, and repository/demo text links.
- Mobile stacks the plate, title, summary, problem, outcome, stack, and links.

### About
- One thesis H2 in six columns; the bio and Get in touch link sit five columns
  from column eight. The heading carries the Section; there is no eyebrow.
- One short bio paragraph at 47ch. The stack lives only in the Toolkit Index.
- A full-bleed cream Toolkit Index closes the Section: four columns
  (Languages, Frameworks, Tools, Now) separated by 1px ink/10 hairlines. No
  numbers, icons, cards, pills, or separate Background block.
- The Index stacks into rows below 1024px. The band meets Contact's dusk; the
  Section has no bottom padding after it.
- No skill pills, percentage bars, separate Skills/Experience/Education
  sections, or badges.

### Contact
- A dusk panel with one H2, one invitation sentence, the email as a large link,
  and GitHub and LinkedIn as quiet links.
- The footer shares the dusk ground, separated by a 1px cream/15 rule.
- No form, no social icons in the header, no availability badge.

## Elevation & Depth

The page is flat. There are no shadows on content, no raised buttons, no glass,
and no floating cards. Depth comes from the illustration's horizon and the
contrast between paper and dusk. The Work section starts at the illustration's
bottom edge without overlap. The only horizontal rules are 1px ink/10 on paper
and rail, and 1px cream/15 on dusk.

**The Flat Content Rule.** If an element needs to float, it is a mistake. The
Work edge is a page-level boundary, not a card; the project plates are images,
not tiles.

## Shapes

- **Plates:** 12px radius on the 16:10 project covers.
- **Work edge:** 24px top radius only; no overlap; the bottom is flush with the
  section.
- **Controls:** text links, no pills. The mobile menu button is a 44px circle.
- **Icons:** 14px arrows, 16px social marks, 20px menu glyph; no icon library,
  no emoji.
- **Wordmark dot:** 8px header, 6px footer; ochre.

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
- **Style:** lowercase `matthew`, Special Gothic 19px, 700, cream on the hero and
  dusk, ink on paper; an ochre dot.
- **Accessible name:** "Matthew Tan, home"; the full name stays in metadata and
  the hero alt text.

### Hero
- **Illustration:** 2752×1536 webp, priority, quality 90, 100vw, object-cover,
  centred on desktop and anchored at 80% on mobile. Alt describes the character
  as an illustration.
- **Text:** two headline lines in Archivo condensed, one Caveat whisper, two
  uppercase actions. The h1 keeps a space between the line spans for assistive
  technology.
- **Scrims:** top dusk/40 and left haze/40 → sky/30 → transparent, only above
  1024px. The transparent stops keep the same hue.
- **Edge:** the Work section starts at the hero's bottom edge; no overlap and no
  rail sit between.

### Whisper
- **Style:** Caveat 24px, line-height 1.25. Whisper Teal on mobile; Field Ink at
  65% on desktop. Max 32rem on mobile and 18.5rem from 1024px, where it sets on
  two lines and keeps a 60px slot so the action row aligns with the reference.
- **Placement:** 24px below the headline on mobile, 32px on desktop; 40px above
  the actions on mobile, 48px on desktop.
- **Copy:** "full-stack developer in the making — sketch to production."
- **Accessibility:** 24px keeps the large-text threshold on the mobile sky
  (3.80:1). On desktop the ink whisper measures about 3.2:1 against the sampled
  scrim; this is the owner-approved treatment recorded in ADR-0006.

### Work Edge
- **Style:** `bg-paper`, 24px top radius, no negative margin, relative z-10.
- **Behavior:** the section starts at the illustration's bottom edge; the Work
  heading starts 80px below it (96px at desktop).
- **Rule:** no cream band, no index, no second navigation.

### Work Entry
- **Plate:** 16:10, 12px radius, local SVG cover or future screenshot; required
  alt text.
- **Text:** H3 project title, summary, Problem/Outcome definition list, stack
  line, repository/demo links.
- **Rules:** 1px ink/10 between entries; no shadow, no card, no hover lift.

### About
- **Heading:** thesis H2 in six columns; the nav label stays About.
- **Bio:** one paragraph, first person, 47ch; no language or framework names.
- **Toolkit Index:** full-bleed rail cream band with four columns. Labels are
  12px uppercase muted; items are 15px ink/80 with middot separators. Now uses
  UI for the organisation and role and Metadata for Present. Hairlines are 1px
  ink/10; no cards, icons, or numbers.
- **Action:** Get in touch text link to Contact.

### Contact
- **Panel:** dusk, cream text, 8rem vertical padding at desktop.
- **Email:** large Special Gothic link with an ochre underline; hover shifts to
  ochre.
- **Links:** GitHub and LinkedIn with 16px icons; 44px targets.
- **Footer:** wordmark, location, links, copyright; dusk-muted metadata.

### Text Link
- **Style:** 15px medium, 44px target, solid ochre underline under the label only
  at a 3px offset. The underline becomes currentColor on hover; the arrow shifts
  2px. The arrow and the gap stay undecorated.
- **Use:** project repository/demo links. The hero actions use the same link with
  the 12px uppercase label size.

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

- `assets/my-portfolio-hero-section-image.jpeg` — the supplied hero illustration,
  1376×768. `public/hero-field.webp` is the shipped 2752×1536 copy, derived from
  an Upscayl 3x export (`upscayl-standard-4x`) of that source; it is both master
  and shipped asset. The framework serves an optimized variant at request time;
  no build-time converter is installed, so replace the webp when a native
  high-resolution render exists.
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
- **Do** let the illustration fill the full first viewport. Work starts at its
  bottom edge with no overlap.
- **Do** keep the whisper at 24px and near the left scrim; re-check contrast if
  it moves. Its desktop ink treatment is the known ADR-0006 exception.
- **Do** keep small text on the scrimmed image or on paper; never on the pale
  horizon.
- **Do** keep the mobile hero as a solid sky panel and a 4:3 band with no
  overlap.
- **Do** keep one H1, one H2 per section, and the 12/44px type/label rhythm.
- **Do** use the Toolkit Index for the stack and Now; keep it a content index,
  not a navigation rail.
- **Do** let the About heading carry the Section without an eyebrow.
- **Do** keep the wordmark dot ochre and the social links out of the header.
- **Do** keep `adjustFontFallback: false` on Special Gothic until Next ships its
  metrics.
- **Do** preserve 390px and 1440px compositions with no horizontal overflow.
- **Do** run lint and build before claiming the page is done.

### Don't:
- **Don't** bring back the Section Rail, the portrait, lime, lilac, electric
  blue, sage, raised buttons, glass, shadows on content, or entrance animation.
- **Don't** add a third display family; do not set body copy in Archivo,
  Special Gothic, or Caveat.
- **Don't** set body copy in Caveat or use the whisper colour anywhere else.
- **Don't** add cards, nested cards, gradient text, or decorative arrows.
- **Don't** add an eyebrow above the About heading, index numbers, or pictorial
  icons to the Toolkit Index.
- **Don't** use ochre for body text on paper.
- **Don't** add a second character, a dog, or sketch-style SVG scenes.
- **Don't** add a contact form, CMS, analytics, dark-mode toggle, or new
  dependencies.
- **Don't** ship placeholder projects, testimonials, metrics, certifications,
  or employer names.
