---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

# Surface brief — Warm studio hero

## Scope and mode

Web, Experience mode. This pass replaces the Issued Drawing hero with the Warm
studio hero and a quiet contact footer. The header, hero, and footer are the only
surfaces; About and the remaining sections follow in later passes. The old
drawing components, sheet metadata, design specimen route, and temporary
prototype route are removed.

## Audience and job

Primary: collaborators, clients, peers, and recruiters who need to understand
Matthew's range quickly. Secondary: recruiters screening from a CV or GitHub
profile, usually on a phone. Matthew maintains the site by editing one typed
content module.

Job of this surface: show that Matthew designs and builds web and mobile apps,
from first sketch to production, and make the next step obvious without relying
on project screenshots or fabricated proof.

## Action and proof

Action: read the thesis, recognise the design-plus-engineering range, then open
GitHub or email. Proof on hand: the portrait, the working GitHub profile, and the
email address. No project screenshots, testimonials, client logos, metrics, or
employer names are invented.

## Constraints

- No entrance animation; hover and focus transitions only, disabled under
  reduced motion.
- Static rendering, no backend, no client components, no new dependencies.
- Performance: LCP under 2.5s, CLS under 0.1, priority portrait with explicit
  dimensions.
- Accessibility: one h1, skip link, labelled navigation, visible focus, AA
  contrast, descriptive portrait alt, decorative marks hidden from assistive
  technology, no horizontal overflow at 390px or 200 percent zoom.
- Lime is a fill and mark colour only; it never sets body text.
- All copy lives in `src/content/site.ts`; components contain no copy.

## Chosen direction and memorable moment

Warm studio. A warm sage paper ground, dark ink, and a lime accent carry a
type-led split hero: a thesis headline at left, a full-colour portrait at right,
and three precise geometric marks — a lime star, a lilac ring, and a blue plus.
The memorable moment is the portrait held slightly wider than the old shell with
the lime halo breaking its top-right edge, framed by a hand-set typographic
composition rather than cards or chrome.

## Unresolved decisions

About is deferred but confirmed for the next pass; its copy stays in the content
module. Real projects, experience entries, certification, CV file, and Instagram
remain unresolved. The LinkedIn profile URL is supplied. The portrait is the
existing final asset; if it reads too dark in review, ask Matthew for a brighter
crop rather than altering his likeness.

## Direction contract

**THESIS:** A warm, type-led studio introduction that proves design sensibility
and full-stack range in one viewport. It refuses the cold technical-drawing
portfolio, the stack-list hero, and the student badge.

**OWN-WORLD:** Sage paper #F3F5EF, ink #151810, muted #4F5549, lime #C7F04A,
lime-strong #B8E33B, lilac #A88BFF, blue #3B5BFF, soft surface #E6E9DD.
Bricolage Grotesque at display scale; Onest for body and UI. Pills, a lowercase
wordmark with a lime dot, a 16px portrait radius, and three authored geometric
marks. Recognisable with all content removed.

**STORY:** The visitor understands that Matthew designs and builds web and mobile
apps in Jakarta, is currently studying Computer Science at BINUS, and can take a
product from first sketch to production. They trust the range, then open GitHub
or email.

**FIRST VIEWPORT:** A 1240px shell with 24px mobile and 28px desktop gutters.
Header: lowercase matthew wordmark with a lime dot left, GitHub, LinkedIn, and
Email Social Links with icons and labels right, each growing slightly on hover
and focus. Below 768px a menu button opens a Navigation Panel with the same
links. Hero: 12-column grid with a 7/5 split;
headline and supporting sentence at left, two pill calls to action, a blue plus
at the text block's bottom-right; a 4:5 full-colour portrait at right with a
lime halo behind its top-right corner and a lilac ring at its bottom-left. Mobile
stacks in reading order: header, star, headline, body, calls to action, portrait.
Footer: a 1px top rule, wordmark, Jakarta, GitHub, email, and copyright.

**FORM:** Margin-notes hero, prototype A approved by the brief; seed: none
(unavailable).

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the
finish review, the verdict, DESIGN.md, and every shipping raster carrying its
provenance.
