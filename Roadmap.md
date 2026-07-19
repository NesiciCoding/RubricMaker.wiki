# Development Roadmap

## 🎯 Overview

RubricMaker is a rubric and grading app for teachers: **self-hostable with full functionality** (Supabase backend for persistence, sync, multi-device and multi-teacher features) and **offline-capable with reduced capabilities** — without a Supabase connection it still runs entirely from browser `localStorage`, but cloud-only features (collaboration, student portal, multi-device access) are unavailable. This roadmap lists completed phases first (newest at the top of that section is the most recently shipped), then planned work.

The app is currently deployed and used within a single school. Several deferred/future items below (multi-tenant marketplace, LMS integration, public reporting APIs) are explicitly lower priority until there's a second school or an external integration partner to design against.

---

## ✅ Completed Phases

### Phase 0: MVP & Core Features (Launched)
- ✅ Rubric builder, interactive grading, CEFR framework, essays, analytics, multi-format export, student portal, offline-first localStorage architecture, basic theming.

### Phase 1: Cloud Sync & Collaboration ([PR #128](https://github.com/NesiciCoding/RubricMaker/pull/128))
- ✅ Sync conflict resolution (LWW merge), Cambridge English framework mapping, one-click theme bundles.

### Phase 2: Infrastructure Stabilization ([PR #131](https://github.com/NesiciCoding/RubricMaker/pull/131))
- ✅ Multi-device e2e tests, LWW extended to every editable collection, wiki documentation pass.

### Phase 3 & 3.5: EFL Classroom Enhancements ([PR #134](https://github.com/NesiciCoding/RubricMaker/pull/134)–[#136](https://github.com/NesiciCoding/RubricMaker/pull/136), [#140](https://github.com/NesiciCoding/RubricMaker/pull/140), [#143](https://github.com/NesiciCoding/RubricMaker/pull/143))
- ✅ Speaking session recordings, vocabulary profiling dashboard, peer review analytics, full testing environment, hot-text/cloze questions, standalone essays workspace.

### Phase 4: Admin & School Operations ([PR #144](https://github.com/NesiciCoding/RubricMaker/pull/144)–[#146](https://github.com/NesiciCoding/RubricMaker/pull/146))
- ✅ Multi-class statistics, activity dashboard, roles + RLS + retention/audit log, CSV roster sync, self-hosting ops docs.

### Phase 5: UI/UX Polish ([PR #147](https://github.com/NesiciCoding/RubricMaker/pull/147)–[#153](https://github.com/NesiciCoding/RubricMaker/pull/153))
- ✅ Mobile grading, WCAG 2.1 AAA contrast + a11y test coverage, page tours/tooltips, skeleton loading states.

### Phase 6: Strategic Features ([PR #157](https://github.com/NesiciCoding/RubricMaker/pull/157))
- ✅ Rule-based student learning paths, school-scoped rubric marketplace, CSV roster-import auto-detection, test summary export, consolidated report card export. (LTI and a public/cross-tenant marketplace were scoped down before implementation — see "Deferred Indefinitely" below.)

### Phase 7: Longitudinal & Historical Insight ([PR #159](https://github.com/NesiciCoding/RubricMaker/pull/159))
- ✅ Multi-year student class history, rubric version diffing, standards coverage gap analysis.

### Phase 8: Collaboration & Department Workflow ([PR #160](https://github.com/NesiciCoding/RubricMaker/pull/160))
- ✅ Co-grading/moderation queue, department-shared rubric/comment-bank libraries, grading task assignment, drag-and-drop reordering, cohort-based filtering.

### Phase 9: Accessibility & Reach Expansion ([PR #202](https://github.com/NesiciCoding/RubricMaker/pull/202)–[#226](https://github.com/NesiciCoding/RubricMaker/pull/226))
- ✅ RTL-ready CSS logical properties, installable offline PWA, dyslexia-friendly reading mode, expanded essay exports (Markdown/DOCX/PDF).

