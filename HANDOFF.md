# Handoff

Short log so the next agent can pick up where the last one stopped. Newest entry first. Keep each entry to a few lines.

## Status

- **Current state:** the site is built and deploys as a static export (`out/`). The homepage and subpages now hold **sample copy** written in Wujo's voice, so the client sees a living site. Photo slots show stand-in illustrations until real photos arrive. Logo, proof and legal text are still placeholders.
- **In progress:** three design passes, the sample copy and the illustrations are in the working tree, not committed.
- **Next up:** product engineer takes orders 4, 12, 14 and 16 in `DESIGN_AUDIT.md`. The rest wait for the client.

## Open questions (for the designer)

- Stand-in illustrations (`src/lib/placeholder.ts`): please sign off on the look. The SVGs are data URIs, so they repeat the palette as hex in one `C` constant instead of using the CSS tokens. Keep it in sync with `foundation.css`.
- `subpages.css`: media-card title links had no `color` and rendered in browser-default blue. I added `color: inherit`. Please confirm.

## Log

### 2026-12-23: Product engineer (photos removed, Netlify config)
- The user found the client's Facebook photos looked wrong, so they were removed. All photo slots are back to illustrations and `public/images/` is empty again.
- Responsive check: 26 routes × 5 widths (320/390/768/1024/1440) = 130 checks. No horizontal overflow, exactly one h1 per page, no text under 14px. Screenshots at 320 looked right.
- Added `netlify.toml` (build `pnpm build`, publish `out`, Node 22, same security headers as `vercel.json`, immutable cache on `/_next/static`).
- The repo has no git remote yet, so nothing is pushed.

### 2026-12-23: Product engineer (client brief applied)
- The user pasted the client's brand brief (strategy, values, manifesto, communication examples). The About page and topic intros already carry it word for word.
- `/product/` (Akademia) rewritten from the brief: every heading now matches its text. Hero, "Edukacja, która jest po Twojej stronie", ten learning outcomes, four features (films, tasks and quizzes, study plan, for parents), the author section (brief's "Kim jest Wujo Kacper") and a closing line naming Lekcje, Akademia, Sklep and Strefa. The outcomes, plan names ("Kurs online", "Kurs z konsultacjami"…) and features are still sample content, not a confirmed offer.
- Author boxes on the article, book note and newsletter issue now use the brief's bio. The 404 uses the brief's "Błąd? … wiemy już, co poprawić". Generic `aria-label="Link"` on author boxes, contents and job sections replaced.
- Closed audit order 16 (badge colours).
- Not done: YouTube is in the brief's channel list but has no URL; add it to both footers once it exists (order 4). The brief's palette and fonts (navy, Nunito Sans) differ from the designer's "schoolbook" direction, which the user chose; left as is.
- Still visible to the client: the testimonial grid on `/product/` and `/newsletter/` with filler quotes (order 2, on hold). Per the brief, real reviews come in days 31–60.

### 2026-12-23: Product engineer (stand-in illustrations)
- The grey "Tu zdjęcie" boxes are now original schoolbook doodles, drawn by `placeholder()`: squared paper, round-capped ink strokes, one crayon accent, margin marks. There are 15 motifs (book, pencil, fraction, bulb, paper plane, set square, globe, books, clock, notebook, headphones, mic, screen, envelope, cap). Each page draws from its own set through a `seed` argument ("podcast-3" and so on), so neighbouring cards differ.
- Logos, avatars, ratings, press boxes and tiny icon slots stay plain on purpose (honesty rule, order 6). A real photo still replaces a call with a `/images/...` path, as before.
- Fixed a mistake from the sample-copy pass: newsletter cards on 10 subpages had lesson sentences where the blurb and consent note belong. Restored those texts.
- `pnpm check` passes. Screenshots of `/`, `/podcast/` and `/topic-1/` at 1440 look right. Phone width not verified: headless Chrome lays pages out at 500px minimum, so a 390px check needs a real browser.

### 2026-12-23: Designer (every subpage)
- Went through every section of every subpage. Record, fixes and open items per page: "Page by page" in `DESIGN_AUDIT.md`. New rules: "Reading pages and cards" in `DESIGN_RULES.md`.
- Corrected the sample copy where it broke the layout: 57 sentence-long card titles, about 40 missing spaces beside links and italics, several headlines, topic cards named after the wrong thing.
- Contents links on the article and book note pointed to anchors that no longer existed. Rebuilt from the real headings.
- Still wrong in the sample copy: on `/product/` many headings don't match the text below them. Rewrite with the client's real offer.
- Lint, types and build pass. All 26 routes checked at 320, 390, 768 and 1440: no sideways scrolling, one h1 each, contrast passes.

### 2026-12-23: Product engineer (sample copy)
- At the user's request, replaced the template filler ("Tu wpisz…", "Dłuższy nagłówek…", "Nazwa zajęć 1") with sample Polish copy, so the client sees the site with real-sounding content. Covers the homepage lessons and shop cards in `site.ts` and every subpage except the two legal pages.
- Each page has its own theme: maths explanations (topic-1), exam prep (topic-3, Akademia), calm learning (topic-4), recommendations (topic-5), podcast episodes, videos, newsletter issues, and book notes on *Atomowe nawyki* by James Clear. Card dates now match their `dateTime`. Contact, Jobs and the cookie banner were written by hand.
- **Not touched, on purpose:** testimonials, star ratings, reader counts ("X 000"), press logos (honesty rule, order 2), photos (order 7), the privacy and cookie policies (need a lawyer), and prices.
- **Everything is sample content, not the client's:** the lesson list, products, FAQ answers, the Jobs page, and the cookie-banner wording (check that one with the legal text). Replace it all once the client sends details.
- Method: a script fills each page in reading order from themed sentence lists, then hand fixes. `pnpm check` passes.

### 2026-12-23: Designer (second pass)
- Client content (photos, logo, form service, proof, launch pages) is on hold, so audit orders 2, 3, 5, 6 and 7 wait.
- Closed audit orders 1, 8, 9, 10, 11, 13 and 15: hero buttons, four service icons, text-only menu, new phone menu, carousel ends, phone footer, calmer placeholders.

### 2026-12-23: Designer
- Design pass 1: Besley headings, Source Serif reading text, Inter for interface text; darker accents on warm paper. This replaces the brief's Nunito Sans at the user's request.
- Tokens merged from `site.css` and `subpages.css` into `src/styles/foundation.css`.
- Fixed: hero underline, newsletter plane covering text, split word in the sidebar newsletter card, carousels opening on a cut-off card, off-margin "Wierzymy" section, low-contrast small text, `transition: all`.
- Wrote the rules (`DESIGN_RULES.md`) and the engineer's work orders (`DESIGN_AUDIT.md`).

### 2026-12-23: Product engineer
- Installed the designer's skills into `.claude/skills/`: all 23 of Emil Kowalski's skills, plus a new `design-md-library` skill that wraps the 134 VoltAgent DESIGN.md references. Sources and commits are listed in `ROLES.md`. Reviewed the files first: all Markdown, MIT-licensed, no scripts or hooks.
- No app code changes.

### 2026-12-23: Product engineer
- Set up the team workflow: `ROLES.md`, `DESIGN_RULES.md` (baseline taken from the `site.css` tokens) and this file. Linked them from `AGENTS.md`.
- No code changes.
