# Design audit and work orders

From: designer. To: product engineer. Date: 2026-12-23.
Read `DESIGN_RULES.md` first; it is binding and explains the look. This file says what to build.

## How to work

1. Work top to bottom. Finish every P0 before starting P1.
2. Build exactly what is specified. No new colours, fonts, sizes, shadows or animations.
3. If something is unclear or can't be done as written, write it under "Open questions" in `HANDOFF.md` and move to the next order. Don't guess.
4. Don't undo anything in "Already done".
5. **On hold until the client delivers (2026-12-23): orders 2, 3, 5, 6 and 7.** Don't start them. Orders 4, 12, 14 and 16 can start now; for order 4, skip links whose destination depends on the client.
   Orders marked **needs owner** wait for the site owner's content or decision. Never fill them with invented content.
6. An order is finished when its "Done when" is true **and** the checklist at the end passes. Then tick it and log it in `HANDOFF.md`.

## Already done (don't redo or revert)

| Before | Now |
| --- | --- |
| Rounded sans headings | Besley, with Source Serif for reading and Inter for interface text |
| Pale accents on white | Deeper accents on warm paper; each service's colour shows on its icon at rest |
| Two copies of the tokens | One: `src/styles/foundation.css` |
| Small grey text at about 3.2:1 on cream | All small text above 4.5:1 |
| Hero title gappy, underline missing, 8 lines of 42px intro | Tight title, full underline, 5 lines at a readable size |
| Paper plane covering newsletter text; "newslett / er" split in the sidebar | Plane on the card's edge; word fits |
| Carousels opened on a cut-off card | They open on card 1, on the page margin |
| "Wierzymy" section off the margin, About photo overflowing its column | Both aligned |
| Three equal blue buttons in About | One primary, two outline |
| Footer product tiles stacked full width on phones | Two per row |
| `transition: all`, 12px hover jumps | Named properties, 4px lift, off for touch and reduced motion |

## Page by page (designer, 2026-12-23)

Every subpage and the 404, all sections, viewed at 390 and 1440. "Dead" counts links to `#` on the page, including three social icons in the shared footer (order 4).

| Page | Sections | Fixed in this pass | Still open | Dead |
| --- | --- | --- | --- | --- |
| `/about/` | hero, story, timeline, press | Rounded photo and icons, room under the underline, icons above text on phones | Photos, press logos | 9 |
| `/contact/` | intro, form, FAQ | Heading stacks on phones, fields line up with text | Form service, photo | 7 |
| `/jobs/` | hero, offers | Frame rounded, more space | Real offers | 3 |
| `/product/` | hero, badges, intro, video, reviews, contents, teacher, plans | Shorter headline, straighter highlight, underline below the letters, wider phone video, space between parts | Badges (16), reviews (2), plan buttons, headings that don't match their text | 42 |
| `/free-course/` | hero, text, form | Headings and spacing | Form service | 3 |
| `/free-resources/`, `/page/2/` | hero, topics, posts, paging | Topic cards now carry the name of the page they open | Icons, photos | 3 each |
| `/topic-1/` to `/topic-5/` | hero, intro, book, carousel, posts | Carousel head wraps, short titles, 700px text on topic-5 | Photos | 7, 3, 6, 3, 5 |
| `/topic-1/example-article/` | hero, text, contents, author, read next | Contents links work again, quotes, "Czytaj dalej" matches other pages | Sample text | 29 |
| `/book-notes/` | hero, filters, books | Links align, heading "Wszystkie notatki" | Filter names, covers | 3 |
| `/book-notes/example/` | hero, text, contents, author, read next | Contents links work again, sentence-long headings cut | Sample text | 14 |
| `/newsletter/` | hero, reviews, issue list | Panel no longer cut, circle fits the number, list stacks on phones | Reader count and reviews (2) | 3 |
| `/newsletter/example/` | hero, issue, author, more issues | Missing spaces, share row on phones | Sample text | 24 |
| `/podcast/` | hero, carousel, episodes | Photo inside its panel, pills even | Platform icons, photos | 6 |
| `/podcast/example/` | hero, player, platforms, band, carousel | Same band as `/podcast/`, soft shadow | Player, platform links | 20 |
| `/videos/`, `/video-category/example/` | hero, categories, videos | Photo inside its panel, pills even | Category names | 4 each |
| `/videos/example/` | hero, player, YouTube band, carousel | Player rounded, share row, square photo | Player | 8 |
| `/privacy-policy/`, `/cookie-policy/` | hero, text | Real headings, 700px column, divider spacing | Legal text from a lawyer | 4, 22 |
| 404 | hero, articles, videos | Checked, nothing to fix | Photo | 3 |

## P0: before launch

### [x] 1. Give the hero a main action
- Done by the designer, 2026-12-23. `hero.buttons` in `site.ts`; the Akademia card's button is now outline.

### [ ] 2. Remove unproven claims (**needs owner** for real values)
- Problem: "X 000 czytelników", "XX+ opinii", a five-star image, placeholder press logos and template testimonials all look like real proof.
- Build: make each one optional in the content. If the value is missing, render nothing: no label, no gap. Leave them all unset now. Covers the homepage hero and newsletter, the subpage newsletter band (`shell/SubscribeBand.tsx`), and the newsletter, product and about pages.
- Done when: no page shows an "X" count, a rating or a logo box, and the spacing still looks deliberate without them.

