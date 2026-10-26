# Development Roadmap

## 🎯 Overview

> **Status, October 2026:** the live roadmap is now the **Roadmap project board** on GitHub ([NesiciCoding → Projects](https://github.com/NesiciCoding?tab=projects)), and new phases are added there (e.g. by `scripts/roadmap/add-efl-test-builder-phases.sh`). This page is kept as the narrative history. Statuses below were re-checked against merged pull requests on 26 Oct 2026; for anything newer, the board is authoritative.

RubricMaker is a rubric and grading app for teachers: **self-hostable with full functionality** (Supabase backend for persistence, sync, multi-device and multi-teacher features) and **offline-capable with reduced capabilities** — without a Supabase connection it still runs entirely from browser `localStorage`, but cloud-only features (collaboration, student portal, multi-device access) are unavailable. This roadmap lists completed phases first (newest at the top of that section is the most recently shipped), then planned work.

The app is currently deployed and used within a single school. Several deferred/future items below (multi-tenant marketplace, LMS integration, public reporting APIs) are explicitly lower priority until there's a second school or an external integration partner to design against.

---

## ✅ Completed Phases

### Phases 0–12: Early Development (MVP through initial hardening)
Foundational build-out, condensed for length — from first launch through the app's first usability, admin, and portability passes. Full detail lives in each PR.

- **0 — MVP & Core Features.** Rubric builder, interactive grading, CEFR framework, essays, analytics, multi-format export, student portal, offline-first localStorage architecture, basic theming.
- **1 — Cloud Sync & Collaboration** ([PR #128](https://github.com/NesiciCoding/RubricMaker/pull/128)). Sync conflict resolution (LWW merge), Cambridge English framework mapping, one-click theme bundles.
- **2 — Infrastructure Stabilization** ([PR #131](https://github.com/NesiciCoding/RubricMaker/pull/131)). Multi-device e2e tests, LWW extended to every editable collection, wiki documentation pass.
- **3 & 3.5 — EFL Classroom Enhancements** ([PR #134](https://github.com/NesiciCoding/RubricMaker/pull/134)–[#136](https://github.com/NesiciCoding/RubricMaker/pull/136), [#140](https://github.com/NesiciCoding/RubricMaker/pull/140), [#143](https://github.com/NesiciCoding/RubricMaker/pull/143)). Speaking session recordings, vocabulary profiling dashboard, peer review analytics, full testing environment, hot-text/cloze questions, standalone essays workspace.
- **4 — Admin & School Operations** ([PR #144](https://github.com/NesiciCoding/RubricMaker/pull/144)–[#146](https://github.com/NesiciCoding/RubricMaker/pull/146)). Multi-class statistics, activity dashboard, roles + RLS + retention/audit log, CSV roster sync, self-hosting ops docs.
- **5 — UI/UX Polish** ([PR #147](https://github.com/NesiciCoding/RubricMaker/pull/147)–[#153](https://github.com/NesiciCoding/RubricMaker/pull/153)). Mobile grading, WCAG 2.1 AAA contrast + a11y test coverage, page tours/tooltips, skeleton loading states.
- **6 — Strategic Features** ([PR #157](https://github.com/NesiciCoding/RubricMaker/pull/157)). Rule-based student learning paths, school-scoped rubric marketplace, CSV roster-import auto-detection, test summary export, consolidated report card export. (LTI and a public/cross-tenant marketplace scoped down before implementation — see "Deferred Indefinitely" below.)
- **7 — Longitudinal & Historical Insight** ([PR #159](https://github.com/NesiciCoding/RubricMaker/pull/159)). Multi-year student class history, rubric version diffing, standards coverage gap analysis.
- **8 — Collaboration & Department Workflow** ([PR #160](https://github.com/NesiciCoding/RubricMaker/pull/160)). Co-grading/moderation queue, department-shared rubric/comment-bank libraries, grading task assignment, drag-and-drop reordering, cohort-based filtering.
- **9 & 9.5 — Accessibility, Reach & Visual Refresh** ([PR #202](https://github.com/NesiciCoding/RubricMaker/pull/202)–[#226](https://github.com/NesiciCoding/RubricMaker/pull/226), [#237](https://github.com/NesiciCoding/RubricMaker/pull/237)). RTL-ready CSS logical properties, installable offline PWA, dyslexia-friendly reading mode, expanded essay exports (Markdown/DOCX/PDF); two-tier navigation redesign, "Warm Scholar" re-skin, deeper per-student CEFR profiles, live-session nudges, full UX audit (23 findings, all resolved), offline-storage rule fix ([PR #175](https://github.com/NesiciCoding/RubricMaker/pull/175)).
- **10 — Improved Searching & Querying** ([PR #227](https://github.com/NesiciCoding/RubricMaker/pull/227)–[#231](https://github.com/NesiciCoding/RubricMaker/pull/231)). Global spotlight search, global active-class selector, Statistics custom views, dedicated export-page student selector.
- **11 — Data Portability & School-System Interop** ([PR #238](https://github.com/NesiciCoding/RubricMaker/pull/238)). Gradebook export presets (Magister/SOMtoday), calendar/due-date `.ics` export for essays. (Public reporting API deferred indefinitely below; test due-dates shipped in Phase 15.4.)
- **12 — Exports & Group Work** (scoped slices). TipTap mark coverage in essay exports (color/highlight/font/table/task-list in the HTML→DOCX/Markdown walker), Period Report de-duplication/comment sanitization/real grade-trend chart, group-graded rubric phase 1 (duplicate-scores across a `groupId`). Verified against 1846/1846 unit tests at the time. (Styling-template import/export and per-criterion group scope shipped later as Phase 19.1/19.3.)

---

### Phase 13: Extending Testing — complete (13.4/13.6 retroactively confirmed 10 Jul 2026)

#### 13.1: Extend Coverage ✅ ([PR #245](https://github.com/NesiciCoding/RubricMaker/pull/245))
- ✅ 22 new/extended test files; statement coverage raised ~58% → 70% (8065/11520 statements); 2101 tests passing; CI gating raised (`lines`/`statements` 65, `functions` 60, `branches` 58 in `vite.config.ts`).

#### 13.2: Extend E2E Testing ✅ ([PR #259](https://github.com/NesiciCoding/RubricMaker/pull/259))
- ✅ New e2e specs for self-assessment, peer review submit/analytics, CEFR overview/detail, learning path, vocabulary dashboard (with a real CSV download assertion), speaking-session audio recording (new `chromium-fake-media` Playwright project), and admin dashboard Schools/Users CRUD.
- ✅ New `SupabaseAdapter` unit tests covering schools, rubric sharing, and class sharing.
- Found along the way (not yet independently fixed): a freshly-migrated local Supabase stack was missing base table grants for `authenticated`/`anon`, which would make RLS specs pass vacuously rather than test real RLS — root-caused and fixed in [PR #260](https://github.com/NesiciCoding/RubricMaker/pull/260) (see "Platform Stability & Sync Hardening" below).

#### 13.3: Fix Lighthouse Issues ✅ ([PR #261](https://github.com/NesiciCoding/RubricMaker/pull/261), [#262](https://github.com/NesiciCoding/RubricMaker/pull/262))
- ✅ Ran a Lighthouse audit against a production build. Fixed the render-blocking Google Fonts `@import` (moved to `preload` + swap-to-stylesheet in `index.html`) and lazy-loaded `react-joyride` (816KB) out of the eager landing-page bundle. Landing page performance score improved ~67 → ~72 locally; accessibility/best-practices/SEO stayed at 100.
- ✅ **Landing-page bundle split ([PR #262](https://github.com/NesiciCoding/RubricMaker/pull/262))** — the remaining eager weight was `AppContext` bundling the whole Supabase sync/adapter stack (~264KB) and all 5 i18n locale files (~970KB combined) into the same chunk as the unauthenticated landing page, regardless of auth state or language. Both converted to dynamic `import()`, resolved only when actually needed (a config exists, or a non-English language is selected) — new `services/database/lazyDb.ts`/`supabaseConfig.ts` split the DB layer's dependency-free config read from the heavy client; `i18n.ts` keeps only `en` bundled as the fallback. Main entry chunk dropped 1,387,448 → 653,082 bytes (-53%); Lighthouse performance score (3-run average, same machine/throttling) 0.73 → 0.81, FCP/Speed Index 3.8s → 2.7s, LCP/TTI 4.9s → 4.4s. Caught and fixed a real bug along the way: lazy-loading a locale via `i18n.addResourceBundle()` doesn't itself trigger a re-render, so a freshly-fetched language didn't take effect until a manual reload — fixed by re-emitting `languageChanged` once the resource is in the store.

#### 13.4: Unexpected 'Any' Fixes ✅ (retroactively confirmed 10 Jul 2026)
- Fix all the unexpected `any` warnings; triage from simple to complex fixes.
- Verified against current source: zero `: any` / `as any` / `<any>` occurrences remain anywhere in `src/**/*.ts(x)` outside test files. Test files still carry ~95 (mock/fixture typing), which `@typescript-eslint/no-explicit-any` leaves at `warn` rather than `error` — not itself flagged as debt anywhere in this roadmap, so left as-is. This checkbox was never marked done at the time; closing it out now that the code confirms it.

#### 13.5: Husky Pre-Commit Hooks ✅ ([PR #261](https://github.com/NesiciCoding/RubricMaker/pull/261))
- ✅ Husky + lint-staged added: pre-commit runs `eslint --fix` + `prettier --write` on staged files; pre-push runs the whole-project `npm run typecheck`.

#### 13.6: Research Further CI/CD Additions ✅ (substantially addressed cumulatively, confirmed 10 Jul 2026)
- Audit the CI/CD pipeline; check whether step ordering should change; add extra reporting for critical CI/CD tests; research free-tier additions that could fill remaining gaps.
- Never checked off at the time, but current `.github/workflows/` already covers the goal across later phases rather than as one dedicated slice: `ci.yml` (type-check → lint → format → coverage, with a coverage PR comment and a dependency-review job ahead of it), `bundle` job (bundle-size check, feeding Phase 18's bundle-visualizer audit), `lighthouse.yml` (Phase 13.3), `codeql.yml` (security scanning), plus a dedicated Supabase-integration E2E job separate from the plain E2E job. No further gap identified in this pass.

---

### Phase 14: Expanding the Student Portal — complete ([PR #248](https://github.com/NesiciCoding/RubricMaker/pull/248), [#250](https://github.com/NesiciCoding/RubricMaker/pull/250), [#257](https://github.com/NesiciCoding/RubricMaker/pull/257), [#258](https://github.com/NesiciCoding/RubricMaker/pull/258))

#### 14.1: Expand the Statistics Views ✅
- ✅ "My Progress" section on the student portal — a `CriterionRadarChart` of the student's own per-criterion scores, combined across rubrics or filtered to one, shown once at least 3 distinct graded criteria exist.

#### 14.2 + 14.5: Better Planned View & To-Do List ✅ (shipped as one combined feature)
- ✅ Single "My Work" section merging essay/test assignments into Overdue / Planned / Completed, with per-item status and due date. Required adding a persisted `test_assignments` table (previously tests had no assignment record at all).
- ✅ DB-mode test-taking share links ([PR #250](https://github.com/NesiciCoding/RubricMaker/pull/250)) — anonymous-auth edge functions (`get-test-assignment`/`submit-test`) mirroring the essay share-link architecture, plus a fix for a shared-`teacherKey` bug that pointed every student at the same test row.

#### 14.3: Messaging Between Student and Teacher ✅ ([PR #257](https://github.com/NesiciCoding/RubricMaker/pull/257))
- ✅ Students can ask a teacher for extra feedback/explanation on a rubric, test, or essay; the request and reply route through the teacher's notification system.

#### 14.4: Anki-Like Flashcards for Vocabulary ✅ ([PR #258](https://github.com/NesiciCoding/RubricMaker/pull/258))
- ✅ Teacher-built decks (Flashcards section, Assessments sidebar) with `.csv`/`.xlsx`/`.docx`/`.txt` import, assigned per class; students study with Again/Hard/Good/Easy ratings scheduled by `ts-fsrs` (FSRS v6, the algorithm modern Anki uses); learner insights (stage counts, due count, focus words) derived from stored FSRS state for both sides.

---

### Phase 15: Improved Data Management & Fidelity — complete ([PR #268](https://github.com/NesiciCoding/RubricMaker/pull/268), [#269](https://github.com/NesiciCoding/RubricMaker/pull/269), [#270](https://github.com/NesiciCoding/RubricMaker/pull/270))

#### 15.1: Richer Class Model (School Years, Tracks, Visual Identity) ✅
- Classes now support school-year fields following the full Dutch system (`groep 1`–`groep 8`, `jaar 1`–`jaar 6`), with matching cohort filtering for relevance tracking.
- VO-track field added at both class and per-student level (VMBO-B, VMBO-K, VMBO-TL, HAVO, VWO), with restrictions for adjacent tracks and per-student override.
- Custom color or picture per class added for faster visual scanning on the Classes/Students pages.

#### 15.2: Per-Student CEFR/SLO Progress by Track and Year ✅
- CEFR levels and SLO learning goals now coupled to a specific VO-track and year, since expected levels differ by track.
- Progress graph added plotting a student's actual level against the expected level for their track/year, so teachers can see at a glance whether a student is ahead, on track, or behind.

#### 15.3: Safe Deletion of Grading Data ✅
- Guarded delete now available for a single `StudentRubric` (confirmation + audit-log entry), extended to group-graded siblings sharing a `groupId`.
- Deletion paths unified across test submissions, essay submissions, and self-assessments.

#### 15.4: Per-Term Filtering and Grouping ✅
- Rubrics, tests, and essays now filterable by school year and VO-track.
- Test due-date field added (deferred from Phase 11.2) as part of this data-model pass.

#### 15.5: Search That Understands Relationships ✅
- Global search extended to resolve `[student name] + [rubric name]` pairs directly to that student's grading page.
- Searchable fields extended to include school year, VO-track, and CEFR level metadata.
- Global search brought to the student portal, scoped to that student's own rubrics/tests/essays/flashcard decks.

---

### Phase 16: Extended Practice & Testing Content — complete ([PR #273](https://github.com/NesiciCoding/RubricMaker/pull/273), [#274](https://github.com/NesiciCoding/RubricMaker/pull/274), [#278](https://github.com/NesiciCoding/RubricMaker/pull/278))

Builds on the testing environment (Phase 3.4) and flashcard/FSRS infrastructure (Phase 14.4) rather than introducing a new content engine per skill. Scoped as three independent, PR-sized slices after a research pass confirmed two gaps the original wording glossed over: `Test` had no CEFR-level tagging or audio-question support (only `Rubric` had `cefrTargetLevel`/`cefrSkill`), and there is no `Term`/`Semester` concept anywhere in the data model (only `SchoolYear`) — so "assignable by term" is out of scope until a real Term concept is planned separately; practice/assessment content is scoped to class + school year only, matching every other entity.

#### 16.1: Grammar Practice ✅ ([PR #274](https://github.com/NesiciCoding/RubricMaker/pull/274))
- Two content types, both reusing existing entities rather than a new one — grammar needs practice **by doing**, not recall alone:
  1. **Grammar flashcard decks** (recall/recognition) — `FlashcardDeck.deckKind?: 'vocabulary' | 'grammar'` (default vocabulary) and `FlashcardCard.linkedGrammarItemId?: string` (references the existing `GrammarItem.id` taxonomy in `src/data/grammarStandards.ts`). No new Supabase table — rides on the existing `flashcard_decks`/`flashcard_assignments`/`flashcard_reviews` (migration 051) mechanics as-is. Vocabulary-specific copy (front/back labels, empty-state hints, "words to focus on") got `deckKind`-aware variants across all 5 locales.
  2. **Grammar practice tests** (doing/exercises) — `Test.contentArea?: 'listening' | 'reading' | 'grammar'` on top of 16.2/16.3's `mode: 'practice'`, using cloze/hot-text/matching questions tagged with `TestQuestion.linkedGrammarItemId`.
- A shared `GrammarItemSelect` (grouped `<select>`, ~48 items across ~20 categories — no search/modal needed) reused in both the flashcard editor and the question editor.
- Auto-recommendation: `getGrammarRecommendations()`, a new sibling function in `learningPathAggregator.ts` (not a retrofit of the existing rubric-only `getLearningPathRecommendations()`), using the same streak-detection shape as `getCriterionInterventionFlags`, triggered by low-score streaks on a grammar-linked criterion or question. Suggests matching grammar decks and matching grammar practice tests as two separate lists ("drill it" / "practice it"). Deterministic/rule-based only, no AI/LLM. Surfaces as a new "Grammar practice" section on the existing per-student learning path page.
- `globalSearch.ts` gained flashcard decks as a searchable type (previously absent entirely) and an `area:` filter token for listening/reading/grammar practice tests.

#### 16.2 + 16.3: Listening & Reading Practice/Testing ✅ ([PR #273](https://github.com/NesiciCoding/RubricMaker/pull/273))
- Treated as one slice — reading needs zero new question types (the existing cloze/hot-text/matching engine already does reading comprehension), so both skills ride on the same `Test`/`TestQuestion` additions:
  - `Test.mode: 'practice' | 'assessment'` (undefined = assessment, back-compat with every existing row) — practice is ungraded and retakeable (`allowMultipleAttempts`), assessment is the existing graded/due-dated one-attempt flow.
  - `Test.cefrTargetLevel`/`cefrSkill`, mirroring the fields `Rubric` already has, so a test/practice set can be tagged by level and skill.
  - `TestQuestion.audioUrl` (mirrors the existing `imageUrl` field) + an `<audio>` player in the student test-taking UI — any existing question type becomes a listening question simply by attaching audio, no new question type needed.
- **Practice-mode results never blend into the graded CEFR chart** — they feed a separate "shadow" practice-progress panel (`PracticeCefrProgressPanel`, dashed-border styling to visually distinguish it) so a teacher can see formative practice activity without it corrupting the achieved-level grid. Assessment-mode test scores fold into the same graded aggregation rubrics already feed, using the same skill-override precedence (`RubricCriterion.cefrSkill ?? rubric.cefrSkill` ↔ a question's `linkedCefrDescriptors` refining a test's `cefrSkill`).
- Global search gained a `mode:practice`/`mode:assessment` filter token and a "Practice" badge on matching results.
- Found and fixed a real pre-existing bug while wiring retakes: `student_tests_assignment_uniq` (migration 049) was a hard `UNIQUE(assignment_id)` guard that would have silently blocked any second DB-mode submission per assignment — widened to `UNIQUE(assignment_id, attempt_number)` (migration 056), with `submit-test` computing the attempt number server-side only for practice-mode assignments so assessment-mode keeps its original one-shot guard.
- Docs triad and all 5 locales updated per project convention.

#### 16.4: Curated News/Resource Flashes — ✅ ([PR #278](https://github.com/NesiciCoding/RubricMaker/pull/278))
- New `news_flashes` (creator content: title, summary, url, kind, tags, optional CEFR level, optional link to an existing flashcard deck/test/rubric) + `news_flash_reads` (`<flashId>:<studentId>`, read timestamp) tables, following the same jsonb-doc pattern as `flashcard_decks`/`flashcard_assignments` (two tables, not three — no FSRS-style scheduling state to track beyond read/unread). Migration 057.
- New `NewsFlashesPage.tsx` (teacher create/curate, under Assessments → News Flashes) plus a `NewsFlashTimeline` component on the student portal: a chronological timeline of flashes plus an unread badge (matching the existing `NotificationBell` visual pattern) — **shipped scope for v1: portal-only, no email digest**. A real digest would need `pg_cron` or an external scheduler, which is a materially bigger lift than "reuse the notification pipeline" implied — deferred at the time, later built as general-purpose infrastructure in Phase 21.6.
- A flash with a linked resource deep-links to that flashcard deck (direct route) or scrolls to the relevant portal section for a test/rubric (no share-code plumbing needed, since those require teacherKey-signed codes that don't exist for an arbitrary id).
- `globalSearch.ts` gained `newsFlash` as a new searchable result type (`type:newsflash` filter token).

---

### Phase 18: Performance Improvements — complete ([PR #282](https://github.com/NesiciCoding/RubricMaker/pull/282), [#283](https://github.com/NesiciCoding/RubricMaker/pull/283))

Audit completed 2026-07-09 (production build + bundle-visualizer breakdown + code trace of the state/sync hot paths).

#### 18.1: Quick Wins ✅ ([PR #282](https://github.com/NesiciCoding/RubricMaker/pull/282))
- **Stopped shipping `dist/stats.html`** — `rollup-plugin-visualizer` emits a **1.4 MB** analysis page into `dist/` on every build; the PWA service worker then precaches it onto every user's device (it's ~20% of the 7.3 MB precache). Now gated behind an env flag (e.g. only in `plugins` when `process.env.ANALYZE` is set) and `stats.html` added to workbox `globIgnores` as belt-and-braces.
- **Reference-equality short-circuit in the delta-sync diff** (`AppContext.tsx` `useEffect` on `[state]`): now skips collections when `prevArr === currArr`, and inside a changed collection only stringifies items where `prevItem !== currItem`. Cuts per-dispatch work from O(store) to O(changed records) with minimal code change and no behavior change.
- **Parallelized signed-URL resolution in `AttachmentSync.hydrateAttachments()` / `hydrateExportTemplates()`** — replaced sequential `await` loops with `Promise.all`, cutting boot-time hydrate from N sequential round-trips (50 attachments ≈ 5s serial at 100ms RTT) to parallel.

#### 18.2: AppContext Render Hygiene ✅ ([PR #282](https://github.com/NesiciCoding/RubricMaker/pull/282))
- `useMemo`'d the four filtered arrays (`students`/`archivedStudents`/`studentRubrics`/`deletedStudentRubrics`) on their source arrays so provider renders don't re-publish new identities that re-render ~59 `useApp()` consumers.
- `useMemo`'d the `value` object (action callbacks were already `useCallback`-stable).
- Evaluated React Compiler (React 19 support) — not adopted yet, but documented findings for future consideration.

#### 18.3: PWA Precache Tuning ✅ ([PR #282](https://github.com/NesiciCoding/RubricMaker/pull/282))
- Precache dropped from 179 entries / 7.3 MB to ≤ 5 MB after dropping `stats.html` (18.1) and moving four non-EN locale chunks (~710 KB total) from precache to a runtime `CacheFirst` route.
- Trade-off: a language never opened while online won't be available offline — acceptable, since the language is chosen while online.

#### 18.4: Rubric Version-History Payload ✅ ([PR #283](https://github.com/NesiciCoding/RubricMaker/pull/283))
- Every `UPDATE_RUBRIC` previously embedded an auto-snapshot of the whole rubric into `rubric.versions` (capped at 20 + manuals), so **each rubric save uploaded ~21 full copies of the rubric**, every hydrate downloaded them all, and the offline snapshot stored them all.
- Measurement showed this was the main payload amplifier in the sync path, so versions are now stored in a separate `rubric_versions` table (jsonb-doc pattern like migration 051) fetched lazily when the history UI opens, and stripped from the delta-sync/`pushOne` payload. New versions pushed as their own records via migration 058.
- Back-compat read path preserves access to old in-rubric versions after the migration.

---

### Phase 19: Export, Data-Model & Performance Follow-Ups — complete ([PR #284](https://github.com/NesiciCoding/RubricMaker/pull/284))

Consolidates smaller items deferred from earlier phases that don't share a single theme (working title was "Phase 17" before a concurrent restructure inserted Phase 18 ahead of it). One item (public reporting API) was moved out to "Deferred Indefinitely" since its own trigger condition still hasn't been met.

#### 19.1: Essay & Period Report Styling Templates ✅
- Extends the existing `ExportTemplate` flow (`docxTemplateExport.ts`, `TemplateUploadModal.tsx`) with a `kind: 'table' | 'style'` discriminator, reusing the same type and sync machinery. Mammoth strips paragraph/heading style metadata, so `docxStyleTemplate.ts` reads the uploaded docx's own `word/styles.xml` directly via `jszip`, extracting heading font/size/color and body font with a `Heading1`/`Normal` → `docDefaults` fallback chain.
- `buildDocxStyles()` (`docxExport.ts`) extended to layer template overrides on top of the existing rubric-font behavior; every essay/period-report DOCX export entry point threads an optional style template through to `Document({ styles })`.
- `TemplateUploadModal.tsx` gained a target picker (rubric table vs. essay/report style); `SettingsPage.tsx` shows a kind badge per template and a second `styleTemplateId` default slot alongside the existing `exportTemplateId`.

#### 19.2: Unify "Period Report" and "Report Card" Exports ✅
- `exportPeriodReport` rewritten from ~85 lines of duplicated header/section-building down to ~15: it now builds a `ReportCardData` (its `rubrics`/`learningGoals` sections turned out to already be type-identical to `PeriodReportInput`) and delegates to the shared `buildReportCardSections()`.
- Along the way, moved the "Feedback" (per-rubric/per-criterion comment) block into the shared `buildRubricGradeSections()` helper — report cards' `rubrics` section now also renders feedback, a capability they didn't have before this unification, not a regression traded away.
- `ExportPage.tsx` keeps its two separate panels (no reported teacher confusion to justify a UI merge) — they now share one export engine underneath.

#### 19.3: Per-Criterion Group-Grading Scope ✅
- `RubricCriterion.collaborative?: boolean` (unset/true = today's whole-record behavior, back-compat). The `SAVE_STUDENT_RUBRIC` fan-out in `AppContext.tsx` now diffs entries by `criterionId` against this flag instead of copying the whole record — collaborative criteria propagate to group siblings, individually-scoped ones stay per-student.
- `RubricBuilder.tsx` gained a per-criterion "Group grading" toggle; `gradeCalc.ts` needed no changes since it was already agnostic to how entries land on a `StudentRubric`.

---

### Phase 20: Expand Existing Functionality — complete ([PR #286](https://github.com/NesiciCoding/RubricMaker/pull/286))

Full-app audit (routing, functionality, GitHub issues, tech debt) completed 10 July 2026 — every route in `App.tsx`/`main.tsx` traced against the sidebar, `DocsPage.tsx`'s route map, and README; every open GitHub issue verified against source; every row of the "Known Issues" table re-checked. Per project convention (expand before adding net-new), scoped entirely to extending things that already exist.

#### 20.1: Student Portal Visibility for Moderation, Comparative Grading & Learning-Path Outcomes ✅
- `StudentPortalPage.tsx` gained surfaces for co-grading moderation outcomes and the grammar/learning-path recommendations `learningPathAggregator.ts` already computed server-side — all three data sources existed already; this was exposure, not a new data model.

#### 20.2: Student-Detail Cross-Linking ✅
- `StudentProfilePage.tsx` now links out to that student's vocabulary and flashcard data; `FlashcardDeckPage.tsx`'s per-student insight rows now click through to that student's profile.

#### 20.3: Docs & Navigation Consistency Pass ✅
- All four public student share-code routes (`/feedback/:code`, `/preview/:code`, `/essay/:code`, `/test/:code`) documented in both `DocsPage.tsx`'s route map and README's route table.
- Sidebar regrouped: `/messages` and `/moderation` separated out of the shared "Grading" section; `/activity-dashboard` moved beside `/statistics`/`/export` in "Insights."

#### 20.4: Small UX Debt Cleanup ✅
- RTL sidebar transform (`[dir="rtl"] .sidebar`) added next to the existing rule in `src/index.css`.
- PWA maskable icon added (padded-safe-zone PNG + `purpose: 'maskable'` in `vite.config.ts`'s manifest `icons` array).
- Activity Dashboard empty state gained a working "create" CTA, matching News Flashes' and Flashcards' empty-state pattern.

---

### Phase 21: New Functionality — complete ([PR #287](https://github.com/NesiciCoding/RubricMaker/pull/287), [#300](https://github.com/NesiciCoding/RubricMaker/pull/300))

PR #287 also shipped an unplanned consolidation discovered while building 21.5: the app had two separate "comment bank" features since its first migration (`CommentBankItem` used during grading vs. the single-tag `CommentSnippet` used only by `/comments`). Standardized on `CommentBankItem` with a shared `CommentBankManager` UI, retired `CommentSnippet` from the reducer/sync layers, and added `mergeLegacyCommentSnippets()` to lift pre-existing snippets on boot — the `comment_snippets` table is left in place per this repo's non-destructive migration precedent.

Every item below is grounded in a pattern the app already ships elsewhere, applied somewhere that pattern was conspicuously missing — the same philosophy as Phase 20, one layer further from "fix the wiring" toward "extend the pattern."

#### 21.1: Chain the At-Risk Card to an Action ✅
- The Dashboard's at-risk widget now offers a one-click "assign the grammar practice deck it already recommends" and "message this student," connecting three previously-separate features (at-risk flagging, Learning Path recommendations, Messages).

#### 21.2: Pending-Dispute Visibility for the Moderation Queue (in-app) ✅
- Originally scoped as a daily digest, but shipped in-app-only for this phase (no teacher-facing email infrastructure existed yet) — a days-pending badge on the Moderation sidebar link, oldest-first sorting, and a per-item age indicator in `ModerationQueuePage.tsx`. The real scheduled-email version followed as Phase 21.6.

#### 21.3: Read Receipts for News Flashes (Teacher Side) ✅
- `NewsFlashesPage.tsx` now reads the `news_flash_reads` table (collected since Phase 16.4 but never surfaced) and shows a who's-read-this count/list on each flash card.

#### 21.4: Practice Mode for Speaking Sessions ✅
- Speaking gained the same `mode: 'practice' | 'assessment'` split Listening/Reading got in 16.2/16.3 — a student can record a low-stakes practice attempt before the graded one. Speaking sessions don't feed `cefrStudentAggregator.ts` (see Phase 27 below), so this phase scoped out a practice-progress panel that would have had nothing to display — just the mode toggle and retake behavior.

#### 21.5: Tag-Matched Comment-Bank Suggestions During Grading ✅
- `getCriterionInterventionFlags` (`learningPathAggregator.ts`) reused to flag a low-score streak on a criterion during live grading, then surface comment-bank entries whose tags match. Adopted CEFR skill/level strings (`reading`/`writing`/`speaking_production`/`speaking_interaction`/`listening`, `A1`–`C2`) as a tagging convention layered onto `CommentBankItem`'s existing free-text `tags` — no new field. `DEFAULT_COMMENT_BANK` (`storage.ts`) expanded from 20 to 127 seed entries.

#### 21.6: `pg_cron` Email-Digest Infrastructure ✅ ([PR #300](https://github.com/NesiciCoding/RubricMaker/pull/300))
- New service-role-only edge function (`supabase/functions/scheduled-digest`) triggered nightly via `pg_cron`'s `net.http_post` (migration `059_scheduled_digest.sql`) — the first `pg_cron` job in this repo calling out to an edge function rather than running plain SQL. Guarded so it only activates where `pg_cron` is installed (default on Supabase Cloud; opt-in for self-hosted).
- First payload: 21.2's moderation-pending count, via a new `get_pending_moderation_count()` SQL helper. New per-teacher `Settings.digestEmailEnabled` opt-in so this doesn't start emailing teachers who never asked for it. Reuses the existing magiclink-placeholder mailer pattern from `notify-student-graded`/`notify-student-message` — no dedicated transactional-email template exists yet for any recipient.
- The infrastructure is reusable beyond moderation — see Phase 30 below, which extends the digest to the two categories the in-app notification bell actually surfaces (overdue grading, unread messages).

---

### Phase 22: Assessment Depth — Quick Wins — complete

Six small, independent slices; every one is an aggregator or a field on an existing type, no new backend surface beyond optional columns. Common thread: the test engine already *collects* the data these need — it just never analyzes or surfaces it.

#### 22.1: Short-Answer Alternative Answers ✅
- `TestQuestion.expectedAnswers?: string[]` (`expectedAnswer` kept for back-compat), `scoreShortAnswerExact()` in `testCalc.ts` does trimmed case-insensitive matching against the list, authored via a pipe-separated field in `QuestionEditor.tsx`.

#### 22.2: Per-Question Explanations in Practice Mode ✅
- `TestQuestion.explanation?: string`, authored in `QuestionEditor.tsx`, shown post-submission only when `test.mode === 'practice'` in `StudentTestPage.tsx`.

#### 22.3: Item Analysis — Distractor Analysis & Discrimination Index ✅
- `src/components/Tests/ItemAnalysisPanel.tsx` computes discrimination (upper/lower split) and distractor pull per item from `StudentTest.answers`, rendered on `TestResultsPage`.

#### 22.4: Time-on-Task from Existing Proctor Events ✅
- `TestResultsPage.tsx` aggregates per-student and class time-on-task from `ProctorEvent` heartbeats via `proctorAggregator.ts`, with an outlier badge.

#### 22.5: Numeric Question Type with Tolerance ✅
- `'numeric'` `TestQuestionType` with `expectedNumericValue`/`numericTolerance`, scored in `testCalc.ts`.

#### 22.6: Late-Submission Flag ✅
- `TestResultsPage.tsx` derives `submittedAt > dueDate` on read and shows a late badge — visibility only, no enforcement change, exactly as scoped.

---

### Phase 23: Rich Test Authoring (TipTap) — complete ([PR #308](https://github.com/NesiciCoding/RubricMaker/pull/308), [PR #311](https://github.com/NesiciCoding/RubricMaker/pull/311), [PR #312](https://github.com/NesiciCoding/RubricMaker/pull/312))

The starkest depth gap in the app: `EssayEditor.tsx` loaded ~15 TipTap extensions (tables, colors, fonts, alignment, super/subscript, links), while a test question prompt was a plain `<textarea>`. All four items share one extraction and one sanitize/render path.

#### 23.1: Shared TipTap Extension Config ✅
- `src/components/Editor/tiptapExtensions.ts` exports `getTipTapExtensions()`, consumed by `EssayEditor.tsx` (and transitively by every surface that mounts it) instead of each caller re-declaring the extension list.

#### 23.2: Rich Question Prompts ✅
- `QuestionEditor.tsx` mounts `EssayEditor` itself (`allowPageMode={false}` for a compact inline instance) on `TestQuestion.prompt`, storing HTML. Non-HTML legacy prompts still render as plain text — no migration needed.

#### 23.3: Section Stimulus/Passages ✅
- `TestSection.content?: string` (rich-text HTML), rendered above the section's questions in `StudentTestPage.tsx`.

#### 23.4: Per-Option Images ✅ ([PR #308](https://github.com/NesiciCoding/RubricMaker/pull/308))
- `TestOption.imageUrl?: string`, same data-URI pattern as `TestQuestion.imageUrl`.

#### 23.5 (stretch): Inline Cloze Gap Node ✅ ([PR #311](https://github.com/NesiciCoding/RubricMaker/pull/311))
- `src/components/Editor/ClozeGapExtension.tsx` (custom ProseMirror node) + `src/components/Tests/ClozeGapEditor.tsx`, serializing back to the existing `clozeParse.ts` `{{gap|alt}}` grammar unchanged.

---

### Phase 24: Structural Assessment Features — complete ([PR #313](https://github.com/NesiciCoding/RubricMaker/pull/313)–[#316](https://github.com/NesiciCoding/RubricMaker/pull/316))

Larger, independent structures; each is roughly a phase-slice of its own. 24.1 is also the prerequisite for Phase 25's second stage.

#### 24.1: Question Bank ✅ ([PR #313](https://github.com/NesiciCoding/RubricMaker/pull/313))
- `QuestionBankItem` entity (`src/pages/QuestionBankPage.tsx`, `QuestionBankManager.tsx`, `QuestionBankModal.tsx`) with "save to bank" / "insert from bank" in `QuestionEditor.tsx`/`TestBuilderPage.tsx`, reusing `cefrTargetLevel`/`linkedCefrDescriptors`/`linkedGrammarItemId`. Extended by Phase 25 (bundles, bulk import) and again by [PR #319](https://github.com/NesiciCoding/RubricMaker/pull/319) below.

#### 24.2: Audio-Response Question Type ✅ ([PR #314](https://github.com/NesiciCoding/RubricMaker/pull/314))
- `'audio-response'` `TestQuestionType`, student records via the existing `useMediaRecorder`/`mediaStore`, teacher grades manually in `TestResultsPage`. Auto-scoring stayed out of scope as planned.

#### 24.3: Cross-Domain Student Mastery Profile ✅ ([PR #315](https://github.com/NesiciCoding/RubricMaker/pull/315))
- A grammar mastery aggregator merging rubric scores, test answers, FSRS flashcard state, and essay/writing evidence per `linkedGrammarItemId`/CEFR descriptor, excluding in-progress attempts from evidence.

#### 24.4: Marketplace Tests & Flashcard Decks ✅ ([PR #316](https://github.com/NesiciCoding/RubricMaker/pull/316))
- The school-scoped marketplace now lists tests and flashcard decks alongside rubrics, over the same sharing model. (Question bank items followed suit later — see Phase 29 below.)

---

### Phase 25: Adaptive Placement Testing — complete ([PR #317](https://github.com/NesiciCoding/RubricMaker/pull/317), [PR #318](https://github.com/NesiciCoding/RubricMaker/pull/318), [PR #319](https://github.com/NesiciCoding/RubricMaker/pull/319))

Driving use case (project owner, 2026-07-13): quickly estimate incoming students' CEFR level at the start of jaar 1, where a fixed test is either too hard for some or too easy for others. Research verdict: **full IRT-calibrated CAT (Rasch/2PL) is rejected** — item parameters must be calibrated on hundreds of responses per item before the adaptivity works, and a single-school deployment never accumulates that volume. The staged plan below was adopted instead.

#### 25.1: Multistage Placement Tests (MST / Branching Testlets) ✅
- The standard institutional compromise: the teacher authors fixed stages — a routing section, then easy/medium/hard second-stage sections; a score cut-off decides which section a student sees next. Deterministic, transparent, needs no calibration data. `TestSection` gains routing rules (`routing?: { thresholdPct, passSectionId, failSectionId }`), new `src/utils/placementRouting.ts` (per-section auto-scoring, next-section resolution, static cycle detection surfaced as a builder warning), Test Builder gains a `Mode: Placement` option, `StudentTestPage.tsx` presents one section at a time, `TestResultsPage.tsx` shows the path taken scored against only the visited sections.

#### 25.2: Placement Result → CEFR Pipeline Integration ✅
- New `src/utils/placementResult.ts` computes a CEFR estimate with an uncertainty band (highest CEFR-tagged section passed, falling back to the lowest tagged level); `cefrStudentAggregator.ts` routes placement-mode submissions around both the graded and practice pipelines and adds a `placement` field to `CefrStudentOverview`. Surfaced as a distinct provisional badge (never rendered as an assessed level) on `StudentCefrOverviewPage`, `StudentProfilePage`, and `StudentLearningPathPage`.

#### 25.3: Staircase Level-Ladder CAT ✅
- True per-question adaptivity without IRT: level-tagged sections act as level pools, start every student at A2, step up after 2 consecutive correct, down after a miss, converge when the level oscillates or the pool runs out — the classic psychophysics staircase. New `Test.placementEngine?: 'mst' | 'staircase'`, `src/utils/placementStaircase.ts` (pure replay state machine, seeded per-level shuffling), an Engine select in the Test Builder, one-adaptive-question-at-a-time presentation in `StudentTestPage.tsx`, level-path-aware results in `TestResultsPage.tsx`. Verified end-to-end in a live browser walkthrough plus 2568/2568 unit tests.

#### Authoring convenience: Question bank bundles + auto-generate test ✅ (same PR #317)
- `QuestionBankItem` gains a `kind?: 'question' | 'section'` discriminant plus a structured `cefrLevel` facet; a `kind: 'section'` item bundles a whole reading/listening passage (title, rich-text content, audio, and its questions) as one reusable unit. `TestSection` gains `audioUrl?: string` for a shared listening clip.
- New `cloneBankItemIntoTest()` (`testQuestionClone.ts`) is the single clone path both "insert from bank" and the generator use. New "Generate from bank" wizard (`GenerateTestModal.tsx`) assembles a new test from bank items matching teacher-picked criteria, with an "organize into CEFR-level sections" option producing exactly the level-pool shape 25.3's staircase engine consumes.

#### Follow-up: Bulk JSON import for the Question Bank ✅ ([PR #318](https://github.com/NesiciCoding/RubricMaker/pull/318))
- `src/utils/questionBankImport.ts` parses a JSON file into `QuestionBankItem`s (standalone questions and section bundles), with a preview/warnings modal and a bulk `addQuestionBankItems` context action, validated against untrusted input. `cloneBankItemIntoTest()` became the single clone path for both "insert from bank" and the generator, fixing a gap where inserting a section bundle didn't correctly create a `TestSection`.

#### Follow-up: Question Bank full content editor, advanced search & bulk actions ✅ ([PR #319](https://github.com/NesiciCoding/RubricMaker/pull/319))
- The bank had import but no way to mass-manage what was in it. `QuestionBankItemEditorModal` now switches between `QuestionEditor` (standalone questions) and a new `QuestionBankSectionEditor` (section bundles: passage, audio, nested questions with reorder) for full in-place editing, not just tags/CEFR level.
- Search now indexes option/answer text, stripped passage content, linked standards, and linked grammar items (memoized per bank change), with CEFR level, kind, and question-type filter facets alongside tag chips.
- Multi-select bulk actions across all filtered pages: bulk delete (behind confirmation — single-item delete previously had none), bulk tag add/remove, bulk CEFR-level set. Manager view paginated at 25/page; the "insert from bank" picker stays unpaginated.

#### 25.4: Elo-Based Self-Calibration ✅
- Built ahead of the originally-recorded "revisit once 25.3 has meaningful production volume" plan, at the project owner's request. Item-only Elo ratings (no persisted per-student rating) stored as an optional `TestQuestion.eloRating` field directly inside the `Test` document — not on `question_bank_items`, since `cloneBankItemIntoTest()` regenerates fresh ids with no traceable link back to a bank item once cloned into a test.
- The "opponent" side of the Elo formula is a transient CEFR-level → Elo-anchor lookup (A1=600, A2=900, B1=1200, B2=1500, C1=1800, C2=2100 — recalibrated by the project owner post-launch) read fresh from `computeStaircaseState`'s current level each update, rather than a cross-session student rating — keeping this a refinement of *within-level* item ordering, as originally scoped, not a new subsystem.
- `resolveNextStaircaseQuestion` (`src/utils/placementStaircase.ts`) keeps its existing seeded shuffle for determinism, then picks the unseen item whose rating is closest to the current level's anchor (a no-op vs. pre-25.4 behavior when all items share the default rating, so existing tests were unaffected). New `eloExpectedScore()`/`updateItemElo()` helpers (standard logistic Elo, K=24).
- The rating update itself runs server-side only, in the `submit-test` edge function, immediately after its existing `levelPath` replay/validation — no new client write path. Best-effort: a failed update never fails an otherwise-successful submission. No teacher-facing UI to view or reset ratings.
- Known limitation, tracked separately: the update is a full-document read-modify-write, so concurrent submissions to the same test can clobber each other's rating changes — see Phase 28.4.

---

### Phase 26: Improved Document Views — complete ([PR #321](https://github.com/NesiciCoding/RubricMaker/pull/321))

#### 26.1 + 26.2: Unify Essay and DOCX Rendering ✅
- Grading views previously rendered submitted documents through three inconsistent paths: essay HTML via a raw `dangerouslySetInnerHTML` dump (losing all page formatting), uploaded `.docx` via `docx-preview`, and a buggy unstyled-iframe path that caused a second student's essay text to render **twice** in Comparative Grading — found and fixed as part of this slice.
- `AttachmentViewer` now renders both essay HTML and Mammoth-converted DOCX HTML through one shared, read-only, paginated `EssayEditor` instance (reusing 23.1's `getTipTapExtensions()`). DOCX keeps a "View as sent" toggle back to the original `docx-preview` rendering, since Mammoth's conversion is lossier for complex layouts. `ComparativeGrading`'s duplicate-rendering `EssayPanel` component was removed entirely.

#### 26.3: Inline Anchored Comments on Graded Documents ✅
- Comments anchor to a raw ProseMirror position range captured at creation time — reliable since graded content never changes after creation (essays lock on submission, attachments are never edited).
- Built as a hand-rolled ProseMirror decoration plugin (`commentDecorations.ts`) rather than a Mark-based extension, so comments stay a pure view-layer overlay and support overlapping ranges. Evaluated and rejected both Tiptap's own Comments extension (Cloud-only, no free tier) and the only maintained third-party Mark-based package (doesn't support overlaps, open upstream issue since 2024) before building this — consistent with the project's no-paid-dependency posture.
- New `CommentHighlight` extension, `CommentableDocumentView` (wraps `EssayEditor` with the decoration plugin + an official `@tiptap/extension-bubble-menu` trigger), `CommentSidebar`, and a `DocumentComment` type/table/adapter following the same owner-scoped jsonb-doc pattern as `question_bank_items` (migration 062). Grading-side only, per scope — no student-facing reply UI.

#### 26.4: Other TipTap Extension Opportunities ✅
- Of Tiptap's June 2026 MIT-licensed batch (`Details`, `Emoji`, `DragHandle`, `FileHandler`, `InvisibleCharacters`, `Mathematics`, `TableOfContents`, `UniqueID`), shipped 7 at the project owner's request: `Emoji`, `InvisibleCharacters`, `DragHandle`, `TableOfContents`, `Placeholder` (not in the original batch, added alongside these), `UniqueID`, `FileHandler` (+ `@tiptap/extension-image`, an 8th package, for FileHandler's image-embed target). `Details` and `Mathematics` were skipped as out of scope for an EFL-focused app.
- `InvisibleCharacters`, `UniqueID` (headings only), and `Emoji` (shortcode/emoticon/pasted-unicode normalization, with a floating-ui-positioned suggestion popup) joined the shared `getTipTapExtensions()` set used by every editor instance. `Placeholder`, `DragHandle`, `TableOfContents`, and `FileHandler`+`Image` are opt-in per caller via `EssayEditor`'s existing `extraExtensions` mechanism (the pattern 26.3 established), so read-only grading/viewer instances (`AttachmentViewer`, `CommentableDocumentView`) are unaffected.
- `Placeholder`/`DragHandle`/`TableOfContents` wired into essay writing (`StudentEssayPage`) and passage authoring (`TestBuilderPage`, `QuestionBankSectionEditor`); `FileHandler`+`Image` wired into teacher-authoring surfaces only (`TestBuilderPage`, `QuestionBankSectionEditor`, `QuestionEditor`) — deliberately excluded from student essay writing/answering. Dropped/pasted image files are converted to data URIs and inserted as inline `Image` nodes, mirroring the existing `TestQuestion.imageUrl` "public URL or data URI" convention rather than adding a new upload/attachment path.

---

### Platform Stability & Sync Hardening — ongoing maintenance ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#249](https://github.com/NesiciCoding/RubricMaker/pull/249), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253)–[#256](https://github.com/NesiciCoding/RubricMaker/pull/256), [#260](https://github.com/NesiciCoding/RubricMaker/pull/260), [#332](https://github.com/NesiciCoding/RubricMaker/pull/332), [#333](https://github.com/NesiciCoding/RubricMaker/pull/333))

Not a themed feature phase — a real-usage bug-fix and hardening pass that has run continuously alongside feature phases once the app was in daily classroom use.

- ✅ **Storage resilience audit ([PR #249](https://github.com/NesiciCoding/RubricMaker/pull/249))** — fixed a cross-account data-bleed bug, a cross-device visibility bug (`essayTemplates`/`gradingTasks` fetched but never merged), and a pending-queue dedup bug. Brought essays/templates fully into the sync pattern, added Postgres Realtime subscriptions, orphaned-media garbage collection, and a nightly backup edge function. This is also where the project's `CLAUDE.md` was repositioned from "offline-first" to "Supabase-primary, offline-capable."
- ✅ **Essay hand-in and login fixes ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253))** — root-caused "assignment not found" on submit and a broken live monitor; fixed dark-mode `<select>` and A4 essay-editor readability bugs; added student password login as an alternative to email OTP; scoped anonymous sessions per essay assignment.
- ✅ **Student portal sync/RLS fixes ([PR #254](https://github.com/NesiciCoding/RubricMaker/pull/254), [#255](https://github.com/NesiciCoding/RubricMaker/pull/255))** — stopped the delta-sync effect from re-pushing a just-hydrated server pull (which failed RLS on every student login); added `wss://` to CSP `connect-src` everywhere; fixed `notify-student-graded` reading email/name from the right jsonb column.
- ✅ **Table grants fix ([PR #260](https://github.com/NesiciCoding/RubricMaker/pull/260))** — migrations applied via `supabase db push` ran as role `postgres`, whose default privileges don't include table-level access for `authenticated`/`service_role`. Added an explicit grant migration plus `ALTER DEFAULT PRIVILEGES`.
- ✅ **Realtime websocket fix, [GH #280](https://github.com/NesiciCoding/RubricMaker/issues/280)** — root-caused to a `proxy_hide_header Upgrade;` line in one deployment's custom (non-repo) HestiaCP Nginx template, stripping the `Upgrade` response header the browser needs to complete the websocket handshake. Removing that line and rebuilding the vhost fixed it live; the repo's own CSP `connect-src` templates were separately hardened across all 5 self-hosting deploy configs.
- ✅ **Student-rubric localStorage quota hardening ([GH #275](https://github.com/NesiciCoding/RubricMaker/issues/275) follow-up)** — `saveStudentRubrics()` now retries once with embedded voice-feedback audio stripped when a raw write hits the quota, instead of dropping the whole write. The "storage full" toast now only fires while genuinely offline, since a connected session's local write is just a disposable cache.
- ✅ **Live-monitor realtime fix + e2e coverage expansion ([PR #332](https://github.com/NesiciCoding/RubricMaker/pull/332))** — writing a new live-monitor e2e spec surfaced two real bugs in `LiveMonitorPage.tsx`'s Realtime wiring for test sessions: the teacher's channel name was guessed from `testId`/`studentId`, but the student side actually broadcasts on a per-assignment `teacherKey`, so realtime never connected for tests; and `monitorStudents` was built only from persisted (post-submit) rows, so an in-progress student never appeared to subscribe a channel for. Both fixed. Also verified the two previously-"unverified" Known Issues specs (`18-multi-device-sync`, `35-admin-dashboard`) pass cleanly against a real local Supabase stack — the prior gap was environmental (no Docker/`psql` in some sandboxes), not an app bug — and added e2e coverage for five shipped features that had none at all (Question Bank, Messages, News Flashes, Flashcards, Activity Dashboard).
- ✅ **Duplicated-functionality audit ([PR #333](https://github.com/NesiciCoding/RubricMaker/pull/333))** — consolidated three high-confidence duplication clusters: criterion max-points/percentage math (copy-pasted ~15 times) into `gradeCalc.ts`, CEFR level-ordinal comparisons that bypassed the existing `cefrOrdinal.ts` onto `cefrLevelOrdinal()`, and export-path filename sanitization/HTML-comment stripping/points-range formatting into a new `src/utils/exportDataPrep.ts`.

---

## 🔭 Future Roadmap

None of the phases below involve AI/LLM content generation — that remains explicitly out of scope for this project. Every proposed dependency is free/MIT with no paid tier or API key requirement, matching the project's existing posture (see Phase 26.3's evaluation of comment-extension packages for the precedent).

From a fresh source-level audit (20 July 2026) grounded in what's actually missing or inconsistent in current code, not speculative feature ideas.

### Phase 27: Improved Placement Test Generator — complete ([PR #343](https://github.com/NesiciCoding/RubricMaker/pull/343))
#### 27.1: Placement Test Generator ✅
- Shipped as a new `placementEngine: 'generator'` mode on a placement test, alongside the existing `'mst'`/`'staircase'` engines. The teacher configures a CEFR range, skills, and a min/max question count (with an optional preselected starter section); the server-authoritative `next-placement-question` edge function then pulls questions live from the question bank, scoring the previous answer and moving the level up/down staircase-style with a per-item Elo self-calibration signal, on each call.
- All run state (level/Elo trace, asked-item ids) lives in the new `placement_sessions` table (migration 063), written only by the service-role edge function or the scoped `set_placement_override()` RPC — students never get direct table access.
- Rule-based determination throughout, as scoped — no AI/LLM involved.

#### 27.2: Teacher Guided Adjustments ✅
- A one-shot "nudge the level up/down" control is available from the Live Monitor page (`LiveMonitorPage.tsx`'s `sendLevelOverride()`) for any student currently on a generator-engine placement run, persisted via the owner-scoped `set_placement_override()` RPC and consumed by that student's next `next-placement-question` call.

#### 27.3: Live Statistics ✅
- New `PlacementLevelPanel.tsx` component on the Live Monitor view shows each student's live level and an Elo-rating tooltip for a generator-engine run, sourced from the same `placement_sessions` state 27.1 introduced.

---

### Phase 28: Quick Wins — Bug Fixes, Perf & Tech Debt — complete ([PR #344](https://github.com/NesiciCoding/RubricMaker/pull/344))

Small, independent, mechanical slices — same shape as Phase 18.1 and Phase 22.

#### 28.1: Fix Notification "Clear All" Not Persisting (small, bug) ✅
- `NotificationBell.tsx` now persists dismissals to `localStorage`, keyed per-student to that student's `lastGradedAt` rather than a bare id — a dismissal survives the bell panel being closed and reopened, but automatically clears once the student is graded again and later goes overdue again (so it can't permanently silence a future, unrelated overdue instance).

#### 28.2: Lazy-Load `docx-preview` (small, perf) ✅
- `AttachmentViewer.tsx`'s `renderAsync` import from `docx-preview` (~972KB unpacked) is now `await import('docx-preview')` inside `loadDocx()`, mirroring the existing Mammoth dynamic-import pattern already in the same file — out of the `GradeStudent`/`ComparativeGrading` page chunks unless a DOCX is actually viewed.

#### 28.3: Replace Manual Blob-Download Boilerplate with `file-saver` (small, tech debt) ✅
- All 7 hand-rolled `new Blob → createObjectURL → <a>.click() → revokeObjectURL` sites (`ExportPage.tsx` ×3, `SettingsPage.tsx`, `StudentsPage.tsx` ×2, `RubricBuilder.tsx`) now use `file-saver`'s `saveAs()`, matching `docxExport.ts`/`essayExport.ts`/`StatisticsPage.tsx`'s existing usage.

#### 28.4: Prevent Lost Elo Updates from Concurrent Submissions (medium, bug) ✅
- Flagged by CodeRabbit review on the 25.4 PR. Fixed with a new `update_test_question_elo()` Postgres RPC (migration 064, `SECURITY DEFINER`, `service_role`-only) that does the per-question `jsonb_set` update inside a single atomic `UPDATE` statement, so Postgres' own row lock serializes concurrent calls instead of two client-side read-modify-write cycles racing off the same snapshot. `submit-test` now calls this RPC instead of reading/mutating/writing the whole `tests.data` blob in JS. Verified directly against a local Postgres instance (matched update, unmatched questionId no-ops, missing test raises) and that `EXECUTE` is granted to `service_role` only.

#### 28.5: Moderation Reconcile as a Modal (small, UX) ✅
- `ModerationQueuePage.tsx`'s "Reconcile (average)" action now opens a new `ReconcileModal.tsx` (built on the shared `Modal` component, same shape as `RubricVersionDiffModal.tsx`) previewing the per-criterion averaged score before applying, instead of resolving directly on click. `resolveReconcile()` itself (still calling `buildReconciledEntries`) only runs on explicit confirm.

---

### Phase 29: Question Bank, Comment Bank & Export Reach — complete ([PR #345](https://github.com/NesiciCoding/RubricMaker/pull/345))

"Expand before add" applied to features that got a pattern applied to their siblings but not to them. All six items shipped in a single PR; docs (`DocsPage.tsx`, `README.md`) and all five locales were updated alongside the code per project convention.

#### 29.1: Question Bank Export/Download (small) ✅
- New `exportQuestionBankJson()` in `questionBankImport.ts` produces the exact JSON shape the existing importer reads (round-trip covered by a new `questionBankImport.test.ts` case), wired into `QuestionBankManager.tsx` as a download button next to the existing Import control — a teacher can now back up their bank or hand it to a colleague symmetrically.

#### 29.2: Question Bank Items on the Marketplace (medium) ✅
- New `questionBankItem` marketplace kind end-to-end: type additions, publish/clone UI (with a derived display label since `QuestionBankItem` has no `.name` field), `SupabaseAdapter` support, and migration `065_marketplace_question_bank_kind.sql` extending the `kind` CHECK constraint (renumbered from 064 on merge to avoid a CI collision). Verified directly against Postgres — `questionBankItem` inserts succeed and an invalid kind is rejected by the constraint.

#### 29.3: Comment-Bank Usage Analytics (medium) ✅
- `CommentBankItem` now carries `usageCount`/`lastUsedAt`, incremented on every insert during grading via a new `recordCommentBankUsage` action (dispatched from `GradeStudent.tsx`'s comment-insert path), plus a "Most used" sort on the Comment Bank page — giving teachers a signal on which of the 127 seed entries (Phase 21.5) plus school-shared additions are pulling their weight.

#### 29.4: PDF Export Honors Style Templates (medium) ✅
- `pdfExport.ts`'s `printHtml()` now injects the same body/heading font+size+color CSS `buildDocxStyles()` already applies to DOCX, wired into the rubric, test-summary, and essay PDF paths. Also fixed a real gap in `essayExport.ts` where the style template was threaded as a parameter but silently dropped before reaching `printHtml`. A school with branded DOCX exports now gets the same branding on PDF (`pdfExport.fonts.test.ts` locks in the style-template CSS).

#### 29.5: CSV Export for Test Results (medium) ✅
- New `testExportPresets.ts` (`buildTestResultsCsv`) produces a whole-class test CSV — one row per student, overall score plus per-question and per-skill accuracy columns — mirroring the existing rubric gradebook CSV pattern, closing the gap where Tests previously only had a single-student DOCX/PDF summary.

#### 29.6: Comment Bank Visual Restructure (medium) ✅
- The full `/comments` page (`CommentBankPage.tsx`/`CommentBankManager.tsx`) now shows a left category sidebar (tag + item count, with an "All comments" reset) replacing the flat chip row, and each comment card carries a CEFR badge when tagged with a level plus the usage count from 29.3 surfaced on the card face — as planned, this restructure pass built directly on 29.3's counter. The compact grading-flow modal (`CommentBankModal`) is unchanged.

---

### Phase 30: Notification Center — complete ([PR #346](https://github.com/NesiciCoding/RubricMaker/pull/346))

Scoped up from the original proposal after review: a third notification type (moderation-pending, previously only a sidebar badge) was folded in alongside overdue grading and unread messages, dismissal state was made cross-device rather than per-device localStorage, and the digest gained per-category opt-ins rather than a single master toggle — each a deliberate scope decision made before implementation, not creep discovered during it.

#### 30.1: Real Notification History ✅
- New `src/hooks/useNotificationFeed.ts` is the single source of truth for all three notification types, consumed by `NotificationBell.tsx`, `Sidebar.tsx`'s badge, and the new `NotificationsPage.tsx` (`/notifications`) so none of the three can drift out of sync with the others. The page has no item cap, per-type filter chips with live counts, per-item dismiss/mark-read, and a clear-all action scoped to the current filter.
- New `notification_dismissals` table (migration 065, owner-scoped jsonb-doc pattern matching `document_comments`/`question_bank_items`) persists dismissals for overdue-grading and moderation-pending across a teacher's devices — a deliberate step up from Phase 28.1's per-device-only localStorage dismissal, since Supabase-primary sync is this app's stated default. A dismissal is a snooze, not a resolve: it's keyed by a per-type fingerprint (e.g. a student's `lastGradedAt`) so a stale dismissal is ignored and the notification reappears once genuinely new (student regraded, then overdue again; second-marker entry re-submitted).
- Unread messages deliberately got **no** new dismissal row — `Message.readByTeacher` (migration 050) was already real, per-message, cross-device-synced state, so "dismissing" a message notification is marking it read via the existing `markMessageReadByTeacher` action, not a parallel snooze mechanism.
- `NotificationBell.tsx` gained a moderation-pending section and a "View all" footer link; its popover stays capped at 5 items per section for brevity, with the full uncapped list living on the new page.

#### 30.2: Extend the Email Digest Beyond Moderation ✅
- `scheduled-digest` now checks three independent `Settings` flags per teacher (`digestEmailEnabled` for moderation, kept as-is for back-compat; new `digestOverdueGradingEnabled`, `digestUnreadMessagesEnabled`, both defaulting off) and sends **one** combined email per teacher covering whichever enabled categories have a non-zero count, rather than a master on/off toggle — a teacher can opt into overdue-grading emails without also getting message-digest emails.
- Two new SQL count functions (`get_overdue_grading_count()`, `get_unread_messages_count()`), same `SECURITY DEFINER`/`service_role`-only shape as the existing `get_pending_moderation_count()` (059), verified directly against a local Postgres instance (correct counts, correct grant restrictions) — same verification bar Phase 28.4 set for RPC changes.
- `SettingsPage.tsx`'s single "Email Digest" checkbox became three independent ones under one card.

---

### Phase 31: Accessibility Coverage Catch-Up — complete ([PR #358](https://github.com/NesiciCoding/RubricMaker/pull/358))

As of Phase 30 only 8 pages plus 4 components had an automated axe check — overwhelmingly pages shipped before roughly Phase 16. A source audit (31 Jul 2026) found **39** uncovered page components: not just the handful the original proposal named, but the entire teacher navigation surface, the admin/settings/moderation cluster, and the whole student portal. Scope decided during planning: **comprehensive** — every uncovered page. Purely a test-coverage addition (mirrors Phase 13.1), no new UI beyond the small a11y fixes each page's audit surfaced.

**Outcome:** **all 39 pages now have an axe test and all pass** (suite runs 2798 passing, 0 skipped). An initial three (`StatisticsPage`, `ModerationQueuePage`, `PeerReviewView`) OOM'd the jsdom worker and were briefly deferred, then resolved in 31.8 below. Real violations found along the way were fixed inline per the fix-small-defer-large policy. `color-contrast` and `region` stay disabled in `axeOptions` (jsdom has no rendering engine; pages render outside the app-shell landmark — contrast is enforced separately via `contrastCheck.ts` in CI).

**Test-harness note:** rendering ~47 full pages in one jsdom worker exhausts the worker heap, so the suite is split across three files — `pages.a11y.test.tsx` (the original 12 + teacher pages, 31.1–31.5), `pages.admin.a11y.test.tsx` (31.6), and `pages.student.a11y.test.tsx` (31.7). Vitest isolates memory per file, so the split keeps every suite green. Full run: 2793 passing, 3 skipped.

#### 31.1: Assessment authoring & results (teacher) ✅
- `QuestionBankPage`, `TestBuilderPage`, `TestListPage`, `TestResultsPage` all axe-clean. `TestResultsPage` is seeded with a real graded submission so its per-question tables are genuinely audited (guarded against the not-found fallback).

#### 31.2: Flashcards & vocabulary (teacher) ✅
- `FlashcardsPage`, `FlashcardDeckPage`, `VocabularyDashboardPage`. **Fix:** `FlashcardsPage` deck cards were a `<div role="button">` wrapping real edit/delete `<button>`s (`nested-interactive`); refactored to a stretched-link overlay (a sibling overlay button navigates; action buttons sit above it via z-index), verified in-browser (whole-card click + action buttons both work).

#### 31.3: Essays, peer review, comment/marketplace/news ✅
- `EssayListPage`, `EssayBuilderPage`, `PeerReviewAnalyticsPage`, `CommentBankPage`, `MarketplacePage`, `NewsFlashesPage`. **Fix:** `EssayBuilderPage` was the last page using the unassociated `form-label` pattern — the prompt textarea, word-count/time number inputs and deadline input had `label` violations and the rubric-connector `<select>` had no accessible name; associated each via `htmlFor`/`id` and gave the select an `aria-label`.

#### 31.4: Speaking, CEFR & live monitoring ✅
- `SpeakingSession`, `StudentCefrOverviewPage`, `LiveMonitorPage` (renders without a live Realtime connection under the mock). **Fix:** `SpeakingSession`'s timer-duration number input and overall-comment textarea had unassociated labels; associated via `htmlFor`/`id`.

#### 31.5: Core teacher navigation & data pages ✅
- `Dashboard`, `ActivityDashboardPage`, `RubricList`, `StudentsPage`, `ExportPage`, `AttachmentsPage` covered. Notably **Dashboard's and RubricList's `role="button"` cards do NOT nest interactives** — the card-nesting pattern flagged as possibly pervasive turned out to be unique to `FlashcardsPage`. **Fixes:** `RubricList`'s per-rubric speaking-session `<select>` (`select-name` → `aria-label`); `StudentsPage`'s icon-only add-class button (`button-name` → new `studentsPage.add_class` key, all 5 locales); `AttachmentsPage`'s filter selects (`htmlFor`/`id` + `aria-label`). `StatisticsPage` (once its OOM was cured in 31.8) needed `htmlFor`/`id` on the filter selects in **all three** view modes — rubric, student and compare (`select-name`); the a11y test now toggles into the student and compare views so those branches are actually audited, not just the default rubric view.

#### 31.6: Admin, settings & operational pages ✅
- `AdminPage`, `SettingsPage`, `MessagesPage`, `OnboardingPage`, `DocsPage`, `PrivacyPage` covered. **Fix:** `SettingsPage` section tabs were `<button aria-selected>` with no role (`aria-allowed-attr`); added `role="tablist"`/`role="tab"` (matching the `StudentProfilePage` tab pattern) and updated the tests that located those tabs by button role. `ModerationQueuePage` is axe-clean once its OOM was cured in 31.8.

#### 31.7: Student portal (all student-facing routes) ✅
- `StudentPortalPage`, `SelfAssessPage`, `StudentLearningPathPage`, `StudentFlashcardStudyPage`, and the share-code entry pages (`StudentFeedbackPage`, `RubricPreviewPage`, `StudentTestPage`, `StudentEssayPage`) covered. **Fixes:** `StudentPortalPage`'s `Section` title was `<h3>` and its nested `WorkGroup` title `<h4>` under the page `<h1>` (`heading-order`) → the `Section` becomes `<h2>` and the `WorkGroup` `<h3>`, preserving the parent/child nesting (inline font-size keeps the visual sizes); its message-context `<select>` gained a purpose-specific `aria-label` via a dedicated `studentPortal.messages_context_label` key (all 5 locales); the first-visit Joyride tour is suppressed in the test so axe audits the real page, not the tour tooltip. `StudentFlashcardStudyPage`'s deck-not-found **and** deck-found (`my_progress_heading`) `<h3>`s under the page `<h1>` → `<h2>`. `PeerReviewView` is axe-clean once its OOM was cured in 31.8.

#### 31.8: Resolved — the three OOM pages now render ✅
- `StatisticsPage`, `ModerationQueuePage`, and `PeerReviewView` each exhausted the jsdom worker's heap on mount. **Root cause:** the shared `useApp()` test mock returned a fresh object with fresh `[]` arrays on *every* call, so any page whose effect depends on a context array and `setState`s from it (e.g. `PeerReviewView` re-creates its draft entry keyed on `peerReviews`) re-ran that effect on every render — an unbounded `setState → re-render → new array ref → effect` loop. It was a pure test-harness artifact: in the real app those references are stable, so it never loops there. (This is why a bigger heap and a recharts stub both failed — an infinite loop hits any heap ceiling.)
- **Fix:** build the mocked context value **once** per test file (a `base` const in the `vi.mock` factory) so array references are stable across renders; `useApp()` spreads `appStateOverride` on top where a suite needs seeded data. All three tests were unskipped — the suite now runs **2798 passing, 0 skipped** (the two extra are the StatisticsPage student/compare-view a11y cases added during the CodeRabbit review round). With the pages finally rendering, `StatisticsPage` surfaced a real `select-name` violation (rubric + class filter selects) that was fixed inline; `ModerationQueuePage` and `PeerReviewView` are axe-clean. **All 39 pages are now covered.**

---

### Phases 44–49a: EFL Test-Builder Expansion — complete ([PR #556](https://github.com/NesiciCoding/RubricMaker/pull/556), [#594](https://github.com/NesiciCoding/RubricMaker/pull/594)–[#599](https://github.com/NesiciCoding/RubricMaker/pull/599))

Planned in `docs/TEST_BUILDER_EFL_EXPANSION_PLAN.md` and tracked on the project board rather than on this page. Shipped: authoring aids and a per-student read-aloud accommodation (44), tolerant answer matching and distractor suggestions (45), grid and word-bank question types (46), listening and speaking controls — play limits, dictation, option audio, prep time (47), key word transformation and word formation (48a), error correction and sentence builder (48b), and rubric-scored test tasks with writing insights (49a). See [Tests & Practice](Tests-and-Practice).

---

## 🆕 New Capabilities (proposed, 20 Jul 2026)

Phases 27–31 above all extend a pattern the app already ships somewhere else. The four phases below are different in kind: genuinely new capabilities that don't exist in any form today, verified by grep against the current codebase before proposing (two other candidates researched alongside these — read-aloud/TTS and per-student multiple-choice option shuffling — turned out to already be shipped, for essays and for question/matching-pair order respectively, so they were dropped rather than re-proposed as new). Each still builds on an existing domain and existing infrastructure rather than introducing an unrelated feature; none require an AI/LLM call or a paid dependency, matching the project's standing constraints.

### Phase 32: Live Synchronous Quiz Mode — proposed (no implementation found as of Oct 2026)

Every test today is self-paced: a student opens a share link whenever they want and works through it alone, while the teacher watches asynchronously via `LiveMonitorPage.tsx`'s Realtime presence/answer stream (`useLiveSessionTelemetry.ts`, broadcast channels named `monitor:{kind}:{assignmentKey}`, recently hardened in [PR #332](https://github.com/NesiciCoding/RubricMaker/pull/332)). There is no teacher-paced, whole-class-simultaneous mode anywhere — confirmed by grep, no leaderboard, no lockstep question advance, no live response-distribution view exists.

#### 32.1: Live Session Entity & Room Join (large)
- New lightweight `LiveQuizSession` (session code, source `QuestionBankItem` set, current question index, status) — deliberately not a full `Test`/`StudentTest` record, since a live session is transient by nature. Students join via a short room code on their own device (same share-code/anonymous-auth pattern used for `get-test-assignment`), teacher advances one question at a time from a host view.
- Reuses the exact Realtime channel/broadcast plumbing already proven in `LiveMonitorPage.tsx` — this is the one piece of real infrastructure reuse across all four new phases.

#### 32.2: Live Response Distribution & Leaderboard (medium)
- Between questions, the teacher's host view shows a live bar chart of how the class answered (correct/incorrect/per-option split) and a running leaderboard (speed-weighted scoring, deterministic — first-correct-answer bonus, no AI). Reuses `QuestionBankItem`'s existing CEFR/tag metadata to let a teacher assemble a session quickly from bank content already on hand.
- **Risk to flag explicitly:** Realtime *broadcast* events aren't persisted DB rows, so a page refresh mid-session needs an explicit resync strategy (e.g. periodic state snapshot via `presence` or a lightweight persisted `current_question_index` the client re-reads on reconnect) — this needs deliberate design, not an afterthought.

---

### Phase 33: Paper Answer-Sheet Scanning — complete ([PR #508](https://github.com/NesiciCoding/RubricMaker/pull/508)–[#514](https://github.com/NesiciCoding/RubricMaker/pull/514))

> Shipped as handwriting scanning in the grading view plus CITO-style answer-sheet scanning on the Tests page (bubble detection + on-device OCR, always reviewed before saving), with a `scans` bucket and one-year retention. Plan: `docs/PHASE_33_SCAN_OCR_PLAN.md`.

`tesseract.js` is already a dependency used for full-page OCR-to-plain-text on essay/document attachments (`src/utils/textExtraction.ts`), but nothing in the app reads a photographed *paper* test back into structured answers — confirmed by grep, no bubble/OMR/answer-sheet concept exists anywhere. This is the one genuinely new capability among the four with a real accuracy caveat, so it's scoped conservatively.

#### 33.1: Bubble-Sheet Multiple-Choice Scanning (large)
- A teacher photographs a fixed-layout answer sheet for a multiple-choice `Test`; deterministic image processing (Canvas pixel-darkness thresholds at known bubble positions — classic OMR, not AI/ML) detects which option was marked per question, mapped onto the existing `TestQuestion`/`TestOption`/`StudentTest.answers` model.
- Ships as **assisted entry, not silent auto-scoring**: every detected answer set renders in a manual-review/correction UI (extending `TestSubmissionImportModal.tsx`'s existing "insert a submission" pattern with a new "scan" tab alongside its current share-code-paste tab) before it's saved — phone-camera photos of paper are inherently noisy (lighting, skew, smudges), so a silent-auto-score path would be a correctness risk this phase deliberately avoids.

#### 33.2: Handwritten Short-Answer Capture (stretch, large)
- Deliberately sequenced after 33.1 and only once bubble-sheet detection is proven reliable in real classroom use: route a photographed short-answer region through the same `tesseract.js` OCR path already used for essay attachments, pre-filling (never auto-scoring) the short-answer field for teacher review. Handwriting OCR accuracy is materially lower than typed-text OCR — this stays a pre-fill convenience, not a scoring mechanism, consistent with 33.1's manual-review requirement.

---

### Phase 34: Deterministic Writing Analytics for Essays — complete ([PR #575](https://github.com/NesiciCoding/RubricMaker/pull/575))

Extends the EFL feature backlog's "Writing Workshop Feedback Mode" — Phase 26 shipped its document-view/inline-comment half; this is the still-open statistics/trend half. Confirmed by grep: `wordCount` exists only as a display counter (`essayExport.ts`, `LiveDraftPanel.tsx`), no sentence-length variance, transition-word detection, readability scoring, or cross-task weakness trend exists anywhere in `src/utils/`.

#### 34.1: Per-Essay Text Statistics Panel (medium)
- Pure string/regex math, no AI: word and sentence counts, sentence-length variance, transition-word frequency (matched against a small static word list), and a Flesch-Kincaid-style readability score. Surfaced as a panel alongside `EssayEditor.tsx`'s existing view, visible to both teacher (grading) and student (self-review while drafting).

#### 34.2: Cross-Essay Weak-Criterion Trend Aggregator (medium-large)
- A new aggregator following the exact shape of `learningPathAggregator.ts`'s existing streak/threshold detection (deterministic, rule-based) — but scoped to a student's essay-linked `RubricCriterion` scores over time, surfacing "this student has scored low on [criterion] across N of their last M writing tasks" as a recurring-weakness flag. Natural home is alongside the existing Learning Path recommendations (Phase 16.1) and comment-bank tag-matching (Phase 21.5), reusing both patterns rather than building a fourth intervention-detection mechanism from scratch.

---

### Phase 35: Parent/Guardian Read-Only Portal — proposed (no implementation found as of Oct 2026)

The app's share-code architecture (`studentShareCode.ts`/`essayShareCode.ts`/`testShareCode.ts`, `/feedback/:code`, `/preview/:code`, anonymous-Supabase-auth edge functions like `get-test-assignment`) is real, reusable infrastructure — but there is no parent-facing surface, and `Student` has no guardian contact field at all (confirmed by grep across `src/types/index.ts`). This is a wholly new user-facing role, not an extension of the existing student portal.

#### 35.1: Guardian Contact & Share-Code Route (medium)
- `Student.guardianEmail`/`guardianName` (optional fields, back-compat), a new read-only `/parent/:code` route and matching share-code type/edge function generated the same way `studentShareCode.ts` generates a student's own code — teacher opts a student into a parent code from `StudentProfilePage.tsx`, same UX shape as generating an essay/test share link today.

#### 35.2: Read-Only Progress Summary View (medium)
- The `/parent/:code` page itself: recent grades, upcoming due dates (reusing 14.2/14.5's "My Work" Overdue/Planned/Completed aggregation), and a CEFR progress snapshot — assembled from data `reportCardAggregator.ts` and `activityDashboardAggregator.ts` already compute, not new aggregation logic. Read-only by design (no parent login, no reply channel) to keep scope additive and avoid opening a new messaging surface prematurely.

---

## 🎨 "Option B" Mockup Follow-Ups (proposed, 22 Jul 2026)

A design mockup ("RubricMaker Option B") was audited page-by-page against current
source. Its foundational layer — colors, fonts, two-tier nav — turned out to already
be shipped (Phase 9.5); what's genuinely missing is page-content work, now written up
as the Design System section in Architecture.md and split into the phases below by
theme and risk, the same way Phases 27–35 are grouped rather than delivered as one
lump. 28.5 and 29.6 above are two smaller mockup-driven items folded into their
already-existing sibling phases instead of standing alone.

**Status (1 Aug 2026):** Phase 36 is implemented (Cards/List toggle + a shared
`SegmentedToggle`) and Phase 37 is in review — 37.1 (CEFR summary cards) shipped, and
37.2 grew from an optional header tweak into a real Statistics-chart audit (Learning
Goals line → per-rubric bar chart; Framework rose re-encoded to area-proportional
`√value`; Bloom pyramid → equal-width bars; ClassTrend/MultiClass confirmed as genuine
date-sorted trends + tooltip dates; sticky heatmap name column). Phases 38 and 40–42
below remain proposed, now with their design decisions resolved and specced in full.

### Phase 36: Rubrics & Tests — List/Card View Parity — complete ([PR #359](https://github.com/NesiciCoding/RubricMaker/pull/359))

Both list pages are cards-only today; the mockup adds a Cards/List toggle to each,
per the Card/List segmented-toggle pattern now documented in Architecture.md.

#### 36.1: Rubrics Cards/List Toggle (small-medium)
- `RubricList.tsx` has no data-table alternative to its card grid. Add the toggle;
  the List view's columns can reuse the same badges the card view already computes
  (students-graded, levels, CEFR) rather than switching to the mockup's own
  scoring-mode/updated-date badge set, since the existing badges carry real
  information already surfaced elsewhere in the app.

#### 36.2: Tests Cards/List Toggle + Surfaced Results (small-medium)
- `TestListPage.tsx` is cards-only, and submitted-count/average-score are already
  computed but hidden behind an expandable per-card panel. Add the toggle, and
  surface those two numbers on the card front (List view gets them as columns) —
  no new aggregation, just exposing data that already exists.

---

### Phase 37: CEFR Overview & Statistics — Mockup Polish — complete ([PR #360](https://github.com/NesiciCoding/RubricMaker/pull/360), [#361](https://github.com/NesiciCoding/RubricMaker/pull/361))

Both pages already match the mockup closely (confirmed by direct page audit); this
phase is intentionally small.

#### 37.1: CEFR Overview Summary Cards (small)
- `CefrOverviewPage.tsx`'s class-wide matrix/legend already matches the mockup. Add
  the 5 summary cards (skill name + level badge) above the matrix — the mockup's one
  addition this page is missing.

#### 37.2: Statistics Header Alignment (small, optional)
- `StatisticsPage.tsx` already has the CSV/Print/segmented-tabs/picker structure the
  mockup shows. Optional cosmetic-only cleanup: move the CSV button (currently
  inline in the rubric-view controls row) next to Print in the header. Chip-style
  pickers instead of the current `<select>` dropdowns are noted as the target
  convention in Architecture.md but not required here — the dropdowns work fine.

---

### Phase 38: Students Roster Redesign — Cohort Chips — complete ([PR #363](https://github.com/NesiciCoding/RubricMaker/pull/363))

**Decision resolved (was open):** switch `StudentsPage.tsx` from its left-hand
per-class tab list (one class visible at a time, single `activeClass` persisted to
`settings.activeClassId`) to a **single combined roster filtered by cohort chips**,
matching the mockup.

#### 38.1: Cohort Chip Navigation (small-medium)
- Replace the left class nav-list with a horizontal cohort-chip row (chips = classes,
  plus an "All" chip), following the filter-chip convention already on the mockup's
  Rubrics screen.
- **Keyboard-first interaction & a11y:** each chip is an *independently
  keyboard-operable toggle* — a focusable `<button>` in the tab order with
  `aria-pressed` reflecting its selected state, toggled by Enter/Space as well as
  click. Do **not** rely on Ctrl/Cmd-click for multi-select (pointer-only,
  inaccessible); modifier-click may remain an optional pointer affordance but never
  the *only* multi-select path. "All" vs individual: selecting a cohort clears "All";
  selecting "All" (or deselecting the last active cohort) returns to the all-state.
  Default is single-select (one cohort or "All") so the common case reads focused;
  multi-select is additive by toggling more chips on. Wrap the row in a `role="group"`
  with an aria-label.
- **Combined roster:** when more than one cohort (or "All") is active, add a Class
  column so rows stay attributable.
- **`activeClassId` contract (must preserve):** `settings.activeClassId` is singular,
  and existing readers treat it as exactly one class or unset ("all") — grading
  defaults and other class-scoped defaults among them. Leave it **unset for "All" or
  when multiple cohorts are selected**, and write it **only when exactly one cohort is
  selected** — never an arbitrary last-selected value or an aggregate, which would make
  dashboard/grading averages and class-scoped defaults target the wrong class. Audit
  every reader of `activeClassId` before changing the writer, or migrate those readers
  to a multi-class contract first.
- Class reorder (dnd) and voTrack badges must survive the move to chips; class-scoped
  actions ("Link rubrics to class", add/edit/merge/delete-class, CSV import/export)
  currently key off a single `activeClassData` — default to enabling them only when
  exactly one chip is selected.

#### 38.2: Roster Column/Badge Additions (small-medium, independent of 38.1)
- Add avatar-initials circles (reuse `ui/Avatar`), a CEFR·Writing badge column
  (reuse `CefrBadge`), a trend arrow, and a last-active column to the existing table —
  none of this depends on the navigation change in 38.1.

**Regression checklist:** add/edit/transfer/delete student; class create/merge/delete;
link-rubrics modal; CSV import & export; sortable columns; every `activeClassId`
downstream default.

---

### Phase 39: intentionally not used

Phase 39 is **deliberately skipped** — the two smaller mockup-driven items that would
have filled it were folded into their sibling phases 28.5 and 29.6 instead (see the top
of this section). Listed here only so the 36–42 range has no silent gap; no work is
planned under this number.

### Phase 40: Grading Page Redesign — complete ([PR #373](https://github.com/NesiciCoding/RubricMaker/pull/373): criterion × level grid behind a Cards/Grid toggle)

`GradeStudent.tsx` is the app's most complex page and the mockup's biggest structural
ask: a literal criterion×level grid (per the spec in Architecture.md) instead of the
current stacked-card-per-criterion layout, a cleaner header (avatar, class/rubric/
index, CEFR badge) replacing the current ~12-icon-button strip, and two side-by-side
panels (fine-tune slider / comment composer with inline bank quick-insert chips)
instead of the current single-column layout with a modal-based comment bank
(`CommentBankModal`).

**Design directives (resolved — the spike implements these, not re-decides them):**
1. **Single-point scoring mode keeps its current functionality and look** (it has no
   levels to column-ize) — re-skin to the updated aesthetic only. The criterion×level
   grid applies to multi-level rubrics.
2. **Preserve keyboard scoring** where possible; where a grid needs disambiguation,
   move to criterion-letter + level-number chords (e.g. `A+1`, `B+2`) and keep the
   single-key level-select for the focused row.
3. **Move the header control cluster into a settings-cog** (or similarly fitting icon)
   **menu** — feedback-only, not-handed-in, audio comment, co-grading/anchor,
   notify-on-grade — decluttering the ~12-icon strip; frequently-used actions may stay
   surfaced.
4. **Keep both** the inline comment-bank quick-insert chips *and* the existing
   `CommentBankModal` ("browse all").
5. **Sub-items become sub-cells/chips inside the criterion cell:** a sub-item with a
   point range expands to a small scorer (slider/stepper) for that range; a
   single-point sub-item stays a plain chip. The override control lives at the **bottom
   of the criterion cell**.

**Flagged explicitly, matching the risk-flag convention used in 32.2**: this page is
where grading correctness lives — sub-item scoring, overrides, audio comments, co-
grading/anchor-comparison, not-handed-in state. It needs its own design spike before
code (grid behavior at tablet width with many levels; chord capture without breaking
the existing single-key flow or text inputs; slider ↔ level-cell synchronization),
rather than being scoped as a normal-sized phase item.

---

### Phase 41: Student Portal Navigation & Focus-Mode Redesign — complete ([PR #374](https://github.com/NesiciCoding/RubricMaker/pull/374), [#375](https://github.com/NesiciCoding/RubricMaker/pull/375), [#378](https://github.com/NesiciCoding/RubricMaker/pull/378), [#379](https://github.com/NesiciCoding/RubricMaker/pull/379))

The student portal (`StudentPortalPage.tsx`) is currently one scroll-jump page, not
the mockup's Home/Assignments/Feedback/Progress tab bar; essay writing and test-
taking are separate top-level routes (`StudentEssayPage.tsx` at `/essay/:code`,
`StudentTestPage.tsx` at `/test/:code`) reached via share-links, not portal tabs.

#### 41.1: Portal Header & Tab Bar (medium-large)
- Add app logo, theme toggle, and student avatar to the portal header (currently
  text-only name/class, no avatar image, no theme toggle). Convert the scroll-jump
  section nav into a real Home/Assignments/Feedback/Progress tab bar.
- **Risk flagged explicitly**: confirm this doesn't break the existing share-link
  deep-links straight into `/essay/:code` and `/test/:code` before changing the
  portal's IA — those routes are reached from outside the portal shell entirely
  today and must keep working exactly as they do.

#### 41.2: Focus-Mode Restyle (medium-large)
- Per the Focus-mode page pattern in Architecture.md: add an exit control and a
  saved-indicator badge to `EssayEditor`'s header (currently a plain text line, no
  exit button); add a prompt+meta+"Tip" sidebar (currently a plain banner above the
  editor). Add a flagged/unseen question palette with a legend to the test-taking
  UI (currently a bottom `QuestionTimeline` bar with answered/unanswered states
  only, no flag state). Make vocabulary study (`StudentFlashcardStudyPage.tsx` /
  `FlashcardStudySession.tsx`) full-screen with a progress bar (currently a text
  count) and surface phonetic/part-of-speech fields plus a right-sidebar deck word
  list.

#### 41.3: Flashcard Model + Teacher & Student Authoring (medium)
- The focus-mode study view (41.2) only means something if the data model and
  authoring capture it: add optional `phonetic` and `partOfSpeech` fields to the
  flashcard/card type in `types/index.ts` (back-compat, optional), and let **teachers**
  enter them when creating/editing cards in the deck editor (`FlashcardDeckPage.tsx`);
  keep CSV/bulk import back-compat (new columns optional).
- **Students can create their own decks:** add a student-facing "create deck" flow,
  distinct from teacher-assigned decks. Student-owned decks are private to that student
  unless shared, must not leak into a teacher's class deck list, and follow the existing
  `isOffline()`/StorageSync persistence rules (no direct `localStorage` writes). This is
  a new user-facing capability — confirm scope in this phase's own planning before
  building.

---

### Phase 42: Vocabulary Insights Consolidation — complete

> The Vocabulary page now has a cross-deck flashcard overview panel next to the essay word-level profile and text screening. The profiler integration shipped in [PR #480](https://github.com/NesiciCoding/RubricMaker/pull/480), which GitHub titles "Phase 42" (see Phase 43 below).

Cross-deck teacher analytics is currently scattered rather than absent:
`VocabularyDashboardPage.tsx` covers essay-derived CEFR word-level profiles (not
flashcard performance), and per-deck student progress (`FlashcardInsightsPanel`,
`computeDeckInsights`) lives inline in `FlashcardDeckPage.tsx` as a per-deck-only
roster list.

**Immediate scope:** consolidate into one cross-deck view so a teacher can see
flashcard-performance trends across all their decks in one place, reusing
`computeDeckInsights` (aggregated) and the essay word-level profile as-is rather than
building a third aggregation path. Structure it as a "Vocabulary Insights" hub with
room for the profiling tools below to slot in as tabs later.

**Forward-looking — integrate the VocabKitchen-CLI analysis tools**
([vocabkitchen-CLI wiki](https://github.com/NesiciCoding/vocabkitchen-CLI/wiki)): a
**rule-based, no-AI** EFL profiler (compatible with this project's no-AI-generation
constraint) with two engines — a Vocabulary Profiler (CEFR A1–C2 + Academic Word List)
and a Grammar Profiler (grammatical structures → CEFR). The app already does a slice of
this (`VocabularyDashboardPage` = essay-derived CEFR word levels). Its 10 use-cases map
onto RubricMaker surfaces so the hub can grow into them: text-difficulty screening
before assigning a reading; pre-teaching word lists that seed a flashcard deck (ties to
41.3 authoring); writing grammatical-range assessment alongside the Phase 34 essay
stats; lexical–grammar mismatch flags; textbook/material comparison; curriculum
validation; batch document analysis (reuses existing OCR/Mammoth); and CSV reporting.
**Integration approach** — port the profilers' word/grammar taxonomies into
deterministic `src/utils/` modules (matching the rule-based
`masteryProfileAggregator`/`learningPathAggregator` pattern) vs. call out to the CLI /
an edge function — is decided in this phase's own planning. Constraints hold: no AI, no
paid dependencies, offline-capable, deterministic. The near-term deliverable is only
the cross-deck flashcard consolidation plus a hub shell scoped to accept these tools;
the profiler integration is broken out as **Phase 43** (below), whose word-level half this one prepares the ground for.

---

### Phase 43: CEFR Word-Level Profiler Integration (VocabKitchen-CLI) — complete ([PR #480](https://github.com/NesiciCoding/RubricMaker/pull/480), numbered Phase 42 there)

> Shipped as the generated 64k-word CEFR index plus AWL/NAWL scoring (`src/data/cefrLevels.ts`, `academicWordLists.ts`; provenance in `docs/VOCAB_WORDLISTS_PROVENANCE.md`) and text screening on the Vocabulary page.

Expands Phase 42's "forward-looking" note into a committed phase. Ports the
**word-level** half of
[vocabkitchen-CLI](https://github.com/NesiciCoding/vocabkitchen-CLI)'s
`vocab_profile.py` — a rule-based, dependency-free CEFR + academic-vocabulary
profiler — into RubricMaker as deterministic `src/utils/` code. The **grammar**
profiler (`grammar_profile.py`, needs a spaCy parse) stays a separate later phase
(see "Out of scope" below).

**Why now / driving use case:** the app already profiles essay vocabulary by CEFR
(`cefrVocabularyProfiler.ts`; essay-derived word levels on `VocabularyDashboardPage`),
but (a) it has **no academic-vocabulary dimension** (AWL/NAWL), and (b) CEFR
gap-filling currently leans on the paid Cambridge Dictionary API (`cambridgeApi.ts`),
which returns `<lvl>` for only a fraction of words and needs a key. This phase makes
CEFR word-leveling a fully-bundled, offline, deterministic capability and retires the
paid dependency. Source research is documented in
[`vocabkitchen-CLI/DICTIONARY-SOURCES.md`](https://github.com/NesiciCoding/vocabkitchen-CLI/blob/main/DICTIONARY-SOURCES.md)
and `WORDLISTS.md`.

**43.1 — Port the word lists as bundled data.**
- Source lists (from `vocabkitchen-CLI/WordLists/`): `CEFR/{A1..C2}.txt` (Maximax67
  Words-CEFR-Dataset — **MIT, bundle-safe**), `AWL/awl.txt` (Coxhead Academic Word
  List — academic use + attribution), `NAWL/nawl.txt` (**CC BY-SA 4.0, share-alike**).
- **License decision required before bundling:** NAWL is share-alike — shipping it
  inside RubricMaker imposes CC BY-SA attribution + same-license redistribution on that
  data file. CEFR (MIT) and AWL ship freely. Either accept the NAWL notice in a
  `NOTICE`/`Data-and-Privacy` entry, or make the NAWL dimension optional/omitted.
- Convert the `.txt` lists to the existing `src/data/*Vocabulary.ts` module shape
  (cf. `cefrjVocabulary.ts`, `openCefrVocabulary.ts`); keep a `scripts/` regenerator so
  the lists can be rebuilt from upstream.

**43.2 — Reconcile with the existing CEFR profiler (don't fork it).**
- `cefrVocabularyProfiler.ts` already merges CEFR-J + OpenCEFR into
  `MERGED_VOCABULARY` (lowest-level-wins). Fold the Maximax67 CEFR list into the **same**
  merge as a third source; do not build a parallel profiler.
- Add an **academic-vocabulary** result alongside the CEFR profile: per word — AWL
  member? NAWL member? — as a new field on `CefrVocabProfile` (or a sibling
  `AcademicVocabProfile`), aggregated the same way. This is the net-new capability.
- **Tokenizer decision:** `vocab_profile.py` faithfully reproduces the original C#
  `PunctuationTokenizer` (placeholder tokens + half-even percentage rounding) for
  byte-identical output vs. the CLI. RubricMaker already tokenizes in
  `cefrVocabularyProfiler.ts`. Decide in this phase's planning: (a) reuse the app
  tokenizer (simpler; CLI/app percentages may differ by rounding) — **recommended** — or
  (b) replicate the C# tokenizer only if output-parity with the CLI is a stated
  requirement.

**43.3 — Online-enrichment swap (definitions / phonetics / POS).**
- Replace the paid Cambridge path with the **Free Dictionary API** prototype
  (`src/services/freeDictionaryApi.ts` — drop-in for `cambridgeApi.lookupWord`: same
  `{ level, definition }` contract plus `phonetic` / `partOfSpeech` / `example`, no key,
  session-cached). CEFR `level` now comes from the bundled profiler (43.2), **not** the
  dictionary API — the API supplies definition/IPA/POS only.
- Offline / failure fallback: bundle **Open English WordNet** (CC BY 4.0, offline JSON)
  for definitions when the API is unreachable, per the layered architecture in
  `DICTIONARY-SOURCES.md`.
- Wire `VocabularyListEditor`'s "Look up" to the new service; keep the "fill only empty
  fields, fail silently offline, never overwrite teacher-entered values" contract.
  Retire `cambridgeApi.ts` and the `settings.cambridgeApiKey` field (back-compat: ignore
  any stored key).

**43.4 — Surface: text-difficulty screening.**
- New entry on the "Vocabulary Insights" hub (the shell Phase 42 leaves room for):
  paste/upload a text → CEFR band distribution + academic-vocab share + off-list words,
  with a `--target-level`-style coverage read ("what % sits at/below B1, what exceeds
  it"). Reuses `textExtraction.ts` (OCR/Mammoth) for document input and the existing CSV
  export path.
- Ties to Phase 41.3 (flashcard authoring): off-list / above-target words become a
  "pre-teach these" deck seed.

**Out of scope (separate later phase):** the **Grammar Profiler**
(`grammar_profile.py`) — it needs a spaCy parse, far heavier than word-list lookup.
Build-time preprocessing vs. a WASM/edge parse vs. a reduced rule set is its own
investigation, tracked separately.

**Constraints (unchanged):** no AI generation, no paid dependencies, offline-capable,
deterministic — matches the `masteryProfileAggregator` / `learningPathAggregator`
rule-based pattern. The documentation-maintenance rule (DocsPage / README / LandingPage)
applies as each surface ships.

---

## 🗂️ Deferred Indefinitely (Multi-Tenant Features)

Scoped out and not currently planned — each needs a second school, an external integration partner, or a concrete external consumer to design against, none of which exist yet at a single-school deployment. Revisit if the app is ever adopted by more than one school, or a real consumer appears.

- **LTI 1.3 LMS integration** (Canvas, Blackboard, Moodle) — deferred from Phase 6; needs a live LMS sandbox to verify OAuth/launch flows. CSV-based roster import (Clever, OneRoster) already covers the common "get students into the app" need.
- **Public/cross-tenant rubric marketplace** — deferred from Phase 6; shipped as school-scoped only. A cross-school marketplace would need a moderation queue, abuse controls, and report/flag tooling that don't exist yet, and isn't useful until there's a second school to share with.
- **Native Magister SIS API integration** (bulk import + live sync) — CSV path already covers current production use; reserved for community contribution.
- **Read-only public reporting API** — deferred from Phase 11.3, most recently re-deferred under Phase 19. Not multi-tenant per se, but blocked on the same "no second consumer to design the response shape against" condition. If one appears, this needs a Supabase Edge Function reusing `gradeCalc.ts`-style aggregation (never raw tables), pre-anonymized server-side, gated by a per-school opt-in and a scoped inbound API key — no such opt-in/API-key pattern exists in the schema today.

---

## 🎓 Development Notes

### Testing Standards

- **Unit tests:** Vitest — coverage thresholds raised in Phase 13.1: `lines`/`statements` 65%, `functions` 60%, `branches` 58% (`vite.config.ts`; see `npm run coverage`)
- **E2E tests:** Playwright, including dedicated `mobile-chrome`, `supabase`, and `chromium-fake-media` (real audio recording, Phase 13.2) projects; the `supabase` project runs in CI on every PR against a real migrated stack (`.github/workflows/ci.yml`'s `e2e-supabase` job)
- **i18n:** Parity tests across EN, NL, FR, DE, ES locales — new locales must pass the same parity check and be checked against existing UI layout for overflow
- **Accessibility:** axe-core in CI (WCAG 2.1 AA minimum; AAA contrast enforced via `contrastCheck.ts`). Since then a Playwright **axe gate** (`e2e/specs/51-a11y.spec.ts`, WCAG 2.0/2.1/2.2 A+AA, every route in light and dark, baseline in `e2e/a11y-baseline.json`) runs in CI as well. Per-page axe coverage was extended to **all 39** previously-uncovered pages in Phase 31 (split across `pages.a11y.test.tsx`, `pages.admin.a11y.test.tsx`, `pages.student.a11y.test.tsx` for per-worker memory isolation).
- **Performance:** Supabase-connected sync latency benchmarks for > 100 rubrics; Lighthouse audited against a production build (Phase 13.3) — re-run after any change to the landing page or its bundle
- **Pre-commit/pre-push (Phase 13.5):** Husky + lint-staged — `eslint --fix` + `prettier --write` on staged files at commit time, whole-project `npm run typecheck` at push time. Don't bypass with `--no-verify`; if a hook fails, fix the underlying issue.

### Storage Architecture Note

The project was repositioned in Phase 13/14's maintenance pass ([PR #249](https://github.com/NesiciCoding/RubricMaker/pull/249)) from "offline-first" to **Supabase-primary, offline-capable (reduced capabilities)** — see the "Storage rule" section in the root `CLAUDE.md` for the exact `isOffline()`/pending-queue semantics. Any new sync-touching code should be checked against that rule, not against the older offline-first framing still referenced in some pre-Phase-13 PR descriptions above.

---

*Last updated: 26 October 2026 — statuses of Phases 32–43 corrected against merged PRs, Phases 44–49a added, and the project board named as the live roadmap.

Earlier (31 July 2026) — Phase 31 (Accessibility Coverage Catch-Up) shipped as [PR #358](https://github.com/NesiciCoding/RubricMaker/pull/358): all 39 previously-uncovered pages now have an axe test across three suite files (**2798 passing, 0 skipped**), with real violations fixed inline (nested-interactive card, unassociated form labels, unnamed selects/buttons, `aria-selected` without `role="tab"`, heading-order skips). Three pages (`StatisticsPage`, `ModerationQueuePage`, `PeerReviewView`) initially OOM'd the jsdom worker; 31.8 traced it to unstable `useApp()` mock references causing an infinite effect loop, fixed by building the mock value once — all three now render and pass. This branch also merges [PR #357](https://github.com/NesiciCoding/RubricMaker/pull/357) (the dedicated stretched-link nested-interactive fix), ceding `FlashcardsPage` to it. A CodeRabbit review pass was addressed on top: dropped a hardcoded label fallback, extended StatisticsPage a11y to its student/compare views, restored the StudentPortal `Section`/`WorkGroup` heading nesting (h2→h3 rather than a flattened pair), gave the message-context select and the deck-found progress heading dedicated fixes, and hardened the SettingsPage deep-coverage tests (mandatory tab navigation) — the `SettingsPage` `role="tab"` pattern was kept, matching `StudentProfilePage`, which CodeRabbit agreed with. Same session: Phase 29 (Question Bank, Comment Bank & Export Reach) marked complete — all six "expand before add" items shipped as [PR #345](https://github.com/NesiciCoding/RubricMaker/pull/345) (question-bank JSON export, marketplace question-bank items via migration 065, comment-bank usage analytics, PDF style-template support, whole-class test-results CSV, comment-bank sidebar/CEFR-badge restructure). Note Phase 29 landed after Phase 30 in wall-clock order — 30 merged first.

Earlier (26 July 2026) — Phase 30 (Notification Center) shipped as [PR #346](https://github.com/NesiciCoding/RubricMaker/pull/346), scoped up during planning from the original two-source proposal to three (adding moderation-pending), from per-device to cross-device dismissal persistence, and from a single digest toggle to three independent per-category ones.

Earlier (20 July 2026, net-new features pass) — added a "🆕 New Capabilities" section (Phases 32–35), scoped separately from Phases 27–31 because those extend an existing pattern while these introduce something the app can't do in any form today: a live teacher-paced synchronous quiz mode reusing the live-monitor Realtime plumbing, paper answer-sheet scanning via deterministic OMR/OCR with a mandatory manual-review step, deterministic per-essay writing statistics plus a cross-essay weak-criterion trend aggregator (closing out the EFL backlog's long-open "Writing Workshop Feedback Mode" stats half), and a read-only parent/guardian portal on the existing share-code architecture. Two other researched candidates — read-aloud/TTS and per-student multiple-choice option shuffling — turned out to already be shipped (for essays, and for question/matching-pair order respectively) and were dropped rather than re-proposed. Two more candidates (a seating-chart tool, a unit/curriculum planner) were researched and presented but not selected for this pass. All four new phases hold to the same constraints as the rest of the roadmap: no AI/LLM, no paid dependencies, offline-capable by design.

Earlier (roadmap cleanup pass, same day): full re-audit against current source (`git log`, `gh pr list`, direct code checks) found that every item under the old "Future Roadmap" heading (Phases 19–26, including 21.6 which the wiki still listed as open) was already implemented and merged, along with three PRs never reflected in the roadmap at all: [#319](https://github.com/NesiciCoding/RubricMaker/pull/319) (Question Bank full editor/search/bulk actions, folded into Phase 25), and [#332](https://github.com/NesiciCoding/RubricMaker/pull/332)/[#333](https://github.com/NesiciCoding/RubricMaker/pull/333) (live-monitor realtime bug fix + e2e coverage expansion, duplicated-functionality audit — folded into "Platform Stability & Sync Hardening"). All of it moved into Completed Phases. The Known Issues & Technical Debt table was retired: its Magister row duplicated the Deferred Indefinitely entry, and both e2e-spec rows were confirmed resolved by PR #332 (both specs pass cleanly against a real Supabase stack; CI's `e2e-supabase` job now runs them on every PR). Phases 0–12 were condensed for length now that they're purely historical. A fresh code-level audit (not speculative) produced five new proposed phases (27–31): Speaking skill parity (the one skill that never got a CEFR/export/statistics pass the others did), a quick-wins bucket (a real notification-persistence bug, a lazy-loading gap matching a pattern already proven elsewhere in the same file, and duplicated blob-download code despite `file-saver` already being a dependency), Question/Comment Bank + export reach (extending patterns already shipped for sibling features), a real notification center building on 21.6's digest infrastructure, and an accessibility test-coverage catch-up for every page shipped since roughly Phase 16. No AI/LLM content generation and no paid dependencies in any of it, per longstanding project constraints.

Earlier history (pre-cleanup) is preserved in this page's git history on the wiki repository.*