### Phase 9.5: UX Audit, Navigation Redesign & Visual Refresh ([PR #202](https://github.com/NesiciCoding/RubricMaker/pull/202)–[#226](https://github.com/NesiciCoding/RubricMaker/pull/226), [#237](https://github.com/NesiciCoding/RubricMaker/pull/237))
- ✅ Two-tier navigation redesign, "Warm Scholar" re-skin, deeper per-student CEFR profiles, live-session nudges, full UX audit (23 findings, all resolved), offline-storage rule fix ([PR #175](https://github.com/NesiciCoding/RubricMaker/pull/175)).

### Phase 10: Improved Searching & Querying ([PR #227](https://github.com/NesiciCoding/RubricMaker/pull/227)–[#231](https://github.com/NesiciCoding/RubricMaker/pull/231))
- ✅ Global spotlight search, global active-class selector, Statistics custom views, dedicated export-page student selector.

### Phase 11: Data Portability & School-System Interop ([PR #238](https://github.com/NesiciCoding/RubricMaker/pull/238))
- ✅ Gradebook export presets (Magister/SOMtoday), calendar/due-date `.ics` export for essays. (Public reporting API and test due-dates deferred — test due-dates shipped in Phase 15.4 below; the public reporting API is tracked under "Deferred Indefinitely" below. *Corrected 10 Jul 2026 — the original "see Phase 17 below" pointer was dead: Phase 17 was skipped entirely and never carried either item.*)

### Phase 12: Improving the Application (Exports and Group Work) — scoped slices complete
- ✅ 12.1 (partial) TipTap mark coverage in essay exports — color/highlight/font/table/task-list support in the HTML→DOCX/Markdown walker.
- ✅ 12.2 (partial) Period Report improvements — de-duplicated naming, comment sanitization, real grade-trend chart.
- ✅ 12.3 phase 1 — group-graded rubric (duplicate-scores across a `groupId`), with a new group-grade entry point and sync fan-out.
- Verification: typecheck/lint clean, 1846/1846 unit tests, i18n parity, coverage above threshold at the time. (Styling-template import/export and per-criterion group scope deferred — both shipped as Phase 19.1 and 19.3 below. *Corrected 10 Jul 2026 — the original "see Phase 17 below" pointer was dead: Phase 17 was skipped entirely and neither item landed under that number.*)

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
- **Pre-flight check, confirmed GO**: verified by direct code trace that `LinkedFrameworkDescriptor.descriptorId` (the grammar tag already usable on a `RubricCriterion`, via `CefrPickerModal.tsx`) shares an id scheme with `GrammarItem.id` with zero transformation — cross-checked against the essay grammar-detection feature, which does the same exact-id lookup today. No bridging layer was needed.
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
- New `NewsFlashesPage.tsx` (teacher create/curate, under Assessments → News Flashes) plus a `NewsFlashTimeline` component on the student portal: a chronological timeline of flashes plus an unread badge (matching the existing `NotificationBell` visual pattern) — **shipped scope for v1: portal-only, no email digest**. A real digest would need `pg_cron` or an external scheduler (no batching/scheduling primitive exists today), which is a materially bigger lift than "reuse the notification pipeline" implied — deferred rather than built speculatively.
- A flash with a linked resource deep-links to that flashcard deck (direct route) or scrolls to the relevant portal section for a test/rubric (no share-code plumbing needed, since those require teacherKey-signed codes that don't exist for an arbitrary id).
- `globalSearch.ts` gained `newsFlash` as a new searchable result type (`type:newsflash` filter token).
- Branched fresh off `main` (not off 16.1's branch) since it has no dependency on grammar practice — both slices built in parallel per this phase's convention.
- Found (and flagged for a separate fix, not part of this slice) two pre-existing sync gaps unrelated to this feature: `flushToLocalStorage()` in `AppContext.tsx` never writes flashcard collections or `standardMasteryTargets` back to the localStorage offline-cache after a hydrate, and `syncMerge.ts`'s `COLLECTIONS` list is missing a `standardMasteryTargets` entry entirely (so it never goes through merge-conflict resolution on pull). **Update (10 Jul 2026 audit): both are already fixed in current source** — `AppContext.tsx:1037-1042` writes every flashcard collection and `standardMasteryTargets` back to the offline cache, and `syncMerge.ts:209` carries a `standardMasteryTargets` entry in `COLLECTIONS`. Landed silently in a later phase; this paragraph was never corrected until now.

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

### Platform Stability & Sync Hardening — ongoing maintenance ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#249](https://github.com/NesiciCoding/RubricMaker/pull/249), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253), [#254](https://github.com/NesiciCoding/RubricMaker/pull/254), [#255](https://github.com/NesiciCoding/RubricMaker/pull/255), [#256](https://github.com/NesiciCoding/RubricMaker/pull/256), [#260](https://github.com/NesiciCoding/RubricMaker/pull/260))

Not a themed feature phase — a real-usage bug-fix and hardening pass that ran alongside Phases 13/14 once the app was in daily classroom use. Grouped here for visibility since it materially changed the storage architecture description in `CLAUDE.md`.

- ✅ **Storage resilience audit ([PR #249](https://github.com/NesiciCoding/RubricMaker/pull/249))** — fixed a cross-account data-bleed bug (an unscoped pending-sync queue could push teacher A's offline edits into teacher B's account on a shared browser), a cross-device visibility bug (`essayTemplates`/`gradingTasks` fetched but never merged), and a pending-queue dedup bug that collapsed composite-key entities into one slot. Brought essays/templates fully into the sync pattern, added Postgres Realtime subscriptions, orphaned-media garbage collection, and a nightly backup edge function for deployments without server-side `pg_dump` access. This is also where the project's `CLAUDE.md` was repositioned from "offline-first" to "Supabase-primary, offline-capable."
- ✅ **Essay hand-in and login fixes ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253))** — root-caused "assignment not found" on submit and a broken live monitor (class-wide assignments reused one `teacherKey`, but `essay_assignments` rows are 1:1 per key); fixed dark-mode `<select>` and A4 essay-editor readability bugs; added student password login as an alternative to email OTP; scoped the anonymous session and stored email to each essay assignment (`rm_student_auth:<assignmentKey>`) so opening a second assignment link couldn't bleed identity into the first.
- ✅ **Student portal sync/RLS fixes ([PR #254](https://github.com/NesiciCoding/RubricMaker/pull/254), [#255](https://github.com/NesiciCoding/RubricMaker/pull/255))** — stopped the delta-sync effect from mistaking a just-hydrated server pull for a local edit and re-pushing it (which failed RLS on every student login); added `wss://` to CSP `connect-src` everywhere so Supabase Realtime isn't silently blocked; fixed `notify-student-graded` reading email/name from the right jsonb column.
- ✅ **Table grants fix ([PR #260](https://github.com/NesiciCoding/RubricMaker/pull/260))** — migrations applied via `supabase db push` (Supabase Cloud / official self-hosted Docker) ran as role `postgres`, whose default privileges don't include table-level SELECT/INSERT/UPDATE for `authenticated`/`service_role`. Added an explicit grant migration plus `ALTER DEFAULT PRIVILEGES` so future tables inherit the right grants automatically. This repo's own `docker-compose.yml` was unaffected (its migration runner uses `supabase_admin`), which is why the bug went unnoticed until the Phase 13.2 e2e work surfaced it.
- ✅ **Docs refresh ([PR #256](https://github.com/NesiciCoding/RubricMaker/pull/256))** — `supabase/CLAUDE.md` rebuilt from a full schema scan (29 tables), migration/edge-function lists brought current, stale cross-references fixed.
- ✅ **Realtime websocket fix, [GH #280](https://github.com/NesiciCoding/RubricMaker/issues/280) (10-11 Jul 2026)** — confirmed fixed live. The audit's original CSP `connect-src` hypothesis was real (three self-hosting deploy templates were missing the self-hosted Supabase domain, now fixed — see `deploy/`) but turned out **not** to be this deployment's actual failure: `curl` confirmed the live CSP already listed the domain correctly on both Apache and Nginx. The real cause was a single line in this deployment's custom HestiaCP Nginx proxy template (`/usr/local/hestia/data/templates/web/nginx/supabase.stpl`, not part of this repo — a hand-built template proxying the Supabase subdomain to Kong): `proxy_hide_header Upgrade;`, sitting outside any `location` block. That directive strips the `Upgrade` header from Kong's `101 Switching Protocols` **response** before Nginx forwards it to the browser — the request-side `proxy_set_header Upgrade $http_upgrade;`/`Connection "upgrade"` were already correct. Without a valid `Upgrade` response header the browser can't validate the handshake per RFC 6455, so it aborted and retried in a tight loop (visible in the Network tab as repeating `Finished`/0 kB/~30 ms websocket requests). Removing that one line and rebuilding the vhost (`v-rebuild-web-domain`) fixed it. A stray `Authorization: Basic` header seen mid-investigation (initially suspected as Kong's dashboard `basic-auth` plugin catching the wrong route) turned out to be a red herring — `kong.yml`'s `realtime-v1-ws` route was confirmed clean and correctly scoped; the header was just the browser replaying cached Supabase Studio credentials for that origin, harmless since Kong's realtime route has no auth plugin to reject it against.
- ✅ **Student-rubric localStorage quota hardening ([GH #275](https://github.com/NesiciCoding/RubricMaker/issues/275) follow-up, 11 Jul 2026)** — #275's original fix (`stripAudioForOfflineCache`, stripping embedded voice-feedback audio from the post-hydrate offline cache) recurred in production as a `QuotaExceededError` on `rm_student_rubrics`. Two-part hardening: (1) `saveStudentRubrics()` (`src/store/storage.ts`) now retries once with audio stripped when the raw write hits the quota, instead of dropping the whole write — grades/comments now survive a quota hit even with embedded audio pushing it over; only the audio itself stays at risk until the next sync, same exposure as before, just scoped down from the whole record. (2) The `onStorageQuotaExceeded` toast (`AppContext.tsx`) now only fires while genuinely offline/disconnected (`isOffline()`) — while connected, that write is just the disposable next-boot offline-readiness cache (per the "Storage rule" in `CLAUDE.md`), Supabase already has the real data, so a quota hit there isn't data loss and shouldn't alarm the user. New regression test added alongside the existing quota tests in `storage.test.ts`. Not covered: a dedicated test for the connection-aware toast gating itself — `AppContext.test.tsx`'s shared mock forces `isConnected()` to always return `false`, so exercising the "connected → stay silent" branch would need restructuring that mock, which is more machinery than the one-line conditional it covers; flagged rather than silently skipped.

---

## 🔭 Future Roadmap

None of the phases below involve AI/LLM content generation — that remains explicitly out of scope for this project.


### Phase 19: Export, Data-Model & Performance Follow-Ups — 3/3 scoped items implemented (originally phase 17, renamed for posterity's sake)

Consolidates smaller items deferred from earlier phases that don't share a single theme. Scoped as three independent slices (mirroring the Phase 16 convention) on 10 July 2026, with one item (public reporting API) moved out to "Deferred Indefinitely" since its own trigger condition still hasn't been met. Implemented on branch `claude/phase-19-export-data-model-followups`; not yet committed/PR'd.

#### 19.1: Essay & Period Report Styling Templates ✅
- Extends the existing `ExportTemplate` flow (`docxTemplateExport.ts`, `TemplateUploadModal.tsx`) with a `kind: 'table' | 'style'` discriminator, reusing the same type and sync machinery. Mammoth strips paragraph/heading style metadata, so a new `docxStyleTemplate.ts` reads the uploaded docx's own `word/styles.xml` directly via `jszip` (added as a direct dependency), extracting heading font/size/color and body font with a `Heading1`/`Normal` → `docDefaults` fallback chain.
- `buildDocxStyles()` (`docxExport.ts`) extended to layer template overrides on top of the existing rubric-font behavior; every essay/period-report DOCX export entry point threads an optional style template through to `Document({ styles })`.
- `TemplateUploadModal.tsx` gained a target picker (rubric table vs. essay/report style); `SettingsPage.tsx` shows a kind badge per template and a second `styleTemplateId` default slot alongside the existing `exportTemplateId`.

#### 19.2: Unify "Period Report" and "Report Card" Exports ✅ (implemented, not yet PR'd)
- `exportPeriodReport` rewritten from ~85 lines of duplicated header/section-building down to ~15: it now builds a `ReportCardData` (its `rubrics`/`learningGoals` sections turned out to already be type-identical to `PeriodReportInput`) and delegates to the shared `buildReportCardSections()`.
- Along the way, moved the "Feedback" (per-rubric/per-criterion comment) block into the shared `buildRubricGradeSections()` helper — report cards' `rubrics` section now also renders feedback, a capability they didn't have before this unification, not a regression traded away.
- `ExportPage.tsx` keeps its two separate panels (no reported teacher confusion to justify a UI merge, per the original deferral condition) — they now share one export engine underneath.

#### 19.3: Per-Criterion Group-Grading Scope ✅
- `RubricCriterion.collaborative?: boolean` (unset/true = today's whole-record behavior, back-compat). The `SAVE_STUDENT_RUBRIC` fan-out in `AppContext.tsx` now diffs entries by `criterionId` against this flag instead of copying the whole record — collaborative criteria propagate to group siblings, individually-scoped ones stay per-student.
- `RubricBuilder.tsx` gained a per-criterion "Group grading" toggle; `gradeCalc.ts` needed no changes since it was already agnostic to how entries land on a `StudentRubric`.

---

### Phase 20: Expand Existing Functionality — complete ([PR #286](https://github.com/NesiciCoding/RubricMaker/pull/286))

Full-app audit (routing, functionality, GitHub issues, tech debt) completed 10 July 2026 — every route in `App.tsx`/`main.tsx` traced against the sidebar, `DocsPage.tsx`'s route map, and README; every open GitHub issue verified against source; every row of the "Known Issues" table below re-checked rather than trusted as still-accurate. Full findings kept as an artifact in the audit session; this phase captures the actionable follow-ups. Per project convention (expand before adding net-new), scoped entirely to extending things that already exist.

#### 20.1: Student Portal Visibility for Moderation, Comparative Grading & Learning-Path Outcomes ✅
- `StudentPortalPage.tsx` (1,680 lines, searched end to end) has no surface for three things teachers already do to a student's work: co-grading moderation outcomes (`ModerationQueuePage.tsx`), comparative-grading results (`ComparativeGrading.tsx`), or the grammar/learning-path recommendations `learningPathAggregator.ts` already computes server-side. All three data sources exist — this is exposure, not a new data model.

#### 20.2: Student-Detail Cross-Linking ✅
- CEFR overview, learning path, and vocabulary dashboard already link to each other correctly. `StudentProfilePage.tsx` — the page a teacher lands on first — has no link out to that same student's vocabulary or flashcard data. `FlashcardDeckPage.tsx:348`'s per-student insight rows have no click-through to that student's profile/CEFR/learning-path (its `navigate()` calls at lines 101/175 only go back to `/flashcards`).

#### 20.3: Docs & Navigation Consistency Pass ✅
- Three of the four public student share-code routes (`/feedback/:code`, `/preview/:code`, `/essay/:code` — defined in `main.tsx:51-53`) are missing from both `DocsPage.tsx`'s route map and README's route table; only `/test/:code` is listed in either.
- `App.tsx:228`'s `/essays/:assignmentId/monitor` still reads as `:teacherKey` in `DocsPage.tsx:168` and `README.md:172` — a stale param name from a rename that didn't propagate.
- Sidebar grouping: `/messages` (general inbox) and `/moderation` share a "Grading" section (`Sidebar.tsx:113-122`) despite being unrelated; `/activity-dashboard` sits in "Overview" (`Sidebar.tsx:69-77`) rather than beside its closer siblings `/statistics`/`/export` in "Insights."

#### 20.4: Small UX Debt Cleanup ✅
- **RTL sidebar transform** (see Known Issues table below) — 4-line CSS fix now formulated: add `[dir="rtl"] .sidebar { transform: translateX(100%); }` and its `.mobile-open` counterpart next to the existing rule at `src/index.css:1058`.
- **PWA maskable icon** (see Known Issues table below) — needs one new padded-safe-zone PNG asset plus a `purpose: 'maskable'` entry in `vite.config.ts`'s manifest `icons` array; the code change is trivial, the icon image needs producing.
- **Activity Dashboard empty state** — `ActivityDashboardPage.tsx:185-195` is text-only with no button, unlike News Flashes' and Flashcards' empty states, which pair the same kind of message with a working "create" CTA.

---

### Phase 21: New Functionality — 21.1–21.5 complete ([PR #287](https://github.com/NesiciCoding/RubricMaker/pull/287)); 21.6 still open

PR #287 also shipped an unplanned consolidation discovered while building 21.5: the app had two separate "comment bank" features since its first migration (`CommentBankItem` used during grading vs. the single-tag `CommentSnippet` used only by `/comments`). Standardized on `CommentBankItem` with a shared `CommentBankManager` UI, retired `CommentSnippet` from the reducer/sync layers, and added `mergeLegacyCommentSnippets()` to lift pre-existing snippets on boot — the `comment_snippets` table is left in place per this repo's non-destructive migration precedent.

Most obvious "new feature" candidates (LTI, cross-tenant marketplace, live SIS sync, public reporting API) are already tracked in "Deferred Indefinitely" below with clear, unmet trigger conditions — re-proposing them here would just repeat the roadmap's own reasoning. Every item below is instead grounded in a pattern the app already ships elsewhere and applies it somewhere that pattern is conspicuously missing — same philosophy as Phase 20, just one layer further from "fix the wiring" toward "extend the pattern." Two items (21.2, 21.5) had open decisions the wiki flagged as needing validation before scoping further; both were resolved with the project owner when this phase moved from proposed to in-progress — see each item below.

#### 21.1: Chain the At-Risk Card to an Action ✅
- The Dashboard's at-risk widget, Learning Path recommendations, and Messages already exist as separate features, but nothing connects them — flagging a student as at-risk doesn't offer a one-click "assign the grammar practice deck it already recommends" or "message this student" from the same card.

#### 21.2: Pending-Dispute Visibility for the Moderation Queue (in-app, no cron) ✅
- Originally scoped as a "daily digest," but confirmed no teacher-facing email exists anywhere in this repo (only student-facing: `notify-student-graded`, `notify-student-message`) and `pg_cron` is only mentioned as a self-hoster's option in a migration comment, never actually wired up. **Decided: ship in-app only for this phase** — a days-pending badge on the Moderation sidebar link plus oldest-first sorting and a per-item age indicator in `ModerationQueuePage.tsx`, using data (`secondMarkerEntry.gradedAt`) that already exists. The real scheduled-email version is tracked separately as **Phase 21.6** below, since the project owner wants that built soon regardless.

#### 21.3: Read Receipts for News Flashes (Teacher Side) ✅
- Phase 16.4 built `news_flash_reads` (`<flashId>:<studentId>`, read timestamp) specifically to track engagement, but `NewsFlashesPage.tsx` never reads that table back out — confirmed via full-file search, zero references to read state anywhere in the teacher-facing page. A teacher who posts a flash currently has no way to tell whether anyone opened it. The data already exists; this is a "who's read this" count/list on each flash card, no new table.

#### 21.4: Practice Mode for Speaking Sessions ✅
- Phases 16.2/16.3 gave Listening and Reading a `mode: 'practice' | 'assessment'` split — practice is ungraded/retakeable and feeds a separate "shadow" progress panel so it never pollutes the achieved-CEFR grid. Speaking is the one oral/recorded skill that never got the same treatment — confirmed via full-file search of `SpeakingSession.tsx`, no `mode`/`practice`/`assessment` field or branching exists there at all. A student can't record a low-stakes practice attempt before the graded one; every recording is graded. Same pattern as 16.2/16.3, applied to the one skill it skipped. **Scoping correction**: unlike Test/Rubric, `speakingSessions` are never fed into `cefrStudentAggregator.ts` at all today — there is no achieved-CEFR pipeline for speaking to shadow, so this phase skips building a practice-progress panel that would have nothing to display; just the mode toggle + retake behavior.

#### 21.5: Tag-Matched Comment-Bank Suggestions During Grading ✅
- `getCriterionInterventionFlags` (`learningPathAggregator.ts`) already does rule-based, deterministic streak detection to drive the grammar-recommendation feature (Phase 16.1) — same shape could flag "this criterion has had a low-score streak" during live grading, then surface department-shared comment-bank entries (`CommentBankItem.tags: string[]`, Phase 8) whose tags match the criterion/CEFR skill. This was flagged lower-confidence pending a tagging-convention decision: `CommentBankItem` has no direct criterion/skill link today, only free-text `tags`. **Decided: adopt CEFR skill/level strings (`reading`/`writing`/`speaking_production`/`speaking_interaction`/`listening`, `A1`-`C2`) as a tagging convention layered onto the existing free-text tags** — no new field. Also expanding `DEFAULT_COMMENT_BANK` (`storage.ts`, only 20 seed items today) with more depth and variety per the project owner's request.

#### 21.6: `pg_cron` Email-Digest Infrastructure — proposed, scoped, next up
- Genuinely new infrastructure, not an extension of an existing pattern (the one exception to this phase's "extend before add" framing) — every email this app sends today (`notify-student-graded`, `notify-student-message`) is triggered synchronously from a frontend action and addressed to a *student*; nothing is teacher-facing or scheduled. Scope: a new edge function (e.g. `supabase/functions/scheduled-digest`, service-role-only, same auth pattern as `nightly-backup`/`delete-old-attachments`) triggered by `pg_cron`'s `net.http_post` against the function URL, scheduled via a new migration's `cron.schedule(...)` call — guarded so it only activates where the `pg_cron` extension is actually installed (available by default on Supabase Cloud; self-hosted deployments must enable it). Needs a real "email the teacher" path for the first time (their own `auth.users.email`), and a new per-teacher opt-in setting (`Settings.digestEmailEnabled` or similar) so this doesn't start emailing teachers who never asked for it. Natural first payload: 21.2's moderation-pending list, but the infrastructure is reusable — Phase 16.4 separately deferred a News Flash digest for this exact same missing-scheduler reason and could plug into the same function once built. The project owner has asked for this to be built soon; kept as its own item (not folded into 21.2) so it isn't lost once 21.2's in-app fix ships.

---

### Phase 22: Assessment Depth — Quick Wins — complete (retroactively confirmed 19 Jul 2026)

From the 2026-07-13 feature audit. Six small, independent slices; every one is an aggregator or a field on an existing type, no new backend surface beyond optional columns. Common thread: the test engine already *collects* the data these need — it just never analyzes or surfaces it. All six shipped incrementally alongside Phases 23–25 without a dedicated PR of their own; confirmed present in code on 19 Jul 2026.

#### 22.1: Short-Answer Alternative Answers ✅
- Shipped as designed: `TestQuestion.expectedAnswers?: string[]` (`expectedAnswer` kept for back-compat), `scoreShortAnswerExact()` in `testCalc.ts` does trimmed case-insensitive matching against the list, authored via a pipe-separated field in `QuestionEditor.tsx`.

#### 22.2: Per-Question Explanations in Practice Mode ✅
- Shipped as designed: `TestQuestion.explanation?: string`, authored in `QuestionEditor.tsx`, shown post-submission only when `test.mode === 'practice'` in `StudentTestPage.tsx`.

#### 22.3: Item Analysis — Distractor Analysis & Discrimination Index ✅
- Shipped: `src/components/Tests/ItemAnalysisPanel.tsx` computes discrimination (upper/lower split) and distractor pull per item from `StudentTest.answers`, rendered on `TestResultsPage`.

#### 22.4: Time-on-Task from Existing Proctor Events ✅
- Shipped: `TestResultsPage.tsx` aggregates per-student and class time-on-task from `ProctorEvent` heartbeats via `proctorAggregator.ts`, with an outlier badge.

#### 22.5: Numeric Question Type with Tolerance ✅
- Shipped: `'numeric'` `TestQuestionType` with `expectedNumericValue`/`numericTolerance`, scored in `testCalc.ts`.

#### 22.6: Late-Submission Flag ✅
- Shipped: `TestResultsPage.tsx` derives `submittedAt > dueDate` on read and shows a late badge — visibility only, no enforcement change, exactly as scoped.

---

### Phase 23: Rich Test Authoring (TipTap) — complete (retroactively confirmed 19 Jul 2026; [PR #308](https://github.com/NesiciCoding/RubricMaker/pull/308), [PR #311](https://github.com/NesiciCoding/RubricMaker/pull/311), [PR #312](https://github.com/NesiciCoding/RubricMaker/pull/312))

The starkest depth gap in the app: `EssayEditor.tsx` loads ~15 TipTap extensions (tables, colors, fonts, alignment, super/subscript, links), while a test question prompt is a plain `<textarea>` (`QuestionEditor.tsx:402`). All four items share one extraction and one sanitize/render path — do them together as one phase.

#### 23.1: Shared TipTap Extension Config ✅
- Shipped: `src/components/Editor/tiptapExtensions.ts` exports `getTipTapExtensions()`, consumed by `EssayEditor.tsx` (and transitively by every surface that mounts it) instead of each caller re-declaring the extension list.

#### 23.2: Rich Question Prompts ✅
- Shipped: `QuestionEditor.tsx` mounts `EssayEditor` itself (`allowPageMode={false}` for a compact inline instance) on `TestQuestion.prompt`, storing HTML. Non-HTML legacy prompts still render as plain text — no migration needed, as planned.

#### 23.3: Section Stimulus/Passages ✅
- Shipped: `TestSection.content?: string` (rich-text HTML), rendered above the section's questions in `StudentTestPage.tsx`.

#### 23.4: Per-Option Images ✅ ([PR #308](https://github.com/NesiciCoding/RubricMaker/pull/308))
- Shipped: `TestOption.imageUrl?: string`, same data-URI pattern as `TestQuestion.imageUrl`.

#### 23.5 (stretch): Inline Cloze Gap Node ✅ ([PR #311](https://github.com/NesiciCoding/RubricMaker/pull/311))
- Shipped: `src/components/Editor/ClozeGapExtension.tsx` (custom ProseMirror node) + `src/components/Tests/ClozeGapEditor.tsx`, serializing back to the existing `clozeParse.ts` `{{gap|alt}}` grammar unchanged.

---

### Phase 24: Structural Assessment Features — complete ([PR #313](https://github.com/NesiciCoding/RubricMaker/pull/313)–[#316](https://github.com/NesiciCoding/RubricMaker/pull/316))

Larger, independent structures; each is roughly a phase-slice of its own. 24.1 is also the prerequisite for Phase 25's second stage.

#### 24.1: Question Bank ✅ ([PR #313](https://github.com/NesiciCoding/RubricMaker/pull/313))
- Shipped as designed: `QuestionBankItem` entity (`src/pages/QuestionBankPage.tsx`, `QuestionBankManager.tsx`, `QuestionBankModal.tsx`) with "save to bank" / "insert from bank" in `QuestionEditor.tsx`/`TestBuilderPage.tsx`, reusing `cefrTargetLevel`/`linkedCefrDescriptors`/`linkedGrammarItemId`. Extended in Phase 25 with bundles and bulk import (see below).

#### 24.2: Audio-Response Question Type ✅ ([PR #314](https://github.com/NesiciCoding/RubricMaker/pull/314))
- Shipped as designed: `'audio-response'` `TestQuestionType`, student records via the existing `useMediaRecorder`/`mediaStore`, teacher grades manually in `TestResultsPage`. Auto-scoring stayed out of scope as planned.

#### 24.3: Cross-Domain Student Mastery Profile ✅ ([PR #315](https://github.com/NesiciCoding/RubricMaker/pull/315))
- Shipped: a grammar mastery aggregator merging rubric scores, test answers, FSRS flashcard state, and essay/writing evidence per `linkedGrammarItemId`/CEFR descriptor, excluding in-progress attempts from evidence (CodeRabbit fix during review).

#### 24.4: Marketplace Tests & Flashcard Decks ✅ ([PR #316](https://github.com/NesiciCoding/RubricMaker/pull/316))
- Shipped: the school-scoped marketplace now lists tests and flashcard decks alongside rubrics, over the same sharing model — no new moderation surface, as scoped.

---

### Phase 25: Adaptive Placement Testing — 25.1/25.2/25.3 implemented ([PR #317](https://github.com/NesiciCoding/RubricMaker/pull/317)); 25.4 not scheduled

Driving use case (project owner, 2026-07-13): quickly estimate incoming students' CEFR level at the start of jaar 1, where a fixed test is either too hard for some or too easy for others. Research verdict (2026-07-13): **full IRT-calibrated CAT (Rasch/2PL) is rejected** — the industry gold standard, but item parameters must be calibrated on hundreds of responses *per item* before the adaptivity works; a single-school deployment never accumulates that volume, uncalibrated IRT is worse than deterministic branching while being opaque to teachers, and it pulls in heavy numeric estimation for marginal benefit at ~30-item placement length. The staged plan below is adopted instead. Sequencing: 25.1 + 25.2 have **no dependency on Phase 24** and can ship as soon as desired (e.g. before a September intake); 25.3 requires 24.1's question bank; 25.4 is a revisit-later marker, not scheduled work.

#### 25.1: Multistage Placement Tests (MST / Branching Testlets) — implemented
- The standard institutional compromise (conceptually what major placement-test publishers use): the teacher authors fixed stages — a routing section, then easy/medium/hard second-stage sections; a score cut-off decides which section a student sees next. Deterministic, transparent, fully teacher-controlled, and needs no calibration data at all.
- Fits today's model with small changes: `TestSection` gains routing rules (e.g. `routing?: { thresholdPct: number; passSectionId: string; failSectionId: string }`), `StudentTestPage.tsx` presents sections sequentially instead of all-at-once, and scoring reports the per-stage path taken. Sections/questions already carry level targeting via `linkedCefrDescriptors` / `cefrTargetLevel`. Works offline, purely client-side. Does **not** require the question bank.
- Shipped as designed: new `src/utils/placementRouting.ts` (per-section auto-scoring, next-section resolution, static cycle detection surfaced as a builder warning), Test Builder gains a `Mode: Placement` option with a per-section CEFR-level select and routing editor, `StudentTestPage.tsx` presents one section at a time with Continue vs. Submit switching on whether the path has reached a terminal section, and `TestResultsPage.tsx` shows the path taken scored against only the visited sections.

#### 25.2: Placement Result → CEFR Pipeline Integration — implemented
- Whichever engine runs, the outcome must not be a standalone score: it lands as a CEFR estimate with an uncertainty band (e.g. "B1, provisional") that feeds `cefrStudentAggregator.ts` as the student's initial level — so a September placement immediately drives the existing CEFR grid, learning-path recommendations, and practice-deck assignment. Scoped as its own slice because it applies unchanged to 25.1, 25.3, and 25.4, and because "provisional" needs a small visual treatment in the CEFR views so an estimate is never mistaken for an assessed level.
- Shipped as designed: new `src/utils/placementResult.ts` computes the estimate (highest CEFR-tagged section the student passed, falling back to the lowest tagged level if nothing was passed); `cefrStudentAggregator.ts` routes placement-mode submissions around both the graded and practice pipelines entirely and adds a `placement` field to `CefrStudentOverview`. Surfaced as a distinct provisional badge (never rendered as an assessed level) on `StudentCefrOverviewPage`, `StudentProfilePage`, and `StudentLearningPathPage` — an initial-gating bug that hid the badge for students with no other graded CEFR data was caught in browser verification and fixed before merge.

#### 25.3: Staircase Level-Ladder CAT — implemented
- True per-question adaptivity without IRT: sections tagged by CEFR level act as level pools, start every student at A2, step up after 2 consecutive correct, down after a miss, converge when the level oscillates (or the level pool runs out) — the classic psychophysics staircase. Simple and explainable ("you moved up because you got 2 right at B1"), no calibration.
- Shipped as designed: new `Test.placementEngine?: 'mst' | 'staircase'` discriminator, `src/utils/placementStaircase.ts` (pure replay state machine — `computeStaircaseState`/`resolveNextStaircaseQuestion`, seeded per-level shuffling so repeat placements don't reuse items), Test Builder gains an Engine select with a per-level-pool auto-scorable-question-count warning, `StudentTestPage.tsx` presents one adaptive question at a time (no back navigation, no fixed total shown) until convergence or pool exhaustion, and `TestResultsPage.tsx` shows the level-by-level path scored against only the questions actually asked. `placementResult.ts`'s CEFR estimate pipeline (25.2) required no changes — it already branches on the engine and reuses the same provisional-badge surfacing. Verified end-to-end in a live browser walkthrough (author → adaptive take with a real up-move and down-move → path-aware results → provisional CEFR badge on the student profile), plus 2568/2568 unit tests passing.

#### 25.4: Elo-Based Self-Calibration — long-term, revisit after 25.3 has production volume
- Items and students carry Elo-style ratings updated per response (the approach behind Oefenweb/Rekentuin-class adaptive practice systems). Self-calibrates from real usage instead of upfront studies, but converges slowly at single-school volume; the cold-start problem is solved by seeding item ratings from their CEFR tags. When revisited, Elo refines *within-level* item ordering — it complements the staircase rather than replacing it. Not scheduled; recorded so the reasoning isn't re-derived later.

#### Authoring convenience: Question bank bundles + auto-generate test — implemented (same PR #317)
- Not a numbered sub-phase — an additive authoring workflow built alongside 25.3, using the same PR. `QuestionBankItem` gains a `kind?: 'question' | 'section'` discriminant (undefined/`'question'` = the original 24.1 single-question shape) plus a structured `cefrLevel` facet on every item; when `kind === 'section'`, the item bundles a whole reading/listening passage (title, rich-text content, audio, and its questions) as one reusable unit — a "save this passage + questions to bank" action in the Test Builder, alongside the existing per-question save. `TestSection` gains `audioUrl?: string` for a shared listening clip played once above a section's questions.
- New `cloneBankItemIntoTest()` (`testQuestionClone.ts`) is the single clone path both "insert from bank" and the generator use — regenerates every nested id and, for a bundle, mints a fresh section id and rewires each cloned question's `sectionId` to it.
- New "Generate from bank" wizard (`GenerateTestModal.tsx`, entry point on the Tests list) assembles a new test from bank items matching teacher-picked criteria (kind, CEFR level, tag, count per row), with an "organize into CEFR-level sections" option that groups standalone-question clones into a level-named section per distinct level seen (reusing a bundle's own section when one already exists at that level) — producing exactly the level-pool section shape 25.3's staircase engine consumes. Generated tests seed the normal Test Builder via `location.state`, pre-filled for review before saving (mirrors the existing rubric-template "navigate with template in state" pattern).
- Verified end-to-end in a live browser walkthrough: saved a 2-question level-pool section to the bank as a bundle, confirmed it renders as "Section: X — N questions" with its CEFR level in the Question Bank UI, generated a test with a section-kind criterion + organize-by-level checked, and confirmed the Test Builder opened pre-filled with the correctly-leveled section ready to save. Full `vitest run` and typecheck/lint clean throughout.

#### Follow-up: Bulk JSON import for the Question Bank — implemented ([PR #318](https://github.com/NesiciCoding/RubricMaker/pull/318))
- The bank could previously only be populated one question at a time via Test Builder/Question Bank UI. New `src/utils/questionBankImport.ts` parses a JSON file into `QuestionBankItem`s (standalone questions and `kind: 'section'` bundles), with a preview/warnings modal (`QuestionBankImportModal.tsx`) and a bulk `addQuestionBankItems` context action, capped and validated against untrusted input.
- Also fixed a latent gap surfaced by real bundle imports: `cloneBankItemIntoTest()` (`testQuestionClone.ts`) is now the single clone path for both "insert from bank" and the Phase 25 generator, so inserting a section bundle correctly creates a real `TestSection` (passage, audio, CEFR level) with questions linked via `sectionId` instead of dropping them.
- Verified with a real pilot import: an AR-method reading test (4 section bundles, 21 questions) tagged with real CEFR descriptors and SLO/kerndoelen standards, imported end-to-end through the actual UI with 0 warnings.

---

### Phase 26: Improved document views — proposed (scoped 19 Jul 2026)

Current state, verified against code: essay-authored submissions render as a raw `dangerouslySetInnerHTML` dump in both grading views (`ComparativeGrading.tsx:231`), not through `EssayEditor`'s own paginated view — so even TipTap-authored content loses its A4 page formatting once a teacher is grading it. Uploaded `.docx` attachments go through `AttachmentViewer.tsx`, which already renders real pixel-accurate pagination via `docx-preview`'s `renderAsync({ breakPages: true })` — good fidelity, but visually inconsistent with the essay view (different chrome, no shared styling) and, being a rendering-only library, not an editable/annotatable document — there's no way to anchor a comment to a span of `docx-preview` output. Both problems point at the same fix.

#### 26.1 + 26.2: Unify essay and DOCX rendering into one shared read-only TipTap page view
- Both `ComparativeGrading.tsx` and `GradeStudent.tsx` already funnel attachments through the same `AttachmentViewer.tsx` — fixing it there covers both roadmap items in one slice, no need to treat them as separate implementations.
- For essay-authored content: replace the `dangerouslySetInnerHTML` block with a read-only `EssayEditor` instance (`editable={false}`, `allowPageMode` defaulted on) reusing 23.1's `getTipTapExtensions()` — this alone fixes the "why doesn't my formatting show" gap for essays with zero new dependencies.
- For uploaded `.docx`: the app already has a DOCX→HTML bridge — `src/utils/textExtraction.ts` uses Mammoth for `.docx` parsing elsewhere. Mammoth's semantic HTML output (unlike `docx-preview`'s canvas-esque OOXML render) is TipTap-loadable via `editor.commands.setContent(html)`, so routing `.docx` attachments through Mammoth → the same read-only `EssayEditor` instance gets DOCX and essay submissions onto one consistent, paginated, annotatable surface.
- Trade-off to flag explicitly before starting: Mammoth's conversion is semantic and lossier than `docx-preview` for complex layouts (headers/footers, precise page breaks, unusual table structures) — recommend keeping `docx-preview` available as a "view as sent" fallback toggle (it already works and costs nothing to retain) alongside the new TipTap "annotate" view, rather than deleting it outright.

#### 26.3: Inline anchored comments on graded documents
- No inline/anchored commenting exists anywhere in the app today (only the unrelated canned-phrase `CommentBankModal`/`CommentBankManager`). This item only becomes buildable once 26.1/26.2 puts documents through TipTap's schema rather than raw HTML/canvas output, since anchored comments need a document model to attach marks to.
- Tiptap's own Comments extension is paid-platform-only (confirmed via Tiptap's July 2026 open-sourcing announcement, which moved 8 other former-Pro extensions to MIT but left Comments and Pages on the paid tier) — not an option under this project's no-paid-dependency posture. The free community package `@sereneinserenade/tiptap-comment-extension` (MIT) implements the same interaction as a mark wrapping the selected text range, with `setComment`/`unsetComment` keyed by a comment ID and an `onCommentActivated` callback — a good fit for both the essay and Mammoth-bridged DOCX case once 26.1/26.2 lands.
- Needs a small new data shape: a `DocumentComment { id, attachmentOrSubmissionId, authorId, text, createdAt, resolved }` list (reuse the existing attachment-store/local-first persistence pattern, not a new subsystem) plus a comment-thread sidebar or margin-anchored popovers next to the paginated view.
- Scope guardrail: read-only for the student (comments are grading-side annotation, not a two-way discussion thread) unless a future phase explicitly asks for student replies — keeps this from ballooning into a realtime collaboration feature.

#### 26.4: Other TipTap extension opportunities (candidate list, not yet scoped)
- Tiptap open-sourced 8 more extensions under MIT in June 2026 (`Details`/`DetailsContent`/`DetailsSummary`, `Emoji`, `DragHandle`, `FileHandler`, `InvisibleCharacters`, `Mathematics`, `TableOfContents`, `UniqueID`) — all free, no account/API key needed. Worth a follow-up look once 26.1–26.3 ship: `Mathematics` is directly relevant to 23.2's "math/chemistry notation currently impossible" note on question prompts; `TableOfContents` could help long reading-comprehension section passages (23.3); the rest are lower priority for a grading-focused app.
- Not scoping further here — revisit as its own quick-wins slice (in the shape of Phase 22) after the document-view unification above ships and it's clear which of these teachers actually ask for.

---

## 🗂️ Deferred Indefinitely (Multi-Tenant Features)

Scoped out and not currently planned — each needs a second school, an external integration partner, or a concrete external consumer to design against, none of which exist yet at a single-school deployment. Revisit if the app is ever adopted by more than one school, or a real consumer appears.

- **LTI 1.3 LMS integration** (Canvas, Blackboard, Moodle) — deferred from Phase 6; needs a live LMS sandbox to verify OAuth/launch flows. CSV-based roster import (Clever, OneRoster) already covers the common "get students into the app" need.
- **Public/cross-tenant rubric marketplace** — deferred from Phase 6; shipped as school-scoped only. A cross-school marketplace would need a moderation queue, abuse controls, and report/flag tooling that don't exist yet, and isn't useful until there's a second school to share with.
- **Native Magister SIS API integration** (bulk import + live sync) — CSV path already covers current production use; reserved for community contribution (see Known Issues below).
- **Read-only public reporting API** — deferred from Phase 11.3, most recently tracked and re-deferred under Phase 19. Not multi-tenant per se, but blocked on the same "no second consumer to design the response shape against" condition: a single school in production means there's no concrete external dashboard to build the response shape for. If one appears, this needs a Supabase Edge Function reusing `gradeCalc.ts`-style aggregation (never raw tables), pre-anonymized server-side, gated by a per-school opt-in and a scoped inbound API key — no such opt-in/API-key pattern exists in the schema today.

---

## 📌 Known Issues & Technical Debt
| Issue | Impact | Owner | Priority |
|-------|--------|-------|----------|
| Native Magister SIS API integration (bulk import + live sync) not built — CSV path covers production use today | School IT can't fully automate roster sync | Reserved for community contribution | Low |
| Multi-device e2e specs (`18-multi-device-sync.spec.ts`) require a local Supabase stack to verify outside CI; no Docker daemon in some dev sandboxes | Slower local iteration on sync code | — | Low |
| Admin-dashboard e2e spec (`35-admin-dashboard.spec.ts`, Phase 13.2) written but unverified in this sandbox — needs an environment where a freshly-migrated local Supabase stack has correct table grants | Spec may need a follow-up fix once run for real | — | Low |

---

## 🎓 Development Notes

### Testing Standards

- **Unit tests:** Vitest — coverage thresholds raised in Phase 13.1: `lines`/`statements` 65%, `functions` 60%, `branches` 58% (`vite.config.ts`; see `npm run coverage`)
- **E2E tests:** Playwright, including dedicated `mobile-chrome`, `supabase`, and `chromium-fake-media` (real audio recording, Phase 13.2) projects
- **i18n:** Parity tests across EN, NL, FR, DE, ES locales — new locales must pass the same parity check and be checked against existing UI layout for overflow
- **Accessibility:** axe-core in CI (WCAG 2.1 AA minimum; AAA contrast enforced via `contrastCheck.ts`)
- **Performance:** Supabase-connected sync latency benchmarks for > 100 rubrics; Lighthouse audited against a production build (Phase 13.3) — re-run after any change to the landing page or its bundle
- **Pre-commit/pre-push (Phase 13.5):** Husky + lint-staged — `eslint --fix` + `prettier --write` on staged files at commit time, whole-project `npm run typecheck` at push time. Don't bypass with `--no-verify`; if a hook fails, fix the underlying issue.

### Storage Architecture Note

The project was repositioned in Phase 13/14's maintenance pass ([PR #249](https://github.com/NesiciCoding/RubricMaker/pull/249)) from "offline-first" to **Supabase-primary, offline-capable (reduced capabilities)** — see the "Storage rule" section in the root `CLAUDE.md` for the exact `isOffline()`/pending-queue semantics. Any new sync-touching code should be checked against that rule, not against the older offline-first framing still referenced in some pre-Phase-13 PR descriptions above.

---

*Last updated: 16 July 2026 (eighth pass) — the question bank bundles + auto-generate-test authoring convenience (see the unnumbered subsection under Phase 25) implemented and pushed to [PR #317](https://github.com/NesiciCoding/RubricMaker/pull/317), immediately after Phase 25.3 (Staircase Level-Ladder CAT) landed in the same PR: `QuestionBankItem.kind`/`cefrLevel`/`section` bundle fields, `TestSection.audioUrl`, a shared `cloneBankItemIntoTest()` clone path, and a new `GenerateTestModal.tsx` wizard that can seed 25.3's level-pool sections directly from bank criteria. Verified end-to-end in a live browser walkthrough (bundle save → bank UI rendering → generate-from-bank → pre-filled Test Builder) plus a full clean `vitest run`.

Earlier (seventh pass): Phase 25.3 (Staircase Level-Ladder CAT) implemented and pushed to PR #317, alongside the already-implemented 25.1/25.2: a new `placementEngine: 'mst' | 'staircase'` discriminator, `src/utils/placementStaircase.ts` (pure replay state machine reusing existing section-level CEFR tagging as level pools, seeded shuffling so repeat placements draw fresh items), an Engine select in the Test Builder, one-question-at-a-time adaptive presentation in `StudentTestPage.tsx`, and level-path results display in `TestResultsPage.tsx` — no changes needed to 25.2's CEFR-estimate pipeline, which already branches per engine. Verified via a live browser walkthrough (adaptive up-move and down-move both observed, path-aware scoring and provisional CEFR badge both confirmed) plus 2568/2568 unit tests. 25.4 stays an unscheduled long-term marker.*
*Earlier (fifth pass): Phase 21 moved from proposed to in-progress: resolved the two open decisions from the fourth pass (21.2 ships in-app-only this phase, no cron; 21.5 adopts CEFR skill/level strings as its tagging convention and also expands the seed comment bank) and added a new **Phase 21.6** (`pg_cron` teacher-facing email-digest infrastructure) at the project owner's explicit request — scoped now, flagged "next up" rather than deferred, so the real scheduled-digest version isn't lost once 21.2's in-app fix ships. 21.4 also gained a scoping correction: `speakingSessions` don't feed `cefrStudentAggregator.ts` today, so there's no achieved-CEFR grid to shadow, simplifying that item to just the mode toggle.*
*Earlier (fourth pass): [GH #280](https://github.com/NesiciCoding/RubricMaker/issues/280) confirmed fixed live and closed out; the repo-level CSP fix from the third pass was a real but separate improvement — the actual live bug was a `proxy_hide_header Upgrade;` line in this deployment's custom (non-repo) HestiaCP Nginx template, stripping the `Upgrade` response header Kong needs the browser to see to complete the websocket handshake. Also hardened the recurring `rm_student_rubrics` localStorage quota error ([GH #275](https://github.com/NesiciCoding/RubricMaker/issues/275) follow-up): a retry-without-audio fallback so grades/comments survive a quota hit, and the "storage full" toast now only fires while genuinely offline. Full details for both in "Platform Stability & Sync Hardening" above.
Earlier (third pass): [GH #280](https://github.com/NesiciCoding/RubricMaker/issues/280) (realtime websocket) fixed in code: all 5 self-hosting deploy templates (`deploy/.htaccess`, `deploy/nginx-hestiacp.conf`, `deploy/apache-hestiacp.conf`, `deploy/apache-virtualmin.conf`, `deploy/nginx-virtualmin.conf`) now consistently carry a `supabase.example.com` placeholder in CSP `connect-src`, replacing both the silently-missing entries in three templates and the hardcoded real production domain in the other two.
Earlier (second pass): Phase 21 expanded from 2 to 5 proposals, all still following "extend before add": 21.3 (News Flash read receipts — `news_flash_reads` is already collected and simply never surfaced to teachers), 21.4 (practice mode for Speaking Sessions — the one skill that didn't get 16.2/16.3's practice/assessment split), 21.5 (tag-matched comment-bank suggestions during grading, flagged lower-confidence pending a tagging-convention decision). Also swept the rest of the document for anything that no longer fit: two "see Phase 17 below" pointers were dead links (Phase 17 was skipped entirely) and now point at where those items actually landed (Phase 15.4, Phase 19.1/19.3); Phase 13.4 ("any" warnings) and 13.6 (CI/CD research) were left unchecked since they were written but are both confirmed done in current source, so Phase 13 is now marked complete; two anchor links added in the first pass were replaced with plain-text references since GitHub wiki heading slugs couldn't be verified from this sandbox.
Earlier (first pass): Full-app audit (routing, functionality, open GitHub issues, known-issues table) completed: every route in `App.tsx`/`main.tsx` traced against the sidebar and both route-map docs, the sole open issue ([#280](https://github.com/NesiciCoding/RubricMaker/issues/280), realtime websocket failing) root-caused to a CSP `connect-src` inconsistency across the self-hosting deploy templates, and every "Known Issues" row re-verified against current source. Findings turned into two new proposed phases: **Phase 20** (expand existing — student portal visibility gaps, student-detail cross-linking, docs/nav consistency, small UX debt, landing the stale Phase 19 branch) and **Phase 21** (new). Also corrected a stale Phase 16.4 claim (two sync gaps described as still-open were confirmed already fixed in current source) and flagged that Phase 19 remains unmerged on `claude/phase-19-export-data-model-followups`.
Earlier: Phase 19 (export, data-model & performance follow-ups) scoped into three independent slices and all three implemented: 19.1 (essay/period-report styling templates, new `docxStyleTemplate.ts` reading `word/styles.xml` via `jszip`), 19.2 (unified `exportPeriodReport`/`exportReportCard` on a shared `buildReportCardSections()` path, report cards gaining a feedback section in the process), and 19.3 (`RubricCriterion.collaborative` per-criterion group-grading scope, reworked `SAVE_STUDENT_RUBRIC` fan-out). Implemented on branch `claude/phase-19-export-data-model-followups`; not yet committed or PR'd, so this phase stays under "Future Roadmap" rather than "Completed Phases" until it lands. The fourth original Phase 19 item (read-only public reporting API) was moved to "Deferred Indefinitely" — its own trigger condition (a concrete external consumer) still hasn't appeared. Earlier restructure: Phases 15, 16, and 18 moved to "Completed Phases" — Phase 15 (data management & fidelity) via [#268](https://github.com/NesiciCoding/RubricMaker/pull/268)/[#269](https://github.com/NesiciCoding/RubricMaker/pull/269)/[#270](https://github.com/NesiciCoding/RubricMaker/pull/270); Phase 16 (extended practice & testing content) across four sub-items: 16.2+16.3 (listening/reading practice, [#273](https://github.com/NesiciCoding/RubricMaker/pull/273)), 16.1 (grammar practice, [#274](https://github.com/NesiciCoding/RubricMaker/pull/274)), and 16.4 (news flashes, [#278](https://github.com/NesiciCoding/RubricMaker/pull/278)); Phase 17 was skipped entirely; Phase 18 (performance improvements) via [#282](https://github.com/NesiciCoding/RubricMaker/pull/282) (18.1–18.3) and [#283](https://github.com/NesiciCoding/RubricMaker/pull/283) (18.4).*
