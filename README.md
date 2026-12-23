# Portfolio Site

A portfolio for a teacher / coach: introduce yourself, show what you offer,
let visitors book classes and buy materials, and collect newsletter signups.

Built for the **Wujo Kacper** brand. The brand name, slogans, offer (Lekcje,
Akademia, Sklep, Strefa), content pillars, mission, values and manifesto come
from the client brief. Everything the brief doesn't cover is still a Polish
**placeholder**: grey "Tu zdjęcie" boxes, "Tu wpisz…" text, prices, dates,
legal pages and example articles. The design (layout, colours, fonts,
animations) is finished.

- **The homepage (`/`)**: content lives in `src/content/site.ts`.
- **The subpages** (`/about/`, `/newsletter/`, `/podcast/`, ...): content is
  written directly in each page component. See [Subpages](#subpages).

## Run it

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other commands:

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `pnpm build`     | Static build into `out/`              |
| `pnpm lint`      | ESLint                                |
| `pnpm typecheck` | TypeScript check                      |
| `pnpm check`     | lint + typecheck + build (run before shipping) |

Requires Node.js 20.9 or newer (`.nvmrc` pins 24).

## Filling in the content

**Edit one file: [`src/content/site.ts`](src/content/site.ts).** Every heading,
paragraph, button label, link and image on the page comes from it, grouped by
section in page order.

- **Text:** replace the placeholder strings.
- **Links:** `"#"` means "not set yet". `"#classes"`, `"#materials"`, `"#about"`
  and `"#newsletter"` scroll to those sections.
  Links like `"/about/"` open the [subpages](#subpages).
- **Images:** each image is a grey "… here" box sized like the final image.
  Put the real file in `public/images/` and replace `img(w, h, "label")` with
  `{ src: "/images/<file>", width: w, height: h, alt: "<description>" }`.
- **Help-card icons:** placeholders in `src/components/site/Help.tsx`
  (`IconPlaceholder`). Swap in inline SVGs; shapes with `className="icon-highlight"`
  turn white when the card is hovered.
- **Newsletter form:** not connected to an email service yet. Submitting shows a
  notice. Wire your provider into `onSubmit` in `src/components/site/Newsletter.tsx`.
- **Favicon:** none yet (no icon is requested). Add `src/app/icon.png` and remove
  the `icons` lines in `src/app/(site)/layout.tsx`, `src/app/(subpages)/layout.tsx` and `src/app/global-not-found.tsx`.

## Project structure

```
src/
  app/
    (site)/           The template homepage (own root layout, lang="pl")
      layout.tsx      <html>, page <title>/description, font preloads
      page.tsx        The homepage: sections in order
      globals.css     Tailwind reset + utilities
    (subpages)/       Every other page (own root layout)
      layout.tsx      Loads subpages.css and the page scripts
      about/page.tsx  ...one folder per page: title, description, which component to show
    global-not-found.tsx  The 404 page
  content/
    site.ts           ALL page content (edit this)
  components/site/
    Header.tsx        Logo, nav, dropdown menu, mobile drawer, CTA button
    Hero.tsx          Portrait, headline, intro, featured-offer card, "as featured in" logos
    Help.tsx          "How can I help you?" service cards
    Featured.tsx      Image + text block for a highlighted product
    About.tsx         Bio, photo, three buttons
    Carousel.tsx      Scrollable card row with prev/next arrows (used for Classes and Materials)
    MediaCard.tsx     A single carousel card
    Newsletter.tsx    Newsletter signup band and form
    Footer.tsx        Product tiles, logo, socials, link columns, legal links
    icons.tsx         Menu/close/chevron icons and social network logos
  components/subpages/
    SiteShell.tsx     Header + newsletter band + footer + cookie dialog around each subpage
    Behaviors.tsx     Menus, carousels, filters, "load more", forms, cookie dialog
    subpages.css      All subpage styles
    pages/            One component per subpage (text and images live here)
    shell/            Header, footer, newsletter band, cookie dialog
  lib/
    fonts.ts          Fonts (Besley, Source Serif 4, Inter) via next/font
    placeholder.ts    Generates the grey placeholder images
  styles/
    foundation.css    Design tokens and rules shared by the homepage and subpages
    site.css          The homepage sections' styles
public/
  theme/              Decorative scribbles, circles, arrows and wave backgrounds (original SVGs)
  images/             (create it) real photos go here
```

### Styling

Components use plain class names (`.home-hero__title`, `.help__card`, ...)
defined in `src/styles/site.css`. Design tokens are in `src/styles/foundation.css`
(the rules for using them are in `DESIGN_RULES.md`):

- Colours: `--color-primary` (blue), `--color-secondary` (orange),
  `--color-tertiary` (yellow), `--color-accent` (purple), backgrounds `--color-bg-*`,
  text `--color-fg-*`
- Type: `--font-heading` (Besley), `--font-base` (Source Serif 4, reading text), `--font-ui` (Inter, buttons/menus/forms), `--text-*` sizes. All are free (SIL OFL), loaded in `src/lib/fonts.ts`
- Spacing and radii: `--space-*`, `--radius-*`

Change a token once and it updates everywhere. Tailwind utility classes also
work for one-off tweaks.

## Subpages

| Route | Page |
| ----- | ---- |
| `/about/` | About me: intro, timeline, media mentions |
| `/newsletter/` | Newsletter signup, testimonials, archive of past issues (year picker) |
| `/newsletter/example/` | A single newsletter issue |
| `/product/` | Product / book landing page |
| `/free-course/` | Landing page with signup form (logo-only header and short footer) |
| `/free-resources/`, `/free-resources/page/2/` | Archive of all materials, with pagination |
| `/topic-1/` ... `/topic-5/` | One page per topic |
| `/topic-1/example-article/` | A single article with table of contents |
| `/book-notes/` | Book notes archive with category filter |
| `/book-notes/example/` | A single book note |
| `/videos/` | Video archive |
| `/videos/example/` | A single video page |
| `/video-category/example/` | Videos in one category |
| `/podcast/` | Podcast: featured episodes, season filter, "load more" |
| `/podcast/example/` | A single podcast episode |
| `/jobs/` | Job openings |
| `/contact/` | Contact form and FAQ |
| `/privacy-policy/`, `/cookie-policy/` | Legal pages |
| any unknown URL | 404 page |

Every list card links to the matching `example` page, so each kind of page has
one working sample to copy when adding real ones.

Editing a subpage:

- **Text and images:** edit the page's component in
  `src/components/subpages/pages/`. Images are `placeholder(width, height, label)`
  calls; replace them with `"/images/<file>"`. Embedded videos are placeholder
  `<iframe srcDoc=...>`; give them a real `src` (e.g. a YouTube embed URL).
- **Header, footer, newsletter band, cookie dialog:** `src/components/subpages/shell/`.
  The header uses the same labels and targets as the homepage header.
- **Page title and description:** `src/app/(subpages)/<route>/page.tsx`.
- **New page of an existing kind:** copy the matching `example` folder and component.
- **Styles:** keep the `data-astro-cid-*` attributes on elements; the rules in
  `subpages.css` are scoped with them.
- Links still set to `"#"` (social profiles, share buttons, outside products)
  need the client's own URLs.
- Forms (newsletter, course signup, contact) are not connected; submitting shows
  a notice. Wire them up in `setupForms` in `Behaviors.tsx`.
- The homepage and the subpages use separate root layouts, so moving between
  them is a full page load.

## Before launch

- [ ] Replace all placeholder text, links and images in `src/content/site.ts`
- [ ] Replace the placeholder text and images on every subpage, or delete the
      pages you don't need (remove their folder in `src/app/(subpages)/` and any links to them)
- [ ] Connect the forms (homepage newsletter and the subpage forms)
- [ ] Add a favicon
- [ ] Remove unused social networks from `footer.socials`
- [ ] Remove the `X-Robots-Tag` header in `vercel.json` and `public/robots.txt` so Google can index the site
- [ ] `pnpm check` passes

## Deploy

The site is a **static export** (`output: "export"` in `next.config.ts`):
`pnpm build` writes plain HTML, CSS and JS to `out/`. Nothing runs on a server,
so there are no endpoints to abuse. Any static host works; `pnpm start` is not
used.

On Vercel, `vercel.json` adds the security headers:
- a strict Content-Security-Policy (only this site's own scripts, styles, fonts and images);
- no embedding in other sites;
- HTTPS only.

While the site is a prototype, `vercel.json` (`X-Robots-Tag: noindex`) and
`public/robots.txt` keep it out of search engines. **Remove both at launch.**

If a feature ever needs a server (a real form backend, for example), remove
`output: "export"` and move the headers into `next.config.ts`.
