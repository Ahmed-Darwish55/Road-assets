# Road Docs Hub

The team's reference site for road systems: documents, presentations and the team. React 18 + TypeScript + Vite, with GSAP for motion and three.js for the 3D road on the home page. Arabic (RTL) and English, light and dark.

## Run

```bash
npm install
cp .env.example .env.local   # optional: every value has a default
npm run dev                  # http://localhost:5173
npm run build                # type-check, then build to dist/
npm run preview
```

## Structure

```
src/
  app/            App shell, routes, PreferencesProvider (language, theme, docs view), ErrorBoundary
  assets/images/  Images imported by the app (Vite fingerprints them)
  components/
    ui/           Generic pieces: Button, Icon, PillToggle, SegmentedControl, Chips, SearchInput,
                  PageHeader, SectionBand, EmptyState, NotFound
    layout/       Nav, ViewerLayout (+ EmbeddedPage)
    road/         SignCard and SignGrid: anything with a destination, drawn as a highway sign
    media/        MediaCard and MediaGrid: a card led by a large screenshot (used by presentations)
  config/env.ts   Every environment value, parsed and typed in one place
  data/           All content as JSON: docs, categories, decks, team, i18n/ar + i18n/en
  features/
    home/         HomePage, Hero, HeroScene (flat SVG), HeroScene3D (three.js), road.ts (shared geometry)
    docs/         DocsPage, DocViewer, DocsSidebar, DocSign, ViewToggle, registry
    decks/        DecksPage, DeckViewer, registry
    team/         TeamPage, OrgChart, RoadLanes, Badge, Wearer, Cv, IdCard, Person, usePendulum, registry
  hooks/          useDocumentTitle
  lib/            motion (GSAP helpers), i18n, storage
  styles/         One CSS file per area, imported in order by index.css
  types/          Shared types
public/pages/     Standalone HTML documents, shown inside the viewer
public/decks/     Standalone presentations
```

Imports use the `@/` alias for `src/`.

## Content lives in JSON

| To change | Edit |
|---|---|
| A document card | `src/data/docs.json` (`src` is its folder under `public/pages/`) |
| Categories and their colours | `src/data/categories.json` |
| A presentation | `src/data/decks.json` (`src` is its folder under `public/decks/`) |
| A team member | `src/data/team.json`; the photo goes in `src/assets/images/team/` and `photo` is its file name |
| Any interface text | `src/data/i18n/ar.json` and `en.json` (`{n}` style placeholders are filled by `t("key", { n })`) |

A document can also be a React page: leave `src` out of its entry in `docs.json` and register the component in `src/features/docs/registry.ts` (`REACT_PAGES`).

## Environment

See `.env.example`. Only `VITE_*` values reach the browser, so no secret may go in them.

| Variable | Default | Purpose |
|---|---|---|
| `VITE_PAGES_BASE` | `/pages` | Where standalone documents are served from |
| `VITE_DECKS_BASE` | `/decks` | Where presentations are served from |
| `VITE_DEFAULT_LANG` | `ar` | Language on a first visit |
| `VITE_DEFAULT_THEME` | `system` | Theme on a first visit |
| `VITE_HERO_3D` | `true` | `false` shows the flat road instead of the three.js scene |

## Performance notes

- Every page except the home page is a lazy route chunk; `react`, `gsap` and `three` are separate long-lived chunks.
- three.js is downloaded only when the 3D hero is shown. It renders only while on screen and the tab is in front, caps the pixel ratio at 2, and falls back to the SVG road without WebGL.
- `prefers-reduced-motion` turns every animation off.

## Routes

`/` home · `/docs` · `/presentations` · `/presentations/:slug` · `/team` · `/team/:id` · `/:slug` a document (`/road-assets-tree`, `/tomtom-travel-time`, `/admin-boundaries-map`).

## Deploy

Vercel builds with `npm run build` and serves `dist/`; `vercel.json` sends every path except `pages/`, `decks/` and `assets/` to the app.
