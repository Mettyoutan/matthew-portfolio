# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 with the App Router, TypeScript in strict mode, and Tailwind CSS v4
configured CSS-first. Static rendering, deployed to Vercel. The visual direction
was replaced in GitHub issue #4 (Open Sky). The content scope and non-visual
requirements live in this brief.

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

- One static page with four sections: Hero, Work, About, and Contact. The
  toolkit and current education live inside About; Certifications and GitHub
  Contributions are out of scope for this pass.
- The Hero uses the illustrated character at work on a grassy hill. The portrait
  is removed from the shipped bundle; the source photo stays private in assets.
- Work presents three real projects, each with problem, stack, outcome, a local
  16:10 cover, and a repository URL.
- About contains a thesis heading, one short first-person bio, and a Toolkit
  Index with three plain toolkit groups and a Now entry for current education.
  There is no separate background block.
- Contact is a dusk panel with email, GitHub, and LinkedIn; the footer shares the
  panel.
- The header carries Work, About, and Contact. Social links live in Contact and
  the footer, not in the header.
- Content lives in one typed module (`src/content/site.ts`); components contain
  no copy.
- Project entries require slug, title, summary, problem, stack, outcome,
  repository URL, optional demo URL, and an image with alt text. The build fails
  on invalid content; TypeScript is the validation seam.
- Images are local: the hero illustration is 2752×1536 webp, project covers are
  16:10, and every image has alt text. No remote image URLs.
- The hero is served from a 2752×1536 webp derived from a 3x Upscayl export.
  Replace it when a native high-resolution render exists.
- On desktop (`>= 1024px`) with `prefers-reduced-motion: no-preference`, the Hero
  Field layers a pre-rendered 15-second seamless `<video>` loop
  (`public/hero-field-loop.webm` and `.mp4`) over `hero-field.webp` as its
  poster; mobile and reduced-motion keep the static illustration (ADR-0008).
- Small cream text over the illustration requires same-hue scrims; the pale
  horizon does not pass AA on its own. The current lighter scrim is an
  owner-approved exception to AA for the hero text (ADR-0005). The whisper is
  24px and switches to ink at 65% on desktop (ADR-0006).
- The mobile hero uses a solid deep-sky text panel and a 4:3 image band; the
  desktop hero uses the image behind the text. The illustration fills the full
  first viewport; the Work section starts at its bottom edge without overlap.
- No client components: the mobile menu is a native disclosure and the page is
  statically rendered. No new dependencies.
- English copy. Code, identifiers, and comments in English; conversations with
  Matthew in Indonesian.
- Performance budget: Lighthouse mobile at least 90 across categories, LCP under
  2.5s on a throttled connection, CLS under 0.1.
- Undecided: real project screenshots, a CV PDF, and an Instagram URL.

## Brand Commitments

- Name: Matthew. Public identity as a full-stack developer in the making, based
  in Jakarta, currently studying Computer Science at BINUS.
- The site speaks in first person, plainly, without inflated claims.
- Visual world: Open Sky. Warm paper, deep ink, sun ochre, olive, dusk, and the
  illustration's blue. Archivo condensed hero, Special Gothic 700 section
  display, Inter body, Caveat whisper. A full-bleed illustrated hero, a paper
  Work section, a cream Toolkit Index inside About, no portrait, no raised
  buttons, no entrance animation.
- The reference's journal sections, copy, quote, and hand-drawn icons are not
  copied. The four-column index grammar is reused inside About as the Toolkit
  Index, which holds real content, not navigation. The hero line "look up. stay
  curious." is adopted by owner decision (ADR-0005).

## Evidence on Hand

- `assets/my-portfolio-hero-section-image.jpeg` — the supplied hero illustration
  and character. The shipped copy is `public/hero-field.webp`, upscaled from the
  supplied source.
- GitHub issue #4 — the Open Sky spec, four-section scope, and this pass's
  acceptance criteria.
- GitHub issue #5 — the About spec, thesis bio, and Toolkit Index acceptance
  criteria.
- GitHub issue #6 — the desktop Hero Field 15-second seamless video loop spec.
- `docs/adr/0003-open-sky.md` — the visual-world replacement decision.
- `docs/adr/0004-hero-reframe.md` — the Section Rail retirement and type system.
- `docs/adr/0007-about-toolkit-index.md` — the Toolkit Index decision.
- `docs/adr/0008-hero-field-loop.md` — the desktop pre-rendered Hero Field loop
  decision.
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

Known exception: the lighter hero scrim of 2026 leaves cream hero text at roughly
2.3–4.1:1 and the desktop ink whisper at about 3.2:1. Matthew chose the
composition after the measurements were shown; ADR-0005 and ADR-0006 record the
tradeoffs. Every surface outside the hero still targets AA.
