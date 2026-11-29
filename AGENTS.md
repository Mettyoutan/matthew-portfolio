# AGENTS.md

## Agent skills

### Issue tracker

Issues live in GitHub Issues on `Mettyoutan/matthew-portfolio`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` at the repo root and ADRs in `docs/adr/`. See `docs/agents/domain.md`.

## Project rules

- Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS v4.
- All site copy lives in `src/content/site.ts`. Do not hardcode copy in components.
- Verify with `npm run lint` and `npm run build` before claiming a task done.

## UI design workflow

Visual quality is part of the product here. Any task that changes how the site
looks, feels, moves, or is used is a design task: load a design skill before
writing UI code, even for a small tweak.

Load skills in this order:

1. **`impeccable` — primary.** Use it for every UI task: new sections,
   redesigns, polish, critique, audit, typography, layout, motion. Treat this
   portfolio as **Experience** mode: the work leads, the interface recedes.
   Run its `context` step once per session, then the matching command
   (`shape` before a new surface, `critique`/`audit` before shipping,
   `polish` at the end). On Windows, use the `.cmd` launcher in the skill
   folder.
2. **`frontend-design` — direction.** Use it when choosing or challenging the
   visual direction, and to avoid templated defaults. Produce the
   colour/type/layout plan before coding a new surface.
3. **`ui-ux-pro-max` — lookup.** Use its searchable data when you need
   concrete values or rules: palettes, font pairings, UX guidelines,
   Tailwind/Next patterns. Search it instead of guessing.
4. **`tailwind-design-system` — implementation.** Tokens, variants, and
   CSS-first `@theme` config. Every colour, type, and spacing value comes
   from a token; no raw hex values in components.

Precedence: `DESIGN.md`, `PRODUCT.md`, and the accepted ADRs in `docs/adr/`
(including `docs/adr/0009-living-storybook-interactive-redesign.md`) pin the
Living Storybook × Open Sky visual world, the 1240px shell, the warm palette,
the 5-font scale, the illustrated character, interactive `Workflow Preview`
components, and accessible reduced-motion rules; skills inform execution, not
direction. The content scope and non-visual requirements live in `PRODUCT.md`.

Before calling UI work done:

- Render and look at it at 390px and 1440px (screenshot, not just the diff).
- Run `impeccable audit` or `critique` for any shipped surface.
- Check keyboard focus, reduced motion, and horizontal overflow.
- Run `npm run lint` and `npm run build`.

When exploring alternative visual directions, use `prototype` +
`frontend-design`, pick one explicitly with the user, then rewrite it
cleanly in production code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
