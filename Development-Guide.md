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
| Edge-shared type-check | `npm run typecheck:edge-shared` | Type-checks `supabase/functions/_shared/` under Deno (also runs in CI) |
| E2E | `npm run e2e` | Playwright specs, chromium + firefox (needs the dev server running) |
| E2E (Chromium only) | `npm run e2e:chromium` | Faster local loop |
| E2E (accessibility) | `npm run e2e:a11y` · `e2e:a11y:baseline` | axe gate over every route in light + dark mode; regenerate the baseline JSON |
| E2E (Supabase) | `npm run e2e:supabase` | The DB-dependent specs (needs `npm run db:start`) |
| E2E helpers | `npm run e2e:ui` · `e2e:headed` · `e2e:debug` · `e2e:codegen` · `e2e:report` | Playwright UI/headed/debug/codegen/report |
| Local Supabase | `npm run db:start` · `db:stop` · `db:reset` · `db:status` | Start/stop/reset/inspect the local stack |
| Edge runtime repair | `npm run edge:fix` | Recreates a local edge-runtime container whose functions mount detached (503 `BootError`) |
| Load tests | `npm run loadtest` · `loadtest:smoke` · `:stress` · `:spike` · `:soak` | k6 backend load profiles (see `k6/README.md`) |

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
- Tests live next to their source (`foo.ts` → `foo.test.ts`) or in a `__tests__/` subdirectory.
- Use `src/test-utils/renderWithProviders.tsx` to render components that need React Context.
- Don't mock `localStorage` globally — tests use jsdom's implementation. Mock other browser APIs (Speech Recognition, MediaRecorder) at the top of the file, not inside tests.
- `src/locales/__tests__/usedKeys.test.ts` fails when a literal `t('…')` key is missing from any of the five locale files; an inline English default does not exempt it.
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
- Projects in `playwright.config.ts`: `chromium`, `firefox`, `webkit`, `mobile-chrome` (mobile layout), `chromium-fake-media` (real audio recording for speaking sessions), `supabase` (DB-dependent specs — `npm run e2e:supabase`, needs `npm run db:start`), `a11y` (axe gate) and `quarantine` (re-tests quarantined specs).
- Specs use a Page Object Model in `e2e/pages/` and shared fixtures/factories in `e2e/fixtures/`.
- `src/__tests__/playwrightProjects.test.ts` fails if a spec is not run by any project, or if an `npm run e2e:*` script names a project that doesn't exist.

### Accessibility gate

`e2e/specs/51-a11y.spec.ts` runs axe-core (WCAG 2.0/2.1/2.2 A + AA and best-practice rules) against every route in `A11Y_ROUTES` (`e2e/fixtures/a11y.fixture.ts`), in light and dark mode, and fails on **serious/critical** violations. Known debt is recorded in `e2e/a11y-baseline.json`; a new rule, a new route or a growing node count fails the job. Add every new route to `A11Y_ROUTES`. Re-baseline only for deliberately accepted debt: `A11Y_UPDATE_BASELINE=1 npm run e2e:a11y && npm run e2e:a11y:baseline`. `A11Y_STRICT=1 npm run e2e:a11y` ignores the baseline.

---

## Linting & formatting

ESLint (`eslint.config.js`) uses `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` (catches patterns that break Vite HMR), plus project rules in `eslint/rules/` that cap how many `AppContext` domain hooks a component or a test's `renderHook` may combine (`max-domains-in-component`, `max-domains-in-render-hook`). Prettier handles formatting; both run on staged files at commit time.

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

It is the single gate, and also runs on the merge queue (`merge_group`), weekly and on manual dispatch:

1. **Dependency Review** (security, PRs)
2. **Type-check, Lint & Test** — type-check → lint → format check → unit tests with coverage (thresholds enforced); uploads JUnit results for flaky-test detection. A separate job publishes the coverage badge.
3. **E2E (1/2, 2/2)** — sharded Playwright run inside the official Playwright container (chromium/firefox/webkit/fake-media/mobile), then **E2E Report** merges the shards
4. **E2E — Supabase Integration** — the DB-dependent specs against a real migrated local stack
5. **E2E — Accessibility (axe)** — the a11y gate described above
6. **Bundle Analysis** — bundle-size check (guards the landing-page split)
7. **`deploy-pages` / `deploy-hestiacp`** — on pushes to `main` only, after every job above passed, and only when the push changed app files

