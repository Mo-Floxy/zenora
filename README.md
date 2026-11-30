# ZENORA — Travel Beyond Limits.

**Live preview:** https://zenora-teal.vercel.app · **Source:** https://github.com/Mo-Floxy/zenora

A premium travel discovery and booking platform. React + Vite frontend, Express + MySQL backend,
Bootstrap 5 and a custom design system built around the exact ZENORA palette.

## Current status: Phase 3 complete

Phase 1 delivers the project foundation, brand system, responsive navigation and the complete
homepage:

- Full-screen cinematic hero with a functional glass search panel (destination, dates, travellers,
  rooms) that passes criteria to the explorer route.
- Trending destinations (8 sample destinations), featured experiences (6 themes), Why ZENORA,
  travel inspiration stories, newsletter and full footer.
- Sticky responsive navbar, mobile menu, route map, loading/error/empty states and accessible
  interactions.
- An Express API skeleton with a health endpoint. REST APIs, JWT auth, MySQL, bookings, maps and
  admin are intentionally **not** implemented yet.

Phase 2 adds the destination explorer and sample destination guides:

- Searchable, filterable and sortable explorer at `/explore` and `/destinations`, preserving the
  criteria submitted from the homepage.
- Destination detail pages with overview, highlights, practical facts, photo gallery and related
  places at `/destinations/:slug`.
- All browsing still reads clearly-labelled demo content through `client/src/services/catalog.js`;
  no live availability, inventory or bookings are represented.

Phase 3 adds hotel discovery and sample stay guides:

- Searchable, filterable and sortable stays at `/hotels`, with destination, accommodation type,
  amenity, capacity, rating, budget and sorting controls.
- Stay detail pages at `/hotels/:slug` with overview, comforts, sample room types, policies, photo
  gallery and related properties.
- Booking and availability remain deliberately unimplemented until the REST API and booking flow.

> All content in `client/src/data/demo.js` is temporary, clearly-labelled sample content used to
> design the interface. It is not the application's data source. Phase 4 moves it into MySQL seed
> scripts and pages read it through `client/src/services/catalog.js`. No live availability,
> real pricing or confirmed bookings are represented.

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Setup, branding, navigation, homepage | ✅ Complete |
| 2 | Destination explorer + destination details | ✅ Complete |
| 3 | Hotel discovery + hotel details | ✅ Complete |
| 4 | Express REST APIs + MySQL integration | ⬜ Next |
| 5 | Authentication + user dashboard | ⬜ |
| 6 | Booking workflow + payment provider structure | ⬜ |
| 7 | Interactive maps + virtual experiences | ⬜ |
| 8 | Admin dashboard, testing, deployment preparation | ⬜ |

Routes for later phases currently render an honest “arriving in phase X” screen so that no link is
decorative and no incomplete feature claims to be live.

## Run locally

```bash
npm install
cp server/.env.example server/.env
cp client/.env.example client/.env.local
npm run dev          # API on :4180, client on :5180
```

Other scripts:

```bash
npm run build        # production client build
npm run qa            # renders the build in headless Chrome and checks flows
npm run check         # build + QA
npm run dev:client
npm run dev:server
npm run start        # production API
```

`npm run qa` requires Google Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`.
It writes desktop and mobile screenshots to the local temp folder.

## Deployment

`vercel.json` deploys the Vite frontend from this npm workspace (`client/dist`). The Express API is
not deployed in Phase 1; it will be connected in Phase 4 and adapted for the chosen hosting model
then. Environment variables must be configured in the Vercel dashboard — never committed.

## Structure

```
zenora/
├── client/
│   ├── public/
│   └── src/
│       ├── components/   layout, search and reusable UI
│       ├── data/         temporary Phase 1 demo content
│       ├── hooks/        reusable form/state hooks
│       ├── layouts/      public layout
│       ├── pages/        route pages
│       ├── routes/       route map
│       ├── services/     API-ready catalog layer
│       └── styles/       theme, homepage, pages, responsive
└── server/
    └── src/              Express entry point (API routes added in Phase 4)
```

## Brand palette

Midnight Navy `#071B2C` · Deep Ocean `#0B3444` · Aurora Teal `#13C8B4` · Arctic Cyan `#65E6F0` ·
Cloud White `#F5FAFC` · Soft Silver `#B9C9D2` · Sunset Coral `#FF896D` · Golden Sand `#E9C98B`.

Photography is served from Unsplash image URLs for development. Production should use licensed,
self-hosted or properly attributed imagery.
