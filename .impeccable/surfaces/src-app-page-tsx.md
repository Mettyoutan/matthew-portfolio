---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief — Hero specimen + design system

## Scope and mode

Web, Experience mode. Pass 1 covers the design system and the Hero section only:
tokens, type scale, core components (title block, sheet border, index, fact rows,
links, buttons), and the Hero. The remaining eight sections follow in pass 2.

## Audience and job

Primary: recruiters and hiring managers screening from a CV or GitHub profile,
usually on a phone, deciding in minutes whether Matthew is worth an interview.
Secondary: collaborators checking what he has built. Matthew maintains the site
by editing one typed content module.

Job of this surface: make technical credibility visible in the first viewport and
make exploration feel ordered rather than endless.

## Action and proof

Action: scan the hero, then jump to Projects or Contact. Proof on hand: portrait,
course and stack facts, GitHub activity, project write-ups once supplied. The
site must not fabricate employers, metrics, or testimonials. Placeholder content
is marked as such in the content module.

## Constraints

- Snap: proximity on desktop only, never mandatory, disabled on mobile and under
  reduced motion. This is the one trait the user pinned from variant C.
- Static rendering, no backend. Content is readable without JavaScript except
  snap and the reveal.
- Performance: LCP under 2.5s, CLS under 0.1, small client payload.
- Accessibility: one h1, skip link, visible focus, AA contrast, reduced motion,
  no horizontal scroll at 390px or 200% zoom.
- Section numbering 01–09 is required by the spec and doubles as the sheet index.

## Chosen direction and memorable moment

Issued Drawing. The page is a set of technical drawings: sheet border, title
block, dimension lines, leader-line labels, revision marks. Memorable moment:
hovering a project extends a leader line to a detail callout, as if the drawing
were being annotated; the sheet index marks the current sheet.

## Unresolved decisions

Real projects, experience, certification, CV file, LinkedIn and Instagram URLs.
Placeholder data ships clearly marked and must be replaced before launch.

## Direction contract

**THESIS:** The portfolio is a set of issued drawings: every claim is
dimensioned, labeled, and revision-marked. It refuses the dark-neon terminal
portfolio and the cream editorial portfolio.

**OWN-WORLD:** Drafting vellum #ECEBE6, graphite #191C1B, oxide red #C2452D,
highlighter #E7C84B. 1px rules, dimension lines with arrow ticks, leader lines,
title blocks, sheet borders, a 12-column construction grid. Archivo sets display
and body; Martian Mono carries measurements, metadata, and sheet numbers.
Recognizable with all content removed.

**STORY:** The visitor reads a precise, maintained record of an engineer who
ships and documents systems. They understand the role and focus, trust the
evidence, then move to Projects or Contact.

**FIRST VIEWPORT:** A full-viewport sheet with a 1px border and a 12-column
construction grid. The name is the drawing title at left, set at display scale.
The portrait sits at right as a detail callout with a leader line and label. A
title block at bottom right carries role, location, status, and sheet 01/09. A
dimension line spans the title above it. The fixed sheet index runs down the
right edge.

**FORM:** Engineering drawing with title block; position 4 of 7 in the grounded
list; seed:6f2f105e6b0c9cf2.

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the
finish review, the verdict, DESIGN.md, and every shipping raster carrying its
provenance.
