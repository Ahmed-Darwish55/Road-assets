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
  app/            App shell: providers, router, error boundary
  components/     Reusable UI with no knowledge of any project
    ui/           Button, Chips, SearchInput, SegmentedControl, PageHeader…
    layout/       HubLayout, Nav, ViewerLayout
    media/        MediaCard, MediaGrid
    road/         SignCard, SignGrid
  features/       One folder per screen of the hub
    home/  docs/  decks/  team/
    deck/         The presentation player (see below)
  projects/       DATA ONLY — one folder per project
    index.ts      Registry: finds every project folder, exposes the active one
    road-assets/
      project.json  docs.json  categories.json  decks.json  team.json
      team/photos/
      decks/rga-command-centre/   deck.json · assets/ · index.ts
  locales/        The hub's own wording (ar, en); a project can override any line
  hooks/  lib/  config/  styles/  types/
public/pages/     Standalone HTML documents, shown inside the hub's viewer
```

## Everything a project says lives in its JSON

| To change… | Edit |
|---|---|
| Hub name, hero lines | `projects/<id>/project.json` → `strings` |
| Documents and their categories | `docs.json`, `categories.json` |
| Presentations on the Presentations tab | `decks.json` |
| Team members | `team.json` (+ `team/photos/`) |
| Slides of a presentation: order, chapter, titles | `decks/<slug>/deck.json` → `slides` |
| Lists and figures shown on the slides | `decks/<slug>/deck.json` → `content` |
| Header brand, button labels of the player | `decks/<slug>/deck.json` → `brand`, `ui` |

A new project is a new folder under `src/projects`; set `VITE_PROJECT` to its name.

## The presentation player (`features/deck`)

```
Deck.tsx               <Deck definition={…}/> — renders the shell, starts the engine
components/            DeckFrame, DeckHeader, RoadTimeline, AppsDock, AppWindow, PermitModal, MadarMark
hooks/                 useDeckEngine (mount / destroy) · useIsolatedStyles (the deck's CSS is the only CSS while it plays)
engine/
  types.ts             The typed boundary: DeckFile, DeckDefinition, DeckContext, SceneDef
  createDeck.ts        Builds one deck instance and returns { go, next, prev, destroy }
  core/                dom helpers · icon set · icon/JSON maps
  runtime/             mount · island (notch) · navigation · theme · permit · apps · counter · rail · boot
scenes/                One module per slide design; index.ts is the library
styles/deck.css
```

How it fits together:

1. `deck.json` lists slides: `{ "scene": "challenges", "chapter": 3, "eyebrow": "…", "title": "…" }`.
2. Each scene module returns its markup and an `on(tl, sc)` function that builds its GSAP timeline.
   The header comment of every scene says which `content` keys it reads.
3. `createDeck` gives every module one `deck` context object. Modules publish what others need on it,
   so nothing lives in module scope and a deck can be mounted, destroyed and mounted again.
4. Reordering, removing or retitling slides is a JSON edit. A new slide design is a new file in `scenes/`.

Known debt, stated plainly: the engine and scene modules were ported from the standalone deck and carry
`// @ts-nocheck`; their public boundary (`engine/types.ts`) is typed, their insides are not yet. Text that is
part of a drawing (labels inside an SVG illustration) is still in the scene file, not in JSON. `deck.css` is one file.

## Environment

See `.env.example`. Only `VITE_*` values reach the browser, so no secret may go in them.

| Variable | Default | Purpose |
|---|---|---|
| `VITE_PAGES_BASE` | `/pages` | Where standalone documents are served from |
| `VITE_DECKS_BASE` | `/decks` | Only for a standalone HTML deck (`decks.json` → `src`) |
| `VITE_PROJECT` | first folder | Which folder under `src/projects` this build serves |
| `VITE_DEFAULT_LANG` | `ar` | Language on a first visit |
| `VITE_DEFAULT_THEME` | `system` | Theme on a first visit |
| `VITE_HERO_3D` | `true` | `false` shows the flat road instead of the three.js scene |

## Performance notes

- Every page except the home page is a lazy route chunk; `react`, `gsap` and `three` are separate long-lived chunks.
- three.js is downloaded only when the 3D hero is shown. It renders only while on screen and the tab is in front, caps the pixel ratio at 2, and falls back to the SVG road without WebGL.
- A presentation is two chunks fetched when it is opened: the player, and the project's deck (scenes, JSON, data-model trees).
- `prefers-reduced-motion` turns every animation off.

## Routes

`/` home · `/docs` · `/presentations` · `/presentations/:slug` · `/team` · `/team/:id` · `/:slug` a document (`/road-assets-tree`, `/tomtom-travel-time`, `/admin-boundaries-map`).

## Deploy

Vercel builds with `npm run build` and serves `dist/`; `vercel.json` sends every path except `pages/`, `decks/` and `assets/` to the app.
