# The World Meditates

A mobile UI/UX prototype for a meditation and wellness app connecting personal calm, global breathing, and humanitarian action.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Mobile artifact `world-meditates`: Expo Router (React Native + Web)

## Where things live

- `artifacts/world-meditates/` — the Expo mobile artifact (slug: `world-meditates`, previewPath: `/`)
  - `constants/colors.ts` — cosmic dark + gold + sunrise design tokens (single premium palette, no light/dark toggle)
  - `constants/mockData.ts` — all mock data: emotions, meditations, wellness circles, yogis, conscious matches, help categories/requests, global stats
  - `components/` — reusable UI: `BreathingOrb`, `GlassCard`, `CinematicCard`, `EmotionChip`, `MeditationCard`, `CircleCard`, `YogiCard`, `MatchCard`, `HelpRequestCard`, `HelpCategoryChip`, `PillButton`, `SectionHeader`
  - `app/(tabs)/` — 5 bottom tabs: Home, Meditate, World, Community, Profile
  - `app/sos-calm.tsx` — SOS Calm modal (warm sunrise/purple gradient, distinct from the app's cosmic dark background by design)
  - `app/angels-in-action.tsx` + `app/report-help.tsx` — humanitarian help-reporting flow

## Architecture decisions

- This app is an explicit UI/UX-only prototype: no backend, auth, database, geolocation, camera upload, or matching algorithm. All actions (publishing a help report, joining circles, etc.) are local component state only and do not persist across reloads.
- SOS Calm intentionally breaks from the app's cosmic dark palette to a warm sunrise/gold gradient — calming, never red, per the brief's explicit instruction.
- Angels in Action and SOS Calm are both surfaced from the World tab (and Profile quick access) as parallel "ways to reach out," per the brief.

## Product

Three pillars: SOS Calm (immediate emotional support with guided breathing + grounding exercise), Angels in Action (humanitarian help-reporting with mock photo/location/category), and Community (Wellness Circles, Yogis & Meditators, Conscious Match). Home surfaces all three via cinematic cards plus an emotional check-in and a global breathing counter.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always confirm an artifact's actual workflow name via `listWorkflows()` before calling `restart_workflow` — it is NOT the artifact slug. It follows the pattern `artifacts/<slug>: <service-name>` (e.g. `artifacts/world-meditates: expo`).

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
