---
version: 2
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief — Open Sky

## Scope and mode

Web, Experience mode. This pass replaces the Warm studio portfolio with Open Sky:
a four-section illustrated page (Hero, Work, About, Contact) and a shared dusk
footer. The old portrait, lime accent, raised buttons, geometric marks, and
nine-section plan are retired. The illustration leads; the interface recedes.

## Audience and job

Primary: collaborators, clients, peers, and recruiters who arrive from a CV,
GitHub, or a shared link and need to understand Matthew's range quickly.
Secondary: recruiters screening on a phone who need to find work and skills
without a separate skills grid.

Job of this surface: make the visitor trust the craft before they read a claim.
The site itself is the first project: illustration, type, contrast, spacing, and
performance are the evidence.

## Action and proof

Action: read the thesis, recognise the design-plus-engineering range, then open a
project repository or send an email.

Proof on hand: the illustrated character, three real GitHub projects
(TechGadget, Wassist, Rentara), the typed content module, the working GitHub
profile, LinkedIn, and email. No testimonials, client logos, metrics, employer
names, or invented project claims.

## Constraints

- No entrance animation, scroll choreography, parallax, glass, or raised
  buttons. Hover and focus transitions only, removed under reduced motion.
- Static rendering, no backend, no client components, no new dependencies.
- The hero illustration is 1376×768 and 177KB. It is soft on a 2x display; accept
  it for this pass and record the limitation.
- The hero's pale horizon requires same-hue scrims behind small cream text. The
  scrims are functional, not decoration.
- Mobile uses a solid deep-sky text panel, a 4:3 image band, and the stacked rail;
  desktop uses the image behind the text and the rail below it.
- One h1, one h2 per section, skip link, labelled navigation, visible focus, AA
  contrast, descriptive alt text, no horizontal overflow at 390px or 200% zoom.
- All copy lives in `src/content/site.ts`; components contain no copy.
- The reference's copy is not reused.

## Chosen direction and memorable moment

Open Sky. A wide blue field, a character working on a laptop in the grass, warm
cream paper, deep ink, sun ochre, olive, and a dusk close. Bricolage Grotesque
carries the thesis; Onest keeps the body calm; Fraunces Italic gives the
supporting line a human voice.

The memorable moment is the cream section rail rising out of the grass at the
bottom of the hero — a page tucked into the field, indexing the work below. The
character looks at the laptop, not at the visitor; the site feels like a place to
think rather than a pitch.

## Unresolved decisions

The hero 2x export is not available yet. The rail quote is optional and not
supplied, so the rail ships three items. Project screenshots are replaced by
authored geometric covers for this pass; the project facts are real. The Open
Graph image is out of scope. The name "Open Sky" is a working name.

## Direction contract

**THESIS:** A calm, illustrated portfolio where the site itself is the proof.
It refuses the bright near-white CV page, the headshot hero, the nine-section
checklist, and the raised-button template.

**OWN-WORLD:** Warm paper #F4E9D6, field ink #221E18, muted #6B5F4E, sun ochre
#C9A25E, olive #7E7A52, dusk #1E3A47, rail cream #EADCC4, deep sky #2F6278.
Bricolage Grotesque display, Onest body, Fraunces Italic accent. A full-bleed
illustrated field, a cream rail with three line icons, a lowercase wordmark with
an ochre dot, flat text links, no cards, no shadows. Recognisable with all
content removed.

**STORY:** The visitor understands that Matthew designs and builds web and mobile
apps in Jakarta, studies Computer Science at BINUS, and can carry a product from
sketch to production. They see three real projects with problems and outcomes,
scan his toolkit and background, then email him or open GitHub.

**FIRST VIEWPORT:** Header over the sky: wordmark left, Work/About/Contact right.
Hero: the character at right on the hill, the headline at left, a serif
supporting line, two text links, and the cream rail at the bottom with Work,
About, and Contact. The rail overlaps the grass by 16px. Desktop is 1240px
shelled text over a full-bleed image; mobile is a solid sky panel, a 4:3 image
band anchored right, then the stacked rail.

**FORM:** Pinned by the approved reference and the supplied illustration; no
concept roll was run. Seed: none (unavailable).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the
finish review, the verdict, DESIGN.md, and every shipping raster carrying its
provenance.