Other workflows: `codeql.yml` (security scanning), `lighthouse.yml` (perf audit), `deploy.yml` / `deploy-hestiacp.yml` (manual deploys that skip CI), `load-test.yml` (weekly k6 run), `e2e-quarantine.yml` (weekly flaky-test check), `capture-wiki-screenshots.yml` (refreshes this wiki's screenshots), `dependabot-auto-merge.yml`.

### Flaky-test quarantine

A flaky test is quarantined, never deleted:

- **E2E spec** — add it to `e2e/quarantine.json` (`{ "spec": "04-grading.spec.ts", "since": "YYYY-MM-DD", "reason": "…" }`). It is then excluded from every gating project.
- **Unit test** — add it to `quarantine-unit.json` (`{ "id": "<title substring>", "file": "src/…test.ts", "since": "YYYY-MM-DD", "reason": "…" }`) **and** wrap it as `it.skipIf(isQuarantined('<id>'))(…)` from `src/test-utils/quarantine.ts`. A JSON entry without the marker skips nothing.

The weekly **Quarantine Check** workflow re-tests quarantined items, opens a PR to unquarantine stable ones, proposes quarantining tests that keep failing in CI (`scripts/ci-quarantine-detect.py`), and maintains a *Flaky test quarantine report* issue. `QUARANTINE_DISABLED=1 npm test` runs quarantined unit tests too.

---

## Working with Supabase locally

```bash
npm run db:start        # starts PostgreSQL + Auth + Storage (requires Docker)
npm run db:reset        # drops everything and re-applies all migrations
```

- Supabase Studio: http://127.0.0.1:54323
- Paste the printed URL + anon key into **Settings → Administration → Database**, or `.env.local` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
- Edge functions: `npm run edge:fix` if every `/functions/v1/*` call returns 503 after the project directory moved.
- Migration rules (see `supabase/CLAUDE.md`): sequential `NNN_` names, `IF NOT EXISTS` guards, never edit an applied migration — create a new one, and always run `npm run db:reset` to verify a new migration applies cleanly.

See [Supabase Sync](Supabase-Sync) for the schema reference and edge functions.

---

## Working with the state layer

All application state lives in `AppContext` (`src/context/AppContext.tsx`), which reads/writes persistence via `src/store/storage.ts`.

- Read state through the seven domain hooks, one per slice you need: `useRoster()` (students, classes, student rubrics, attachments), `useAuthoring()` (rubrics, grade scales, comment/question banks, templates), `useAssessment()` (tests, peer/self-assessments, speaking sessions, analysis results), `useEssays()` (essays, messages, news flashes), `useFlashcards()`, `useSettings()` and `usePlatform()` (auth, database connection, schools, backup).
- The old merged `useApp()` hook is gone (a surface test stops it coming back). Pages that need many slices use `useStoreSelector` from `src/context/useStore` so they re-render only when a selected slice changes; components that only dispatch use the stable `useStoreActions`. The `max-domains-in-component` lint rule flags a component that subscribes to more than three domain hooks.
- Dispatch actions through the provided setter functions; **do not write to `localStorage` directly from components**.
- **Storage rule:** while a Supabase connection is live, localStorage is only written when offline (`isOffline()`); connected edits go through `StorageSync.pushOne`. Don't reintroduce code that writes full entity arrays to localStorage unconditionally.
- For tests, use `renderWithProviders`, which wraps components in a pre-seeded `AppContext`.

---

## Adding a new page / route

1. Create `src/pages/MyPage.tsx`.
2. Add the route in `src/App.tsx` inside the `<Routes>` block (keep it lazy-imported). Public share-code routes that must work without the app context are registered in `src/main.tsx` instead.
3. Add a navigation entry in `src/components/Layout/Sidebar.tsx` (and optionally `Topbar.tsx`).
4. Add translation keys for the page title and any UI strings to **all** locale files.
5. **Docs triad:** update the in-app **Docs page** (`src/pages/DocsPage.tsx` route map), the **README** feature list, and the **landing page** feature cards where relevant — the project convention is that all three stay in sync with what ships.
6. Add the route to `A11Y_ROUTES` in `e2e/fixtures/a11y.fixture.ts` (the baseline-integrity test fails otherwise), and an e2e spec if it has a meaningful user flow.

---

## Adding translations

See [Internationalisation](Internationalisation). New user-facing strings must be added to **all five** locales (`en`, `nl`, `fr`, `de`, `es`) at the same time as the code — CI enforces parity.
