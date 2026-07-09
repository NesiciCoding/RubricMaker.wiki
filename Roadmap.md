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
- ✅ Gradebook export presets (Magister/SOMtoday), calendar/due-date `.ics` export for essays. (Public reporting API and test due-dates deferred — see Phase 17 below.)

### Phase 12: Improving the Application (Exports and Group Work) — scoped slices complete
- ✅ 12.1 (partial) TipTap mark coverage in essay exports — color/highlight/font/table/task-list support in the HTML→DOCX/Markdown walker.
- ✅ 12.2 (partial) Period Report improvements — de-duplicated naming, comment sanitization, real grade-trend chart.
- ✅ 12.3 phase 1 — group-graded rubric (duplicate-scores across a `groupId`), with a new group-grade entry point and sync fan-out.
- Verification: typecheck/lint clean, 1846/1846 unit tests, i18n parity, coverage above threshold at the time. (Styling-template import/export and per-criterion group scope deferred — see Phase 17 below.)

---

### Phase 13: Extending Testing

#### 13.1: Extend Coverage ✅ ([PR #245](https://github.com/NesiciCoding/RubricMaker/pull/245))
- ✅ 22 new/extended test files; statement coverage raised ~58% → 70% (8065/11520 statements); 2101 tests passing; CI gating raised (`lines`/`statements` 65, `functions` 60, `branches` 58 in `vite.config.ts`).

