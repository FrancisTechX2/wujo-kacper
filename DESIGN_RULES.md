# Design Rules

Owned by the **designer**. Binding for the product engineer (see `ROLES.md`).
Add each rule with a date. Don't delete old rules; mark them `~~superseded~~` and point to the new one.

Words: **must** is binding. If a rule blocks you, log it in `HANDOFF.md` and stop; don't improvise.

## ~~Baseline taken from the code, 2026-12-23~~

~~Superseded~~ by the rules below. It described Nunito Sans headings, a brighter palette and 20px card corners, with tokens in `site.css`.

## Rules from the designer

### 2026-12-23: Direction, "a well-loved schoolbook"
- Rule: the site must feel like a good old textbook used by a funny teacher: sturdy serif headings, warm paper, ink text, crayon marks. Not luxury, not tech, not childish.
- Applies to: everything.
- Why: the user asked for more old-fashioned type and slightly darker colours. Parents need to trust it; pupils need to like it.

### 2026-12-23: Tokens
- Rule: `src/styles/foundation.css` is the only place where tokens are defined. No raw hex, font name, shadow or card radius in new styles. Never redefine a token in `site.css` or `subpages.css` (the one exception is `.theme--blue`).
- Applies to: all CSS and inline SVG.
- Why: the homepage and subpages had separate copies that could drift apart.

### 2026-12-23: Type
- Rule: three fonts, three jobs.

| Token | Font | Used for | Weights |
| --- | --- | --- | --- |
| `--font-heading` | Besley | headings, card titles, big numbers | 700; 400 only for the light first line of a two-line title |
| `--font-base` | Source Serif 4 | anything you read | 400; 600 for emphasis |
| `--font-ui` | Inter | anything you operate or scan: buttons, menus, forms, dates, captions, arrow links | 500, 600 |

- Never set a heading at 500 or 600: only 400 and 700 are loaded, so 500 silently renders light.
- Two-line titles go light first, bold second ("W czym / **mogę pomóc?**"). Never the reverse.
- Minimum text size is 14px. Heading letter-spacing is `--tracking-heading`; body text has none.
- Test every heading with Polish diacritics (ą ę ł ż ź ć ń ó ś).
- Why: Besley is a Clarendon, the style of old schoolbooks and classroom posters.

### 2026-12-23: Colour
- Rule: accents are crayons, not paint. At rest an accent appears only on buttons, icons and hand-drawn marks. A whole card may turn an accent colour only on hover or focus.

| Token | Value | Job |
| --- | --- | --- |
| `--color-primary` | `#3ba6c9` | main action, blue marks, Strefa |
| `--color-secondary` | `#e27a4e` | header button, Lekcje |
| `--color-tertiary` | `#e8b341` | carousel arrows, stars, Sklep |
| `--color-accent` | `#a78bdc` | Akademia, paper plane |
| `--color-accent-2` | `#58ae69` | success only |
| `--color-bg-1` … `bg-4` | `#fffdf9` `#f4ece0` `#e9dfd1` `#ddd0bf` | page and raised cards / bands and cards / decoration / lines and placeholders |
| `--color-fg-1` … `fg-4` | `#1a1520` `#47414d` `#5c5661` `#68616c` | text, strongest to quietest |

- Text on any accent must be `--color-fg-1`, never white. Never use an accent as a text colour. No pure white or pure black surfaces.
- `fg-3` and `fg-4` are for `bg-1` and `bg-2` only. `fg-4` on `bg-4` fails contrast.
- Why: each pair above passes WCAG AA (4.5:1).

### 2026-12-23: Buttons
- Rule: one `.btn--primary` per section. Every other button beside it is `.btn--outline`. `.btn--dark` is only for "see all" under a list. Arrow links (`.link-arrow`) are for navigation inside cards.
- Why: three identical blue buttons say nothing about what to do first.

### 2026-12-23: Layout and shape
- Rule: two left edges only. Page content lines up with the 1200px container, and content inside a tinted band lines up with the band's own padding. Nothing sits between the two or overflows its column.
- Carousels start on the first card, on the container's left edge, and may run off the right.
- Use `--space-*` for gaps. Section padding is `--space-giant` or `--space-x-large`.
- Corners: cards `--radius-card` (14px), images `--radius-image` (8px), buttons and inputs `--radius-pill`. An element nested in a card uses `--radius-card-inner`.
- Only the white card on a tinted band has a resting shadow.

### 2026-12-23: Hand-drawn marks
- Rule: one mark per heading, on the bold words only: underline (`.scribble`) or circle (`.circled`), never both. Marks must never cover text; the paper plane stays on the card's top edge.
- New artwork is original, drawn with round-capped strokes, in token colours.

### 2026-12-23: Motion
- Rule: use `--transition-ui` and `--ease-out`. `transition: all` is banned. Animate `transform`, `opacity` and colour only, under 300ms.
- Hover movement must use `--hover-lift`, `--hover-scale`, `--hover-zoom` or `--hover-nudge`; these switch themselves off for touch and reduced motion.
- Buttons press to `scale(.97)`. No scroll-triggered reveals, parallax or autoplay.

### 2026-12-23: Honesty
- Rule: never publish made-up proof. Reader counts, ratings, reviews and press logos must be real or not rendered at all.
- Why: this is a brand for children and parents. Trust is the product.

### 2026-12-23: Reading pages and cards
- Rule: long text is at most 700px wide (`--container-content`). A heading has clearly more space above it than below it.
- Card and section titles are titles, not sentences: about 60 characters at most, no full stop. Card titles use `--leading-small`.
- Links at the bottom of cards in one row line up.
- Photos stay inside their panel, with `--radius-image`. Nothing hangs out of a panel or is cut off by its edge.
- Shadows are soft tokens (`--shadow-card`). No hard offset shadows.
- Pills, filters, paging and platform buttons are interface: `--font-ui`.
- A contents list repeats the page's real `h2` headings, in order, and every entry jumps to one. Never leave `id=""` on a heading.
- Applies to: all subpages.
- Why: these were the faults that kept coming back in the page-by-page audit.

<!--
Template:
### YYYY-MM-DD: <short title>
- Rule:
- Applies to:
- Why:
-->
