# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 with the App Router, TypeScript in strict mode, and Tailwind CSS v4
configured CSS-first. Static rendering, deployed to Vercel. The visual direction
was replaced in GitHub issue #2. The content scope and non-visual requirements
live in this brief.

## Users

**Primary: collaborators, clients, peers, and recruiters.** They arrive from a
CV, GitHub, a referral, or a shared link. They need to understand Matthew's range
— design judgement and full-stack engineering — in one viewport, then decide
whether to open his work or contact him.

**Secondary: hiring managers screening quickly.** They usually arrive on a phone
and want a credible signal before reading further.

Matthew himself is the maintainer: a Computer Science student at BINUS who edits
copy without wanting to touch layout code.

## Product Purpose

Give Matthew a public, credible portfolio at `matthew.sclassbinus.com`, replacing
a subdomain that currently returns a proxy error. The site must show that he
designs and builds web and mobile apps, from first sketch to production, and stay
maintainable through a single typed content module.

Success, as confirmed: a credible presence. The site does not chase conversion or
analytics; it must not embarrass him when someone opens the link, and its facts
must stay accurate.

## Positioning

A portfolio that treats the presentation itself as proof. Matthew designs the
interface and builds the system behind it. Projects will be presented as evidence
— problem, stack, outcome — not as a screenshot gallery.

## Operating Context

Visitors evaluate alongside a CV or GitHub profile, often on mobile and often
quickly. Matthew updates the site by editing one typed content module and pushing
to `main`; deployment is automatic through Vercel.

No backend, database, authentication, CMS, or analytics at launch. The class
administrator controls the DNS record for the subdomain.

## Capabilities and Constraints

- One static page with nine sections: Hero, About, Skills, Experience, Projects,
  Education, Certifications, GitHub Contributions, Contact.
- The hero and contact footer are built with the Warm studio direction. About is
  deferred to the next pass but its copy is preserved in the content module.
- The header carries GitHub, LinkedIn, and email as Social Links. The
  Availability status is parked and not shown in this pass.
- Content lives in one typed module (`src/content/site.ts`); components contain
  no copy.
- Projects require slug, title, summary, problem, stack, outcome, repository URL,
  optional demo URL, and image. Experience requires organisation, role, period,
  and outcome. Certifications require title, issuer, year, optional credential
  URL and image.
- Images are local, with fixed aspect ratios (portrait 4:5, project 16:10,
  certificate 4:3) and required alt text.
- GitHub contributions come from a locally generated snapshot JSON, never a
  runtime API call. A missing or malformed snapshot renders an empty state, not
  a build failure.
- The build fails on invalid content types; TypeScript is the validation seam.
- Small JavaScript payload: the shipped hero is server-rendered with no client
  components. Later sections add client code only when state requires it.
- English copy. Code, identifiers, and comments in English; conversations with
  Matthew in Indonesian.
- Performance budget: Lighthouse mobile at least 90 across categories, LCP under
  2.5s on a throttled connection, CLS under 0.1.
- Undecided: which three projects, experience entries, and certification ship
  first; whether a CV PDF exists; Instagram URL.

## Brand Commitments

- Name: Matthew. Public identity as a full-stack developer in the making, based
  in Jakarta, currently studying Computer Science at BINUS.
- The site speaks in first person, plainly, without inflated claims.
- Visual world: Warm studio. Sage paper, ink, lime, Bricolage Grotesque, Onest,
  and a type-led split hero with a full-colour portrait. The old Issued Drawing
  direction and proximity snap are retired.

## Evidence on Hand

- `assets/my-profile-picture.jpeg` — final portrait.
- GitHub issue #2 — the product spec for the Warm studio hero and documentation
  pass.
- This brief — content scope, accessibility requirements, performance budget,
  and remaining-section requirements.
- `docs/adr/0002-warm-studio-hero.md` — the visual-world replacement decision.
- `https://www.linkedin.com/in/matthew-tan-se/` — the LinkedIn profile URL
  supplied by Matthew.
- Absent and not to be fabricated: real project case studies, employment
  history, certifications, CV file, Instagram URL, testimonials, metrics, or
  employer names. Placeholder content may be used during later builds but must
  be clearly marked and replaced before launch.

## Product Principles

1. **Craft and proof.** The hero should demonstrate design judgement and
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
every image, AA contrast for all text, reduced-motion support, decorative marks
hidden from assistive technology, no horizontal scrolling at 200% zoom, and full
content access without JavaScript.
