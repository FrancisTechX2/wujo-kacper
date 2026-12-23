<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio Site

Next.js 16 (App Router, React 19, TypeScript strict) portfolio for a teacher/coach. Package manager: **pnpm**.

Two root layouts (route groups): `src/app/(site)/` is the homepage (content in `src/content/site.ts`); `src/app/(subpages)/` holds the other pages (components in `src/components/subpages/`, styles in `subpages.css`, 404 in `src/app/global-not-found.tsx`). Subpage text and `placeholder()` images are written inline in `src/components/subpages/pages/*`; keep the `data-astro-cid-*` attributes, the CSS is scoped with them. The notes below apply to the homepage.

- Content: every string, link and image lives in `src/content/site.ts`. Components read from it; don't hardcode copy in components.
- Components: `src/components/site/`, one file per section, named exports, PascalCase.
- Styles: `src/styles/site.css` (plain BEM-style classes). Design tokens and rules shared with the subpages live in `src/styles/foundation.css`. Tailwind v4 is available for small tweaks via `src/app/globals.css`.
- Images: placeholders come from `src/lib/placeholder.ts`; real files go in `public/images/`. Plain `<img>` is allowed in `src/components/site/` and `src/components/sites/` (see `eslint.config.mjs`).
- Before finishing a change, run `pnpm check` (lint + typecheck + build).

## Team workflow

Read `ROLES.md` first: the agent here is the **product engineer** and works alongside a **designer**. The designer's rules in `DESIGN_RULES.md` are binding for all visual work. Log progress and open questions in `HANDOFF.md` at the end of every session.
