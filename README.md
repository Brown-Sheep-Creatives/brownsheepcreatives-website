# Brown Sheep Creatives — Website

Official website of **Brown Sheep Creatives**, an indie game studio building gritty, high-octane rebellious games.

Built with React, TypeScript, Vite and CSS Modules, implemented from the studio's Figma design.

## Pages

| Route        | Page                                                        |
| ------------ | ----------------------------------------------------------- |
| `/`          | Home: hero, what we do, featured games, team, devlog        |
| `/what-we-do` | The three pillars: premium games, live-service games, platform & tools |
| `/games`     | Games catalog with filters, flagship title, upcoming project |
| `/manifesto` | Studio principles                                           |
| `/the-pack`  | Team and culture                                            |
| `/games/:slug` | Game page: trailer, features, gallery, press quotes, stores |
| `/news`, `/news/:slug` | Announcements, devlogs and patch notes            |
| `/press`     | Press kit: fact sheet, logos, screenshots                   |
| `/contact`   | Contact form (business, press, support)                     |
| `/privacy`, `/terms`, `/cookies` | Legal pages (placeholder text)          |

> **All content is dummy data** (games, stats, quotes, news, legal text). Search engines are blocked
> (`public/robots.txt` + `noindex`) until `SITE_INDEXABLE=true` at launch.

Visitors landing on the home page see an arcade-style intro (~7s, skippable, sound off until tapped) once every 30 days (`src/components/IntroScreen.tsx`, `src/utils/intro.ts`). "Replay intro" in the footer plays it again.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env   # then fill in the links you have
npm run dev            # http://localhost:5173
```

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload  |
| `npm run build`   | Type-check and build to `dist/`       |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | Lint with oxlint                      |
| `npm run images`  | Convert new .jpg/.png in `src/assets/images` to WebP (then update the imports) |
| `npm run og-image` | Rebuild the social share preview `public/og-image.jpg` (uses the logo set) |
| `npm run brand` | Cut the logo set (transparent logo, ram badge, lettering, pixel ram) from `brand/source/logo-original.jpg` into `brand/export/` |
| `npm run prerender` | After `npm run build`: save every page as real HTML + `sitemap.xml` + `feed.xml` (needs Chrome; use the same `BASE_PATH`/`SITE_URL` as the build) |
| `npm run favicons` | Rebuild all site icons (tab, Apple, Android) from the logo set; run `npm run brand` first |

## Hosting (GitHub Pages)

Every push to `main` builds and publishes the site with [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)
to https://brown-sheep-creatives.github.io/brownsheepcreatives-website/.
The site is served from that subfolder, so the build sets `BASE_PATH` to it.
After the build, `npm run prerender` opens the built site in Chrome, follows every internal link and saves each page as
its own `index.html` (e.g. `dist/games/index.html`), plus `404.html`, `sitemap.xml`, `robots.txt` and `feed.xml` (RSS feed of the news posts, linked from every page
and the News page). Search engines
and share previews then see real pages with their own titles, and visitors still get the normal app.
New pages are picked up automatically as long as some page links to them.

**SEO notes:**
- Titles: Google shows about 60 characters, so long page titles drop the "| Brown Sheep Creatives" ending (`Seo.tsx`).
  Keep descriptions under about 155 characters.
- Structured data (`src/utils/structuredData.ts`): the home page describes the studio (logo, founders, profiles);
  game and news pages add their own details and breadcrumbs. Social profiles are picked up automatically from the
  `DISCORD_URL`, `STEAM_URL`, `ITCH_URL` and `TWITTER_URL` settings. After launch, check pages with
  [Google's Rich Results Test](https://search.google.com/test/rich-results).
- Sitemap dates and the RSS feed come from each news post's `date`.
- Fonts are served from our own site (`src/assets/fonts`, `src/styles/fonts.css`), not Google Fonts.

**Adding a page:** each page is downloaded separately, only when needed (code splitting). Register a new page in
[src/pages/index.ts](src/pages/index.ts) (`lazyPage(...)`, add it to `allPages` and to `pageForPath`), then add its
`<Route>` in [src/App.tsx](src/App.tsx).

Site settings (`CONTACT_EMAIL`, `DISCORD_URL`, …) come from the repository's **Actions variables**, not `.env`.
A GitHub Pages site is public to anyone with the link; `noindex` keeps it out of search engines until launch.
**At launch**, set the Actions variable `SITE_INDEXABLE` to `true` and push: every page switches to `index, follow`
and `robots.txt` allows crawling and points to the sitemap.
(`netlify.toml` is kept in case the site moves to Netlify later.)

## Hosting (Cloudflare)

[.github/workflows/deploy-cloudflare.yml](.github/workflows/deploy-cloudflare.yml) builds and pre-renders the site on GitHub
(the pre-render needs Chrome), then uploads `dist/` to Cloudflare (Workers static assets, free) with `npx wrangler deploy`.
Hosting settings are in [wrangler.jsonc](wrangler.jsonc): project name, the 404 page, and `/games` → `/games/` redirects.
The site is served from the root of its address, so the build uses `BASE_PATH=/`.

Repository settings it needs (Settings → Secrets and variables → Actions):
- Secrets: `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers"), `CLOUDFLARE_ACCOUNT_ID`
- Variable: `CLOUDFLARE_SITE_URL`, the site's Cloudflare address (e.g. `https://brownsheepcreatives.<subdomain>.workers.dev`,
  later your own domain). The other site settings are shared with the GitHub Pages workflow.