#### 13.2: Extend E2E Testing ✅ ([PR #259](https://github.com/NesiciCoding/RubricMaker/pull/259))
- ✅ New e2e specs for self-assessment, peer review submit/analytics, CEFR overview/detail, learning path, vocabulary dashboard (with a real CSV download assertion), speaking-session audio recording (new `chromium-fake-media` Playwright project), and admin dashboard Schools/Users CRUD.
- ✅ New `SupabaseAdapter` unit tests covering schools, rubric sharing, and class sharing.
- Found along the way (not yet independently fixed): a freshly-migrated local Supabase stack was missing base table grants for `authenticated`/`anon`, which would make RLS specs pass vacuously rather than test real RLS — root-caused and fixed in [PR #260](https://github.com/NesiciCoding/RubricMaker/pull/260) (see "Platform Stability & Sync Hardening" below).

#### 13.3: Fix Lighthouse Issues ✅ ([PR #261](https://github.com/NesiciCoding/RubricMaker/pull/261), [#262](https://github.com/NesiciCoding/RubricMaker/pull/262))
- ✅ Ran a Lighthouse audit against a production build. Fixed the render-blocking Google Fonts `@import` (moved to `preload` + swap-to-stylesheet in `index.html`) and lazy-loaded `react-joyride` (816KB) out of the eager landing-page bundle. Landing page performance score improved ~67 → ~72 locally; accessibility/best-practices/SEO stayed at 100.
- ✅ **Landing-page bundle split ([PR #262](https://github.com/NesiciCoding/RubricMaker/pull/262))** — the remaining eager weight was `AppContext` bundling the whole Supabase sync/adapter stack (~264KB) and all 5 i18n locale files (~970KB combined) into the same chunk as the unauthenticated landing page, regardless of auth state or language. Both converted to dynamic `import()`, resolved only when actually needed (a config exists, or a non-English language is selected) — new `services/database/lazyDb.ts`/`supabaseConfig.ts` split the DB layer's dependency-free config read from the heavy client; `i18n.ts` keeps only `en` bundled as the fallback. Main entry chunk dropped 1,387,448 → 653,082 bytes (-53%); Lighthouse performance score (3-run average, same machine/throttling) 0.73 → 0.81, FCP/Speed Index 3.8s → 2.7s, LCP/TTI 4.9s → 4.4s. Caught and fixed a real bug along the way: lazy-loading a locale via `i18n.addResourceBundle()` doesn't itself trigger a re-render, so a freshly-fetched language didn't take effect until a manual reload — fixed by re-emitting `languageChanged` once the resource is in the store.

#### 13.4: Unexpected 'Any' Fixes
- Fix all the unexpected `any` warnings; triage from simple to complex fixes.

#### 13.5: Husky Pre-Commit Hooks ✅ ([PR #261](https://github.com/NesiciCoding/RubricMaker/pull/261))
- ✅ Husky + lint-staged added: pre-commit runs `eslint --fix` + `prettier --write` on staged files; pre-push runs the whole-project `npm run typecheck`.

#### 13.6: Research Further CI/CD Additions
- Audit the CI/CD pipeline; check whether step ordering should change; add extra reporting for critical CI/CD tests; research free-tier additions that could fill remaining gaps.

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

### Platform Stability & Sync Hardening — ongoing maintenance ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#249](https://github.com/NesiciCoding/RubricMaker/pull/249), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253), [#254](https://github.com/NesiciCoding/RubricMaker/pull/254), [#255](https://github.com/NesiciCoding/RubricMaker/pull/255), [#256](https://github.com/NesiciCoding/RubricMaker/pull/256), [#260](https://github.com/NesiciCoding/RubricMaker/pull/260))

Not a themed feature phase — a real-usage bug-fix and hardening pass that ran alongside Phases 13/14 once the app was in daily classroom use. Grouped here for visibility since it materially changed the storage architecture description in `CLAUDE.md`.

- ✅ **Storage resilience audit ([PR #249](https://github.com/NesiciCoding/RubricMaker/pull/249))** — fixed a cross-account data-bleed bug (an unscoped pending-sync queue could push teacher A's offline edits into teacher B's account on a shared browser), a cross-device visibility bug (`essayTemplates`/`gradingTasks` fetched but never merged), and a pending-queue dedup bug that collapsed composite-key entities into one slot. Brought essays/templates fully into the sync pattern, added Postgres Realtime subscriptions, orphaned-media garbage collection, and a nightly backup edge function for deployments without server-side `pg_dump` access. This is also where the project's `CLAUDE.md` was repositioned from "offline-first" to "Supabase-primary, offline-capable."
- ✅ **Essay hand-in and login fixes ([PR #246](https://github.com/NesiciCoding/RubricMaker/pull/246), [#251](https://github.com/NesiciCoding/RubricMaker/pull/251), [#253](https://github.com/NesiciCoding/RubricMaker/pull/253))** — root-caused "assignment not found" on submit and a broken live monitor (class-wide assignments reused one `teacherKey`, but `essay_assignments` rows are 1:1 per key); fixed dark-mode `<select>` and A4 essay-editor readability bugs; added student password login as an alternative to email OTP; scoped the anonymous session and stored email to each essay assignment (`rm_student_auth:<assignmentKey>`) so opening a second assignment link couldn't bleed identity into the first.
- ✅ **Student portal sync/RLS fixes ([PR #254](https://github.com/NesiciCoding/RubricMaker/pull/254), [#255](https://github.com/NesiciCoding/RubricMaker/pull/255))** — stopped the delta-sync effect from mistaking a just-hydrated server pull for a local edit and re-pushing it (which failed RLS on every student login); added `wss://` to CSP `connect-src` everywhere so Supabase Realtime isn't silently blocked; fixed `notify-student-graded` reading email/name from the right jsonb column.
- ✅ **Table grants fix ([PR #260](https://github.com/NesiciCoding/RubricMaker/pull/260))** — migrations applied via `supabase db push` (Supabase Cloud / official self-hosted Docker) ran as role `postgres`, whose default privileges don't include table-level SELECT/INSERT/UPDATE for `authenticated`/`service_role`. Added an explicit grant migration plus `ALTER DEFAULT PRIVILEGES` so future tables inherit the right grants automatically. This repo's own `docker-compose.yml` was unaffected (its migration runner uses `supabase_admin`), which is why the bug went unnoticed until the Phase 13.2 e2e work surfaced it.
- ✅ **Docs refresh ([PR #256](https://github.com/NesiciCoding/RubricMaker/pull/256))** — `supabase/CLAUDE.md` rebuilt from a full schema scan (29 tables), migration/edge-function lists brought current, stale cross-references fixed.

---

## 🔭 Future Roadmap

None of the phases below involve AI/LLM content generation — that remains explicitly out of scope for this project.

### Phase 15: Improved Data Management & Fidelity

#### 15.1: Richer Class Model (School Years, Tracks, Visual Identity)
- Classes today can only be edited by linking rubrics, merging with another class, or deleting. Add a school-year field following the full Dutch system (`groep 1`–`groep 8`, `jaar 1`–`jaar 6`), so classes carry the same year concept already used for cohort filtering (Phase 8.5).
- Add a VO-track field (VMBO-B, VMBO-K, VMBO-TL, HAVO, VWO) at both class and per-student level — a class may span multiple adjacent tracks, and a student's own track may differ from their class's default (also restricted to adjacent tracks, e.g. VMBO-TL/HAVO but not VMBO-B/VWO).
- Add a custom color or picture per class for faster visual scanning on the Classes/Students pages.

#### 15.2: Per-Student CEFR/SLO Progress by Track and Year
- Couple CEFR levels and SLO learning goals to a specific VO-track and year (building on 15.1's new fields), since the expected level for a given CEFR skill differs by track.
- Add a progress graph plotting a student's actual level against the expected level for their track/year, so a teacher can see at a glance whether a student is ahead, on track, or behind — this extends the existing `cefrStudentAggregator.ts`/`learningGoalsAggregator.ts` output rather than introducing a new aggregation layer.

#### 15.3: Safe Deletion of Grading Data
- Filled-in rubric grades currently have no delete path — a duplicate or mis-entered group-grading pass (Phase 12.3) piles up rather than being correctable, and a teacher has to manually zero out every criterion instead.
- Add a guarded delete (confirmation + audit-log entry, matching the existing student soft-delete/audit pattern from Phase 4.3) for a single `StudentRubric`, extended to group-graded siblings sharing a `groupId` where appropriate.
- Audit other places the same "no undo for a graded entry" gap exists (test submissions, essay submissions, self-assessments) while this is being scoped, rather than only fixing the rubric case.

#### 15.4: Per-Term Filtering and Grouping
- Rubrics, tests, and essays currently live in one combined list per page. Connect each to a school year and, once 15.1 lands, a VO-track, so teachers and students can filter to what's relevant for the current term instead of scrolling by title alone.
- Revisit the still-open "Test has no due-date field" gap (deferred from Phase 11.2) as part of this data-model pass, since a term/year field on `Test` is the natural place to add it rather than a one-off.

#### 15.5: Search That Understands Relationships
- Today's global search (`src/utils/globalSearch.ts`) matches each entity type independently. Extend it to resolve a `[student name] + [rubric name]` pair directly to that student's grading page, instead of returning two separate results the teacher has to reconcile by hand.
- Extend the searchable fields to the new metadata from 15.1/15.2 (school year, VO-track, CEFR level) as those ship, rather than bolting them on afterward.
- Bring global search to the student portal — scoped to that student's own rubrics/tests/essays/flashcard decks — expanding as students get access to more data types (flashcards from Phase 14.4 first).

---

### Phase 16: Extended Practice & Testing Content

Builds on the testing environment (Phase 3.4) and flashcard/FSRS infrastructure (Phase 14.4) rather than introducing a new content engine per skill. Scoped as three independent, PR-sized slices after a research pass confirmed two gaps the original wording glossed over: `Test` had no CEFR-level tagging or audio-question support (only `Rubric` had `cefrTargetLevel`/`cefrSkill`), and there is no `Term`/`Semester` concept anywhere in the data model (only `SchoolYear`) — so "assignable by term" is out of scope until a real Term concept is planned separately; practice/assessment content is scoped to class + school year only, matching every other entity.

#### 16.2 + 16.3: Listening & Reading Practice/Testing 🚧 (foundation slice, [PR #273](https://github.com/NesiciCoding/RubricMaker/pull/273))
- Treated as one slice — reading needs zero new question types (the existing cloze/hot-text/matching engine already does reading comprehension), so both skills ride on the same `Test`/`TestQuestion` additions:
  - `Test.mode: 'practice' | 'assessment'` (undefined = assessment, back-compat with every existing row) — practice is ungraded and retakeable (`allowMultipleAttempts`), assessment is the existing graded/due-dated one-attempt flow.
  - `Test.cefrTargetLevel`/`cefrSkill`, mirroring the fields `Rubric` already has, so a test/practice set can be tagged by level and skill.
  - `TestQuestion.audioUrl` (mirrors the existing `imageUrl` field) + an `<audio>` player in the student test-taking UI — any existing question type becomes a listening question simply by attaching audio, no new question type needed.
- **Practice-mode results never blend into the graded CEFR chart** — they feed a separate "shadow" practice-progress panel (`PracticeCefrProgressPanel`, dashed-border styling to visually distinguish it) so a teacher can see formative practice activity without it corrupting the achieved-level grid. Assessment-mode test scores fold into the same graded aggregation rubrics already feed, using the same skill-override precedence (`RubricCriterion.cefrSkill ?? rubric.cefrSkill` ↔ a question's `linkedCefrDescriptors` refining a test's `cefrSkill`).
- Global search gained a `mode:practice`/`mode:assessment` filter token and a "Practice" badge on matching results.
- Found and fixed a real pre-existing bug while wiring retakes: `student_tests_assignment_uniq` (migration 049) was a hard `UNIQUE(assignment_id)` guard that would have silently blocked any second DB-mode submission per assignment — widened to `UNIQUE(assignment_id, attempt_number)` (migration 056), with `submit-test` computing the attempt number server-side only for practice-mode assignments so assessment-mode keeps its original one-shot guard.
- 🚧 PR'd, not yet merged. Docs triad and all 5 locales updated in the same PR per project convention.

#### 16.1: Grammar Practice 🚧 ([PR #274](https://github.com/NesiciCoding/RubricMaker/pull/274))
- Two content types, both reusing existing entities rather than a new one — grammar needs practice **by doing**, not recall alone:
  1. **Grammar flashcard decks** (recall/recognition) — `FlashcardDeck.deckKind?: 'vocabulary' | 'grammar'` (default vocabulary) and `FlashcardCard.linkedGrammarItemId?: string` (references the existing `GrammarItem.id` taxonomy in `src/data/grammarStandards.ts`). No new Supabase table — rides on the existing `flashcard_decks`/`flashcard_assignments`/`flashcard_reviews` (migration 051) mechanics as-is. Vocabulary-specific copy (front/back labels, empty-state hints, "words to focus on") got `deckKind`-aware variants across all 5 locales.
  2. **Grammar practice tests** (doing/exercises) — `Test.contentArea?: 'listening' | 'reading' | 'grammar'` on top of 16.2/16.3's `mode: 'practice'`, using cloze/hot-text/matching questions tagged with `TestQuestion.linkedGrammarItemId`.
- A shared `GrammarItemSelect` (grouped `<select>`, ~48 items across ~20 categories — no search/modal needed) reused in both the flashcard editor and the question editor.
- Auto-recommendation: `getGrammarRecommendations()`, a new sibling function in `learningPathAggregator.ts` (not a retrofit of the existing rubric-only `getLearningPathRecommendations()`), using the same streak-detection shape as `getCriterionInterventionFlags`, triggered by low-score streaks on a grammar-linked criterion or question. Suggests matching grammar decks and matching grammar practice tests as two separate lists ("drill it" / "practice it"). Deterministic/rule-based only, no AI/LLM. Surfaces as a new "Grammar practice" section on the existing per-student learning path page.
- **Pre-flight check, confirmed GO**: verified by direct code trace that `LinkedFrameworkDescriptor.descriptorId` (the grammar tag already usable on a `RubricCriterion`, via `CefrPickerModal.tsx`) shares an id scheme with `GrammarItem.id` with zero transformation — cross-checked against the essay grammar-detection feature, which does the same exact-id lookup today. No bridging layer was needed.
- `globalSearch.ts` gained flashcard decks as a searchable type (previously absent entirely) and an `area:` filter token for listening/reading/grammar practice tests.

#### 16.4: Curated News/Resource Flashes — ✅ done, PR'd as [#278](https://github.com/NesiciCoding/RubricMaker/pull/278)
- New `news_flashes` (creator content: title, summary, url, kind, tags, optional CEFR level, optional link to an existing flashcard deck/test/rubric) + `news_flash_reads` (`<flashId>:<studentId>`, read timestamp) tables, following the same jsonb-doc pattern as `flashcard_decks`/`flashcard_assignments` (two tables, not three — no FSRS-style scheduling state to track beyond read/unread). Migration 057.
- New `NewsFlashesPage.tsx` (teacher create/curate, under Assessments → News Flashes) plus a `NewsFlashTimeline` component on the student portal: a chronological timeline of flashes plus an unread badge (matching the existing `NotificationBell` visual pattern) — **shipped scope for v1: portal-only, no email digest**. A real digest would need `pg_cron` or an external scheduler (no batching/scheduling primitive exists today), which is a materially bigger lift than "reuse the notification pipeline" implied — deferred rather than built speculatively.
- A flash with a linked resource deep-links to that flashcard deck (direct route) or scrolls to the relevant portal section for a test/rubric (no share-code plumbing needed, since those require teacherKey-signed codes that don't exist for an arbitrary id).
- `globalSearch.ts` gained `newsFlash` as a new searchable result type (`type:newsflash` filter token).
- Branched fresh off `main` (not off 16.1's branch) since it has no dependency on grammar practice — both slices built in parallel per this phase's convention.
- Found (and flagged for a separate fix, not part of this slice) two pre-existing sync gaps unrelated to this feature: `flushToLocalStorage()` in `AppContext.tsx` never writes flashcard collections or `standardMasteryTargets` back to the localStorage offline-cache after a hydrate, and `syncMerge.ts`'s `COLLECTIONS` list is missing a `standardMasteryTargets` entry entirely (so it never goes through merge-conflict resolution on pull).

---

### Phase 17: Export, Data-Model & Performance Follow-Ups

Consolidates smaller items scoped out of earlier phases that don't share a single theme, plus one follow-up flagged during Phase 13.3. Not urgent — revisit opportunistically or when a concrete need appears.

- **Essay & Period Report styling templates (download/import)** — deferred from Phase 12.1/12.2. The rubric's `ExportTemplate` flow (table-header extraction from an uploaded blank DOCX) doesn't transfer to essays or period reports, which aren't tabular; needs its own paragraph/heading-style template shape designed from scratch.
- **Unify "Period Report" and "Report Card" exports** — deferred from Phase 12.2. Only the naming was de-duplicated so far; `exportPeriodReport`/`exportReportCard` still take different input shapes. A real merge is a product decision — revisit only if having two adjacent export panels turns out to actually confuse teachers in practice.
- **Per-criterion group-grading scope** — deferred from Phase 12.3. Splitting which criteria are collaborative vs. individual per rubric (with per-student override storage and offline-sync fan-out) is real new data-model/UI work; scope a UI flow first before touching `RubricCriterion`/`gradeCalc.ts`.
- **Test due-date field** — see Phase 15.4 above; folded into that data-model pass rather than tracked separately.
- **Read-only public reporting API** — deferred from Phase 11.3. Lower priority with a single school in production: there's no second institution to design the response shape against yet. If a concrete consuming dashboard appears, this needs a Supabase Edge Function reusing `gradeCalc.ts`-style aggregation (never raw tables), pre-anonymized server-side, gated by a per-school opt-in and a scoped inbound API key.

---

### Phase 18: Performance improvements

Audit completed 2026-07-09 (production build + bundle-visualizer breakdown + code trace of the state/sync hot paths). Steps below are ordered by value-per-effort; 18.1 is a single small PR, 18.4 is a data-model change that should wait for a measured need.

**What the audit found already healthy (don't re-do):** all routes lazy-load; heavy libs (pdfjs, tesseract, mammoth, jszip/docx, read-excel-file) are behind dynamic imports; non-EN locales lazy-load (Phase 13.3); Rubric Builder and grading dispatch on explicit save, not per keystroke — so the hot-path costs below are per-save, not per-keystroke. Entry JS is ~678 KB (~210 KB gzip) and is mostly the react-dom + react-router + i18next floor; not worth attacking.

#### 18.1: Quick wins (one small PR) 🔜
- **Stop shipping `dist/stats.html`** — `rollup-plugin-visualizer` emits a **1.4 MB** analysis page into `dist/` on every build; the PWA service worker then precaches it onto every user's device (it's ~20% of the 7.3 MB precache). Gate the plugin behind an env flag (e.g. only push it into `plugins` when `process.env.ANALYZE` is set) and add `stats.html` to workbox `globIgnores` as belt-and-braces.
- **Reference-equality short-circuit in the delta-sync diff** (`AppContext.tsx` `useEffect` on `[state]`): today every dispatch `JSON.stringify`s **every entity in all ~26 collections twice** (prev + curr maps) to find the one changed record — O(entire store) serialization per mutation, and the store can contain base64 attachment/audio blobs. The reducer already preserves references for untouched collections and untouched items (`{...state, rubrics: next}` / `.map()`), so: skip a collection when `prevArr === currArr`, and inside a changed collection only stringify items where `prevItem !== currItem`. Cuts per-dispatch work from O(store) to O(changed records) with a ~10-line change and no behavior change.
- **Parallelize signed-URL resolution in `AttachmentSync.hydrateAttachments()` / `hydrateExportTemplates()`** — both `await` one URL at a time in a `for` loop, so boot-time hydrate pays N sequential round-trips (50 attachments ≈ 5s serial at 100ms RTT). Replace with `Promise.all`, same shape as the rest of `_hydrateImpl`'s parallel fetch burst.

#### 18.2: AppContext render hygiene 🔜
- The provider's `value` is a fresh object literal every render, and `students`/`archivedStudents`/`studentRubrics`/`deletedStudentRubrics` are re-`filter()`ed inline — so every provider render (including ones caused by its own local `useState`, not just dispatches) publishes a new identity and re-renders **all ~59 `useApp()` consumers**, and the filtered arrays defeat any downstream `React.memo`/`useMemo` keyed on them. Fix: `useMemo` the four filtered arrays on their source arrays, and `useMemo` the `value` object (the action callbacks are already `useCallback`-stable).
- Optional second step, same pattern (no new state library per project convention): split into a stable **actions context** and a **data context**, so action-only consumers (toolbars, menus) stop re-rendering on every data change. Do this only if profiling after the memoization step still shows visible re-render cost.
- Worth a spike while in here: **React Compiler** (React 19 supports it) would auto-memoize the very large page components (`RubricBuilder.tsx` ~2300 lines re-renders wholesale on each local-state keystroke). Evaluate on a branch; adopt only if the build stays green and interaction traces improve.

#### 18.3: PWA precache tuning
- Precache is currently **179 entries / 7.3 MB** on first visit. After dropping `stats.html` (18.1), the next biggest avoidable block is the four non-EN locale chunks (~710 KB total) — every visitor pre-downloads all five languages even though `i18n.ts` lazy-loads them. Move them from precache (`globIgnores: ['**/assets/{nl,fr,de,es}-*.js']`) to a runtime `CacheFirst` route so the user's chosen language still works offline after first use. Trade-off to state in the PR: a language never opened while online won't be available offline — acceptable, since the language is chosen while online.
- Re-check the precache total in CI output after both changes; target ≤ 5 MB.

#### 18.4: Rubric version-history payload (measure first, then decide)
- Every `UPDATE_RUBRIC` embeds an auto-snapshot of the whole rubric into `rubric.versions` (capped at 20 + manuals), and `upsertRubric` sends `data: r` — so **each rubric save uploads ~21 full copies of the rubric**, every hydrate downloads them all, and the offline snapshot stores them all. This is the main payload amplifier in the sync path.
- Before building anything: run the existing >100-rubric sync benchmark (Phase 13.3 standard) and check real payload sizes. If saves/hydrates are measurably slow, the fix is to move `versions` out of the synced rubric document — either a `rubric_versions` table (jsonb-doc pattern like migration 051) fetched lazily when the history UI opens, or at minimum stripping `versions` from the delta-sync/`pushOne` payload and pushing new versions as their own records. Needs a migration + back-compat read path, hence: measure first.

#### Explicitly evaluated and deferred
- **`cefrStudentAggregator` → `grammarChecker` (compromise, 346 KB) + `cefrVocabularyProfiler` (152 KB) static imports** — this ~500 KB pair loads with StudentProfilePage and the CEFR overview pages. Those pages genuinely need it to render, the chunks are shared/cached after first load, and making the aggregators async is invasive. Revisit only if profile-page first-load is reported slow.
- **List virtualization / render profiling of Statistics & class lists** — no evidence of pain at single-school scale; don't add virtualization speculatively.
- **Verification for all of the above:** re-run Lighthouse against a production build (Phase 13.3 baseline) and the >100-rubric sync benchmark after 18.1–18.3 land.

---
## 🗂️ Deferred Indefinitely (Multi-Tenant Features)

Scoped out and not currently planned — both need a second school or an external integration partner to design against, which doesn't exist yet at a single-school deployment. Revisit if the app is ever adopted by more than one school.

- **LTI 1.3 LMS integration** (Canvas, Blackboard, Moodle) — deferred from Phase 6; needs a live LMS sandbox to verify OAuth/launch flows. CSV-based roster import (Clever, OneRoster) already covers the common "get students into the app" need.
- **Public/cross-tenant rubric marketplace** — deferred from Phase 6; shipped as school-scoped only. A cross-school marketplace would need a moderation queue, abuse controls, and report/flag tooling that don't exist yet, and isn't useful until there's a second school to share with.
- **Native Magister SIS API integration** (bulk import + live sync) — CSV path already covers current production use; reserved for community contribution (see Known Issues below).

---

## 📌 Known Issues & Technical Debt
| Issue | Impact | Owner | Priority |
|-------|--------|-------|----------|
| Native Magister SIS API integration (bulk import + live sync) not built — CSV path covers production use today | School IT can't fully automate roster sync | Reserved for community contribution | Low |
| Multi-device e2e specs (`18-multi-device-sync.spec.ts`) require a local Supabase stack to verify outside CI; no Docker daemon in some dev sandboxes | Slower local iteration on sync code | — | Low |
| Mobile sidebar drawer (`.sidebar` overlay, `transform: translateX()`) always slides in from the left edge, even under `dir="rtl"` — `translateX` has no CSS logical-property equivalent | Cosmetic-only RTL gap on mobile nav; inert until an RTL locale ships | — | Low |
| PWA manifest icons (SVG + 192/512 PNG) have no dedicated `maskable` purpose variant | Android adaptive-icon masking may crop/pad the icon awkwardly on some launchers | — | Low |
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

*Last updated: 9 July 2026 — 16.2+16.3 (listening/reading practice foundation) merged to `main` via [#273](https://github.com/NesiciCoding/RubricMaker/pull/273). 16.1 (grammar practice — flashcard-deck + practice-test dual approach, `getGrammarRecommendations()`) implemented and PR'd as [#274](https://github.com/NesiciCoding/RubricMaker/pull/274) (open). 16.4 (news flashes, portal-only v1) implemented and PR'd as [#278](https://github.com/NesiciCoding/RubricMaker/pull/278) (open, branched fresh off `main` in parallel with 16.1 per this phase's one-slice-one-PR convention — no dependency between the two). All four Phase 16 sub-items are now implemented; only merging remains. Note: Phase 15 ([#268](https://github.com/NesiciCoding/RubricMaker/pull/268)/[#269](https://github.com/NesiciCoding/RubricMaker/pull/269)/[#270](https://github.com/NesiciCoding/RubricMaker/pull/270)) and Phase 13's remaining 13.4/13.6 ([#265](https://github.com/NesiciCoding/RubricMaker/pull/265)/[#263](https://github.com/NesiciCoding/RubricMaker/pull/263)) are merged but their section headers still haven't been relocated into "Completed Phases" — still due on a dedicated roadmap cleanup pass.*
