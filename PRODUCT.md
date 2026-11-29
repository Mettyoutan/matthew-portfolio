# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 with the App Router, TypeScript in strict mode, Tailwind CSS v4
configured CSS-first, and `motion` (Framer Motion) wrapped in
`MotionConfig reducedMotion="user"`. Statically prerendered page with
focused client interactivity, deployed to Vercel. The visual direction evolved
from GitHub issue #4 (Open Sky) into Living Storybook (`ADR-0009`). The content
scope and non-visual requirements live in this brief.

## Users

**Primary: collaborators, clients, peers, and recruiters.** They arrive from a
CV, GitHub, a referral, or a shared link. They need to understand Matthew's range
— design judgement and full-stack engineering — in one viewport, then decide
whether to open his work or contact him. Recruiters should be able to find work,
skills, and education; the site is not optimized for an HR checklist.

**Secondary: hiring managers and peers screening quickly.** They usually arrive
on a phone and want a credible signal before reading further.

Matthew himself is the maintainer: a Computer Science student at BINUS who edits
copy without wanting to touch layout code.

## Product Purpose

Give Matthew a public, credible portfolio at `matthew.sclassbinus.com`, replacing
a subdomain that currently returns a proxy error. The site must show that he
designs and builds web and mobile apps, from first sketch to production, and stay
maintainable through a single typed content module.

Success, as confirmed: a credible presence that Matthew is glad to send. The site
does not chase conversion or analytics; it must not embarrass him when someone
opens the link, and its facts must stay accurate. The presentation itself is
proof: the illustration, typography, contrast, and build quality are part of the
portfolio.

## Positioning

A portfolio that treats the presentation itself as proof. Matthew designs the
interface and builds the system behind it. Projects are presented as evidence —
problem, stack, outcome — not as a screenshot gallery.

## Operating Context

Visitors evaluate alongside a CV or GitHub profile, often on mobile and often
quickly. Matthew updates the site by editing one typed content module and pushing
to `main`; deployment is automatic through Vercel.

No backend, database, authentication, CMS, or analytics at launch. The class
administrator controls the DNS record for the subdomain.

## Capabilities and Constraints

- One statically prerendered page with four sections: Hero, Work, About, and
  Contact, enriched with client interactivity (`motion` + React state).
  Certifications and GitHub Contributions remain out of scope.
- The Hero uses the illustrated character at work on a grassy hill. The portrait
  is removed from the shipped bundle; the source photo stays private in assets.
- Work presents three real projects, each with summary, problem, stack,
  outcome, architecture notes, an interactive sample `Workflow Preview`, a
  slide-over `Architecture Drawer`, and a repository URL.
- About contains a thesis heading, a hydration-safe live Jakarta (`Asia/Jakarta`)
  clock, one short first-person bio, and an interactive `Toolkit Index` whose
  skill pills highlight matching projects in Work alongside a `Now` entry for
  current education. There is no separate background block.
- Contact is a dusk panel with email, one-click `Copy email` (`aria-live`),
  GitHub, and LinkedIn; the footer shares the panel.
- The header uses a dual-layer structure (`Hero` sky bar + `Floating Dock`
  capsule with `#hero-title` hysteresis) carrying Work, About, and Contact, plus
  an accessible React-controlled mobile `Navigation Panel`. Social links live in
  Contact and the footer, not in the header.
- Content and sample preview scenarios live in one typed module
  (`src/content/site.ts`); components contain no copy.
- Project entries require slug, title, tagline, summary, problem, stack,
  outcome, architectureNotes, demoCaption, repository URL, optional demo URL,
  and an image with alt text. The build fails on invalid content; TypeScript
  is the validation seam.
- Images are local: the hero illustration is 2752×1536 webp, legacy project
  covers live in `public/work/` as 16:10 SVGs, and every image has alt text.
  No remote image URLs.
- The hero is served from a 2752×1536 webp derived from a 3x Upscayl export.
  Replace it when a native high-resolution render exists.
- On desktop (`>= 1024px`) with `prefers-reduced-motion: no-preference`, the Hero
  Field layers a pre-rendered 15-second seamless `<video>` loop
  (`public/hero-field-loop.webm` and `.mp4`) over `hero-field.webp` as its
  poster and pauses offscreen; mobile and reduced-motion keep the static
  illustration (ADR-0008).
- Small cream text over the illustration uses same-hue scrims (`dusk/35` top and
  `haze/55 → sky/25` left); the pale horizon does not pass AA on its own
  (ADR-0005). The whisper renders in cream (`94%`) with a soft desktop dusk
  text-shadow (`La Belle Aurore`, updated from ADR-0006 in ADR-0009).
- The mobile hero uses a solid deep-sky text panel with a top gradient feather
  (`from-sky via-sky/75`) blending into a 4:3 image band; the desktop hero uses
  the image behind the text. Work begins with a `28px` rounded `.studio-canvas`
  top edge (`-mt-6`) beneath the illustration.