Try it locally: `BASE_PATH=/ npm run build && npm run prerender && npx wrangler dev`, then open http://localhost:8787.

## Configuration

Settings live in `.env` (never committed). See `.env.example` for the full list:

| Variable              | Used for                                           |
| --------------------- | -------------------------------------------------- |
| `DISCORD_URL`, `STEAM_URL`, `ITCH_URL`, `TWITTER_URL` | Footer channel links |
| `CONTACT_EMAIL`       | Public email shown on Contact and Press pages       |
| `NEWSLETTER_ENDPOINT` | Footer newsletter signup (POST `{ email }`)        |
| `API_BASE_URL`        | Future backend / CMS                               |

Only the variables listed in `envPrefix` in `vite.config.ts` reach the browser, and everything that does is public. **Never put secret keys in `.env`.**

## Project structure

```
src/
  assets/       Images and icons exported from Figma
  components/   Shared UI (Header, Footer, Button, cards, IntroScreen…)
  config/       Site-wide settings read from .env
  data/         Content such as the games list (swap for a CMS/API later)
  pages/        One file per route
  services/     Calls to external services (newsletter…)
  styles/       Global CSS (tokens, reset) and shared UI classes
  utils/        Small helpers (class names, intro sound, intro state)
  lib/          Figma shader runtime — vendored, do not edit
```

## Styling

- **CSS Modules:** each component has a matching file, e.g. `Footer.tsx` + `Footer.module.css`.
  Class names are scoped to that component automatically, so they never clash.
- **Global styles** (`src/styles/global.css`): design tokens as CSS variables (`--lime`, `--ink`, …),
  base reset, the `.container` page gutter and `.sr-only`.
- **Shared building blocks** (`src/styles/ui.module.css`): page titles, filter pills, fact sheets.
- Breakpoints: `640px` (sm), `768px` (md), `1024px` (lg), `1280px` (xl), always `min-width`.
- Combine classes with `cx()` from `src/utils/cx.ts`: `className={cx(styles.card, isActive && styles.active)}`.

## Editing content

- **Games:** `src/data/games.ts`
- **News:** `src/data/news.ts` · **Studio facts:** `src/data/studio.ts` · **Legal text:** `src/data/legal.ts`
- **Team, page copy:** the lists at the top of each file in `src/pages/`
- **Images:** replace files in `src/assets/images/` keeping the same names

---

© 2026 Brown Sheep Creatives. All rights reserved.
