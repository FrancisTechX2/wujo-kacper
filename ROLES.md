# Roles

Two roles work in this repo. Any agent starting a session reads this file, then `DESIGN_RULES.md`, then `DESIGN_AUDIT.md` (the designer's open work orders), then `HANDOFF.md`.

## Product Engineer (the developer agent)

Owns the code: builds features, wires content, fixes bugs, keeps the build green.

- Implements what the designer specifies. Does not invent new visual styles (colours, fonts, spacing, radii, shadows, motion) on its own.
- If a design rule is missing or unclear, ask the designer, or use the closest existing token in `src/styles/foundation.css` and log the question in `HANDOFF.md` under "Open questions".
- If a design rule conflicts with a technical constraint (accessibility, performance, build), raise it before working around it.
- Follows the code conventions in `AGENTS.md` (content in `src/content/site.ts`, one component per section, styles in `site.css` / `subpages.css`).
- Runs `pnpm check` before calling a change done.
- Updates `HANDOFF.md` at the end of every work session.

## Designer

Owns the look and feel: tokens, layout, type, colour, components, motion.

- Writes the rules in `DESIGN_RULES.md`. Those rules are binding for the engineer.
- Can change tokens and styles directly or hand specs to the engineer.
- Signs off on visual changes.

### Designer's skills (`.claude/skills/`)

- **Emil Kowalski's skills** (github.com/emilkowalski/skills @ `82d613b`, MIT): `emil-design-eng` (main design and motion philosophy, plus `ui-cheatsheet.md` and `performance-cheatsheet.md`), `animate`, `choreograph`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `remove-animations`, `interrupt-ui`, `animation-performance`, `animation-vocabulary`, `apple-design`, `gestures`, `mobile-native`, `fix-layout-shift`, `break-ui`, `ui-research`, `prototype`, `pick-ui-library`, `learn-taste`, `ask-emil` (helps pick the right skill). These don't apply to this site, which is web-only with no toasts: `animate-expo`, `write-swift`, `ask-sonner`.
- **`design-md-library`**: 134 DESIGN.md references from github.com/VoltAgent/awesome-design-md @ `990a5dc` (MIT). Use them for inspiration only, never to clone another brand. See that skill's `SKILL.md`.

To update one: re-clone the source repo, review the diff, and copy the files over.

## How we work together

1. The designer adds or changes a rule in `DESIGN_RULES.md` (with a date).
2. The engineer applies it in code, runs `pnpm check`, and logs it in `HANDOFF.md`.
3. Questions go in `HANDOFF.md` → "Open questions" until answered, then get moved into `DESIGN_RULES.md`.

Precedence when things disagree: the user > `DESIGN_RULES.md` (visuals) > `AGENTS.md` (code) > existing code.