- Focused client interactivity: `motion` (Framer Motion) wrapped in
  `MotionConfig reducedMotion="user"`, `Workflow Preview` demos,
  `Architecture Drawer`, interactive `Toolkit Index` filtering, live Jakarta
  clock, and React-controlled mobile `Navigation Panel`, while keeping `/`
  statically prerendered (`○ /`).
- English copy. Code, identifiers, and comments in English; conversations with
  Matthew in Indonesian.
- Performance budget: Lighthouse mobile at least 90 across categories, LCP under
  2.5s on a throttled connection, CLS under 0.1.
- Undecided: real project screenshots, a CV PDF, and an Instagram URL.

## Brand Commitments

- Name: Matthew. Public identity as a full-stack developer in the making, based
  in Jakarta, currently studying Computer Science at BINUS.
- The site speaks in first person, plainly, without inflated claims.
- Visual world: Living Storybook × Open Sky (`ADR-0009`). Warm paper (`#f5ecdc`,
  `#fbf6eb`), deep ink (`#262019`), sun ochre (`#c69346`), olive (`#6c7249` /
  `#ecefe2`), dusk (`#18323f`), and sky (`#2c647d`). `Archivo` condensed hero,
  `Bricolage Grotesque` display/wordmark, `Onest` body/UI, `Courier Prime` data,
  and `La Belle Aurore` whisper. A full-bleed illustrated hero, interactive
  `Workflow Preview` showcases in Work, interactive `Toolkit Index` inside About,
  and purposeful GPU-composited motion that respects `prefers-reduced-motion`.
- The reference's journal sections, copy, quote, and hand-drawn icons are not
  copied. The four-column index grammar is reused inside About as the Toolkit
  Index, which holds real content, not navigation. The hero line "look up. stay
  curious." is adopted by owner decision (ADR-0005).

## Evidence on Hand

- `assets/my-portfolio-hero-section-image.jpeg` — the supplied hero illustration
  and character. The shipped copy is `public/hero-field.webp`, upscaled from the
  supplied source.
- GitHub issue #4 — the Open Sky spec, four-section scope, and baseline
  acceptance criteria.
- GitHub issue #5 — the About spec, thesis bio, and Toolkit Index acceptance
  criteria.
- GitHub issue #6 — the desktop Hero Field 15-second seamless video loop spec.
- `docs/adr/0003-open-sky.md` — the visual-world replacement decision.
- `docs/adr/0004-hero-reframe.md` — the Section Rail retirement and baseline type system.
- `docs/adr/0007-about-toolkit-index.md` — the Toolkit Index decision.
- `docs/adr/0008-hero-field-loop.md` — the desktop pre-rendered Hero Field loop
  decision.
- `docs/adr/0009-living-storybook-interactive-redesign.md` — the Living Storybook
  typography, `motion`, interactive `Workflow Preview` / `Architecture Drawer`,
  and dual-layer `Floating Dock` decision.
- `https://github.com/Mettyoutan/techgadget-ecommerce-backend` — TechGadget.
- `https://github.com/Mettyoutan/wassist` — Wassist.
- `https://github.com/Mettyoutan/rentara__car-rental-app` — Rentara.
- `https://www.linkedin.com/in/matthew-tan-se/` — the LinkedIn profile URL
  supplied by Matthew.
- Absent and not to be fabricated: project screenshots, testimonials, client
  logos, metrics, employer names, a CV file, or an Instagram URL.

## Product Principles

1. **Craft and proof.** The page should demonstrate design judgement and
   engineering range at the same time. Visual ambition must not hide the facts.
2. **One source of truth.** Copy and data live in the typed content module, so
   maintaining the site never requires reading layout code.
3. **Fast by default.** The page reads fully without JavaScript and stays within
   the performance budget; motion is optional, never load-bearing.
4. **Accessible to every visitor.** Keyboard, screen reader, reduced motion, and
   200% zoom are baseline requirements, not enhancements.
5. **Credible, not loud.** The site should read as the work of a careful
   designer and engineer: accurate, warm, and free of claims it cannot support.

## Accessibility & Inclusion

Confirmed requirements: one `main` landmark, one `h1`, sequential headings, a
skip link, visible focus states, descriptive link text, non-empty alt text for
every image, AA contrast for all text, reduced-motion support, decorative icons
hidden from assistive technology, no horizontal scrolling at 200% zoom, and full
content access without JavaScript.

Known exception: the lighter hero scrim keeps the illustration luminous over
the horizon (`ADR-0005`), and the `Whisper` now renders in cream (`94%`) with a
soft dusk text-shadow at desktop (`ADR-0009`, updating `ADR-0006`). Every
surface outside the hero targets AA.
