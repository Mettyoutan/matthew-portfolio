# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 with the App Router, TypeScript in strict mode, and Tailwind CSS v4 configured CSS-first. Chosen in the project spec (GitHub issue #1); static rendering, deployed to Vercel.

## Users

**Primary: recruiters and hiring managers.** They arrive from a CV, a GitHub profile, or a referral, usually on a short screening pass. They need to judge technical depth, progression, and credibility in minutes, then contact Matthew or download a CV.

**Secondary: collaborators.** They want to see what Matthew has built and how to reach him, but the page is not optimised around them.

Matthew himself is the maintainer: a Computer Science student at BINUS who edits content without wanting to touch layout code.

## Product Purpose

Give Matthew a public, credible portfolio at `matthew.sclassbinus.com`, replacing a subdomain that currently returns a proxy error. The site must prove technical ability, communicate who he is within seconds, and stay maintainable through a single typed content module.

Success, as confirmed: a credible presence. The site does not chase conversion or analytics; it must not embarrass him when someone opens the link, and its facts must stay accurate.

## Positioning

A portfolio that presents each project as evidence — problem, stack, outcome — rather than a screenshot gallery. The presentation itself is part of the proof: the site is built and maintained with the same engineering discipline it describes.

## Operating Context

Recruiters evaluate alongside a CV or GitHub profile, often on mobile and often quickly. Matthew updates the site by editing one typed content module and pushing to `main`; deployment is automatic through Vercel.

No backend, database, authentication, CMS, or analytics at launch. The class administrator controls the DNS record for the subdomain.

## Capabilities and Constraints

- One static page with nine sections: Hero, About, Skills, Experience, Projects, Education, Certifications, GitHub Contributions, Contact.
- Content lives in one typed module (`src/content/site.ts`); components contain no copy.
- Projects require slug, title, summary, problem, stack, outcome, repository URL, optional demo URL, and image. Experience requires organisation, role, period, and outcome. Certifications require title, issuer, year, optional credential URL and image.
- Images are local, with fixed aspect ratios (portrait 4:5, project 16:10, certificate 4:3) and required alt text.
- GitHub contributions come from a locally generated snapshot JSON, never a runtime API call. A missing or malformed snapshot renders an empty state, not a build failure.
- The build fails on invalid content types; TypeScript is the validation seam.
- Small JavaScript payload: client components limited to the reveal observer, mobile navigation, and count-up statistics.
- English copy. Code, identifiers, and comments in English; conversations with Matthew in Indonesian.
- Performance budget: Lighthouse mobile at least 90 across categories, LCP under 2.5s on a throttled connection, CLS under 0.1.
- Undecided: which three projects, experience entries, and certification ship first; whether a CV PDF exists; LinkedIn and Instagram URLs.

## Brand Commitments

- Name: Matthew. Public identity as a Computer Science student at BINUS who builds full-stack systems.
- The site speaks in first person, plainly, without inflated claims.
- Chosen visual reference: variant C of the prototype on branch `prototype/hero-directions`, including proximity scroll snap. Treated as a design reference, not production code.

## Evidence on Hand

- `assets/my-profile-picture.jpeg` — final portrait.
- GitHub issue #1 — the product spec, user stories, and implementation decisions.
- `docs/adr/0001-poster-layout.md` — poster layout decision.
- `prototype/hero-directions.html` on `prototype/hero-directions` — variant C selected.
- Absent and not to be fabricated: real project case studies, employment history, certifications, CV file, LinkedIn and Instagram URLs, testimonials, metrics, or employer names. Placeholder content may be used during the build but must be clearly marked and replaced before launch.

## Product Principles

1. **Evidence over decoration.** Every section answers a question a recruiter would ask; visual ambition must not hide the facts.
2. **One source of truth.** Copy and data live in the typed content module, so maintaining the site never requires reading layout code.
3. **Fast by default.** The page reads fully without JavaScript and stays within the performance budget; motion is optional, never load-bearing.
4. **Accessible to every visitor.** Keyboard, screen reader, reduced motion, and 200% zoom are baseline requirements, not enhancements.
5. **Credible, not loud.** The site should read as the work of a careful engineer: accurate, restrained, and free of claims it cannot support.

## Accessibility & Inclusion

Confirmed requirements: one `main` landmark, one `h1`, sequential headings, a skip link, visible focus states, descriptive link text, non-empty alt text for every image, AA contrast for all text, reduced-motion support, no horizontal scrolling at 200% zoom, and full content access without JavaScript.
