# Development Guide

For developers working on the Rubric Maker codebase.

## Starting the dev server

```bash
npm run dev
```

Vite starts a local server at [http://localhost:5173](http://localhost:5173) with hot-module replacement. Most changes appear immediately without a reload.

---

## Available scripts

| Script | Command | Description |
|---|---|---|
| Dev server | `npm run dev` | Local development server (HMR) |
| Production build | `npm run build` | `tsc` then Vite production bundle → `dist/` |
| Bundle analysis | `npm run build:analyze` | Build with `ANALYZE=1` — emits `dist/stats.html` |
| Preview build | `npm run preview` | Serve `dist/` locally (http://localhost:4173) |
| Type-check | `npm run typecheck` | `tsc --noEmit` — no output means success |
| Full check | `npm run check` | typecheck + lint + format check + unit tests (the pre-push gate) |
| Lint | `npm run lint` | ESLint over `src/` |
| Format | `npm run format` / `npm run format:check` | Prettier write / check over `src/` |
| Test (once) | `npm run test` | Vitest in run mode (no watch) |
| Test (UI) | `npm run test:ui` | Vitest browser UI for interactive testing |
| Coverage | `npm run coverage` | Tests + coverage report (thresholds: 65% lines/statements, 60% functions, 58% branches) |
| E2E | `npm run e2e` | Playwright specs (needs the dev server running) |
| E2E (Supabase) | `npm run e2e:supabase` | The DB-dependent specs (needs `npm run db:start`) |
| E2E helpers | `npm run e2e:ui` · `e2e:headed` · `e2e:debug` · `e2e:codegen` · `e2e:report` | Playwright UI/headed/debug/codegen/report |
| Local Supabase | `npm run db:start` · `db:stop` · `db:reset` · `db:status` | Start/stop/reset/inspect the local stack |

Husky pre-commit hooks run `lint-staged` (ESLint `--fix` + Prettier on staged files); a pre-push hook runs the whole-project type-check. Don't bypass with `--no-verify` — fix the underlying issue.

---

## Unit testing (Vitest)

```bash
npm run test           # full suite once
npm run coverage       # coverage report in coverage/
npx vitest run src/utils/gradeCalc.test.ts        # one file
npx vitest run -t "substring"                     # one test
```

- jsdom environment with globals; setup in `src/vitest.setup.ts`.
- Tests are co-located in `__tests__/` subdirectories next to their source.
- Use `src/test-utils/renderWithProviders.tsx` to render components that need React Context.
- Mock browser APIs (localStorage, Speech Recognition) at the top of the file, not inside tests.
- Keep tests focused: one behaviour per `it()`.
- Coverage thresholds are enforced in `vite.config.ts` — keep them green, or raise them, never lower.

## E2E testing (Playwright)

```bash
npm run dev            # terminal 1 — dev server on :5173
npm run e2e            # terminal 2 — all specs (chromium + firefox)
npm run e2e -- e2e/specs/04-grading.spec.ts   # one spec
npm run e2e:ui         # interactive UI mode
```

- Specs live in `e2e/specs/` (numbered: grading, export, supabase sync, offline, marketplace, live monitor, flashcards, …).
- Additional Playwright projects: `mobile-chrome` (mobile layout), `chromium-fake-media` (real audio recording for speaking sessions), and `supabase` (DB-dependent specs — run with `npm run e2e:supabase`, used in CI against a real migrated stack).

---

## Linting & formatting

ESLint (`eslint.config.js`) uses `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` (catches patterns that break Vite HMR). Prettier handles formatting; both run on staged files at commit time.

```bash
npm run lint
npx eslint src --fix
npm run format
```

---

## TypeScript

```bash
npm run typecheck
```

Runs `tsc --noEmit` over the whole project. The project targets **ESNext** with `strict` mode. All new code should be fully typed — avoid `any` (the codebase has a strict `no-explicit-any` policy outside test fixtures).

---

## Project structure at a glance

```
src/
├── components/    # Reusable UI components, each with __tests__/ folders
├── pages/         # Top-level route components (one per route, lazy-loaded)
├── context/       # React Context (AppContext — 7 domain contexts, ToastContext)
├── hooks/         # Custom React hooks
├── services/      # External integrations + the database sync layer (lazyDb.ts)
├── store/         # localStorage persistence layer + pending-sync queue
├── utils/         # Pure, tested logic (grade calc, exports, OCR, aggregators)
├── types/         # Shared TypeScript type definitions
├── data/          # Static data (CEFR descriptors/lists, VO tracks, templates)
└── locales/       # i18n translation files (en, nl, fr, de, es)
```

See [Architecture](Architecture) for the detailed breakdown.

---

## CI pipeline

`.github/workflows/ci.yml` runs on every push and PR:

1. **Dependency review** (security) — ahead of the main CI job
2. **CI job** — type-check → lint → format check → unit tests with coverage (thresholds enforced), plus a coverage PR comment
3. **Bundle job** — bundle-size check (guards the landing-page split)
4. **E2E job** — Playwright specs (including the Supabase-integration specs against a real migrated stack)
5. **`deploy-pages` job** — on `main` only, after all checks pass, publishes to GitHub Pages

Other workflows: `codeql.yml` (security scanning), `lighthouse.yml` (perf audit), `deploy.yml` (manual Pages deploy), `deploy-vps.yml` / `deploy-hestiacp.yml` (self-hosted deploys), `e2e-quarantine.yml` + `scripts/ci-quarantine-detect.py` (auto-quarantining flaky e2e specs).

**Quarantine convention:** if a test proves flaky, quarantine it (see `quarantine-unit.json` / the e2e quarantine workflow) rather than deleting it — the quarantine tooling tracks and re-promotes stable tests automatically.

---

## Working with Supabase locally

```bash
npm run db:start        # starts PostgreSQL + Auth + Storage (requires Docker)
npm run db:reset        # drops everything and re-applies all migrations
```

- Supabase Studio: http://127.0.0.1:54323
- Paste the printed URL + anon key into **Settings → Administration → Database**, or `.env.local` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
- Migration rules (see `supabase/CLAUDE.md`): sequential `NNN_` names, `IF NOT EXISTS` guards, never edit an applied migration — create a new one, and always run `npm run db:reset` to verify a new migration applies cleanly.

See [Supabase Sync](Supabase-Sync) for the schema reference and edge functions.

---

## Working with the state layer

All application state lives in `AppContext` (`src/context/AppContext.tsx`), which reads/writes persistence via `src/store/storage.ts`.

- Read state through the domain contexts (`useSettings`, `useRoster`, `useRubrics`, `useGrades`, …) — never `useContext(AppContext)` directly for whole-state reads.
- Dispatch actions through the provided setter functions; **do not write to `localStorage` directly from components**.
- **Storage rule:** while a Supabase connection is live, localStorage is only written when offline (`isOffline()`); connected edits go through `StorageSync.pushOne`. Don't reintroduce code that writes full entity arrays to localStorage unconditionally.
- For tests, use `renderWithProviders`, which wraps components in a pre-seeded `AppContext`.

---

## Adding a new page / route

1. Create `src/pages/MyPage.tsx`.
2. Add the route in `src/App.tsx` inside the `<Routes>` block (keep it lazy-imported).
3. Add a navigation entry in `src/components/Layout/Sidebar.tsx` (and optionally `Topbar.tsx`).
4. Add translation keys for the page title and any UI strings to **all** locale files.
5. **Docs triad:** update the in-app **Docs page** (`src/pages/DocsPage.tsx` route map), the **README** feature list, and the **landing page** feature cards where relevant — the project convention is that all three stay in sync with what ships.
6. Add an axe/accessibility page test if the page renders UI, and an e2e spec if it has a meaningful user flow.

---

## Adding translations

See [Internationalisation](Internationalisation). New user-facing strings must be added to **all five** locales (`en`, `nl`, `fr`, `de`, `es`) at the same time as the code — CI enforces parity.
