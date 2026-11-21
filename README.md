# Brown Sheep Creatives — Website

Official website of **Brown Sheep Creatives**, an indie game studio building gritty, high-octane rebellious games.

Built with React, TypeScript, Vite and CSS Modules, implemented from the studio's Figma design.

## Pages

| Route        | Page                                                        |
| ------------ | ----------------------------------------------------------- |
| `/`          | Home: hero, featured games, services, team, testimonials    |
| `/games`     | Games catalog with filters, flagship title, upcoming project |
| `/manifesto` | Studio principles                                           |
| `/the-pack`  | Team, culture and careers                                   |
| `/games/:slug` | Game page: trailer, features, gallery, press quotes, stores |
| `/news`, `/news/:slug` | Announcements, devlogs and patch notes            |
| `/press`     | Press kit: fact sheet, logos, screenshots                   |
| `/contact`   | Contact form (business, press, support, careers)            |
| `/privacy`, `/terms`, `/cookies` | Legal pages (placeholder text)          |

> **All content is dummy data** (games, stats, quotes, news, legal text). Search engines are blocked
> (`public/robots.txt` + `noindex`) until `SITE_INDEXABLE=true` at launch.

First-time visitors see an arcade-style intro with sound (`src/components/IntroScreen.tsx`).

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

## Configuration

Settings live in `.env` (never committed). See `.env.example` for the full list:

| Variable              | Used for                                           |
| --------------------- | -------------------------------------------------- |
| `DISCORD_URL`, `STEAM_URL`, `ITCH_URL`, `TWITTER_URL` | Footer channel links |
| `CONTACT_EMAIL`       | "Enlist project" / "Hijack the role" buttons       |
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