### [ ] 3. Connect the forms (**needs owner**: which email service)
- Problem: the newsletter and contact forms thank people, then say the form isn't connected. Nothing is sent.
- Build: idle, sending, success and error states. Sending: the button is disabled, keeps its width and reads "Wysyłam…". Success: replace the fields with one sentence. Error: keep what was typed and show the message below the field, in `--color-fg-1`, with a text cause and not colour alone.
- Done when: a real address arrives in the chosen service, and all four states are screenshotted at 390 and 1440.

### [ ] 4. No dead links
- Problem: links to `#` go nowhere. On the homepage: four shop cards and all three social icons (`src/content/site.ts`). Counts for every subpage are in "Page by page" above; `/product/` is the worst.
- Build: point each to a real page or remove it. Social icons without a URL must not render. A card without a destination must not look clickable: no arrow link, no hover.
- Done when: `grep -rn 'href="#"' src` and `grep -n '"#"' src/content/site.ts` find no links.

### [ ] 5. Keep template pages out of the launch (**needs owner**: which pages stay)
- Problem: many subpages still hold filler ("Tu wpisz nagłówek sekcji").
- Build: remove unfinished pages from the header, footer and any cards, and give them `robots: { index: false }`.
- Done when: no page reachable from the homepage contains "Tu wpisz", "Tu zdjęcie", "Etykieta" or "Dłuższy nagłówek".

### [ ] 6. Logo, favicon, share image (**needs owner** if a logo exists)
- Problem: the logo is a grey box, there is no favicon, and shared links have no preview image.
- Build, until a real logo arrives: the words "Wujo Kacper" as live text, Besley 700, `--color-fg-1`, `--tracking-heading`, 26px in the header (22px at 580px and below) and 28px in the footer. Favicon: "W" in Besley 700, ink on `--color-tertiary`, rounded square. Share image 1200×630: `--color-bg-2` background, hero title with its blue underline, nothing else.
- Done when: no logo placeholder remains and the favicon is legible at 16px.

## P1: finishes the look

### [ ] 7. Photography (**needs owner**: photos)
- Direction: warm daylight, a real desk, books and paper in shot. Kacper looks at the viewer or at a pupil's work. No stock photos, no cut-outs on flat colour, no filters. Get written consent before showing any child.
- Sizes: hero 464×480 (export 2×), offer 504×325, "Wierzymy" 700×700, About 831×1024, lesson cards 900×506, shop cards 884×464, footer tiles 758×672.
- Done when: real `alt` text in Polish, set `width` and `height`, no layout shift on load, and every image under 200 KB.

### [x] 8. Four service icons
- Done by the designer, 2026-12-23. `src/components/site/HelpIcons.tsx`. New icons must match them: 3px round-capped ink strokes, one shape in the accent colour. The topic cards on `/free-resources/` still need icons once the topics are final (**needs owner**).

### [x] 9. Remove the empty menu icons
- Done by the designer, 2026-12-23. Text-only menu on the homepage and subpages.

### [x] 10. Phone menu
- Done by the designer, 2026-12-23. Shared styles in `foundation.css`; focus is contained by `src/lib/inert.ts`. In development, Tab also reaches the Next.js badge; that badge is not in the live build.

### [x] 11. Carousel ends
- Done by the designer, 2026-12-23. The arrow uses `aria-disabled`, not `disabled`, so keyboard users don't lose their place when they reach the end. Keep it that way.

### [ ] 12. Link hit areas
- Problem: 9 to 13 standalone links or controls per desktop page are under 24px tall.
- Build: add block padding so each is at least 24px tall with a mouse and 44px under `@media (pointer: coarse)`. Links inside sentences are exempt.
- Done when: measured on `/`, `/about/` and `/contact/`, with no visible change on desktop.

### [x] 13. Shorter footer on phones
- Done by the designer, 2026-12-23. Two columns, left-aligned.

## P2: upkeep

### [ ] 14. Remove duplicate subpage CSS
- Problem: 401 of the 1,813 rules in `subpages.css` are exact copies of another rule.
- Build: delete exact duplicates only, in one commit with nothing else in it. Order matters in CSS, so compare before and after screenshots of all 26 routes at 390 and 1440.
- Done when: the screenshots are identical.

### [x] 15. Consistent placeholder labels
- Done by the designer, 2026-12-23. Placeholders are now plain paper blocks without dashed outlines.

### [x] 16. Product page badges
- Done by the product engineer, 2026-12-23: all 24 inline `--badge` colours removed; `.buy-badge img` border is now 1px `--color-bg-4`. The badge images are plain logo slots. Awaiting designer sign-off (checked at 1440 only).
- Problem: `ProductPage.tsx` hardcodes nine colours left over from other companies' badges (`#002e85`, `#dd1b36` and others).
- Build: replace every badge border with 1px `--color-bg-4`, or remove the block under order 2.

## Checklist for every order

- [ ] `pnpm check` passes.
- [ ] Checked by eye at 320, 390, 900 and 1440px. No sideways scrolling.
- [ ] Works with the keyboard; the focus ring is visible.
- [ ] Text contrast is at least 4.5:1 (3:1 for large headings).
- [ ] No new raw hex, `transition: all`, or text under 14px.
- [ ] Longest realistic Polish text tried ("Przygotowanie do egzaminu ósmoklasisty z matematyki").
- [ ] Homepage and subpages still match: shared header, footer, buttons and cards.
- [ ] Logged in `HANDOFF.md`, with before and after screenshots for the designer's sign-off.
