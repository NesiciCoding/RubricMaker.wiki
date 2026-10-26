# Architecture

## Overview

Rubric Maker is a **client-side single-page application** built with React 19 + TypeScript (strict) and bundled with Vite 8.

- **Supabase is the primary store when a connection is configured** — every collection is mirrored to PostgreSQL, with realtime sync and a pending-queue retry buffer for offline edits.
- **Without Supabase, the app still runs entirely from browser `localStorage`** (reduced capabilities: no collaboration, no student portal, no multi-device sync). This is a deliberate, supported fallback, not the primary design target.

```
Browser
  └── React SPA (Vite bundle, PWA with service worker)
        ├── React Router 7           — client-side routing (all pages lazy-loaded)
        ├── AppContext               — global state, split into 7 domain contexts
        │     ├── storage.ts         — localStorage read/write (offline buffer only)
        │     └── snapshotCache.ts   — IndexedDB cache of the student-rubric collection
        ├── StorageSync              — background sync singleton (dynamic import via lazyDb.ts)
        │     ├── SupabaseAdapter    — Supabase client wrapper
        │     ├── AttachmentSync     — file upload/download via Supabase Storage
        │     ├── EssayAdapter       — essay assignment/submission sync
        │     ├── TestAdapter        — test + placement-session sync
        │     ├── RecordingSync / ScanSync — speaking recordings and handwriting scans in Storage
        │     └── FeedbackAudioSync  — per-criterion voice-feedback audio in Storage
        ├── Supabase Edge Functions  — essay/test submission, placement engine, notifications, digests, retention
        ├── Tiptap                   — rich-text editing (essays, test prompts, news flashes)
        ├── PDF.js / Mammoth / docx-preview — document rendering
        ├── Tesseract.js             — OCR (in a Web Worker)
        ├── docx / pdfjs-dist        — export generation
        └── i18next                  — UI translations (EN/NL/FR/DE/ES)
```

External services (all optional):
- **Supabase** — PostgreSQL + Storage + Auth + realtime, for sync, sharing, and the student portal
- **Common Standards Project API** — fetches educational standards for the standards picker
- **Free Dictionary API** (`dictionaryapi.dev`) — optional definition enrichment in the vocabulary editor (no key required). Definitions come first from a bundled **WordNet pack** (`public/wordnet/`, `wordnetPack.ts`) so most look-ups work offline
- **MyMemory** (`api.mymemory.translated.net`) — optional word translation in the vocabulary editor (no key, rate-limited per IP)

CEFR levels per word come from the bundled, generated word lists (`src/data/cefrLevels.ts`, `academicWordLists.ts`), not from an API; see `docs/VOCAB_WORDLISTS_PROVENANCE.md` for sources and licences.

> **Note:** an older Microsoft 365 / OneDrive sync integration was **removed** from the app. Any wiki text mentioning Microsoft Graph or MSAL is outdated — see this repo's git history for the pre-removal code.

---

## Directory structure

```
src/
├── App.tsx                  # Root component; defines all routes (lazy-loaded)
├── main.tsx                 # Entry point — awaits i18nReady, mounts <App /> into #root
├── i18n.ts                  # i18next init; en bundled, NL/FR/DE/ES lazy-loaded
├── index.css                # Global design tokens (--accent, --bg-*, --text-*), data-theme
│
├── components/              # Reusable UI components
│   ├── Layout/              # Sidebar (two-tier nav), Topbar, NotificationBell
│   ├── Editor/              # TipTap wrappers (EssayEditor, tiptapExtensions, ClozeGapExtension)
│   ├── CEFR/                # CefrBadge, CefrPickerModal, CefrOverviewGrid, track/year bands
│   ├── Tests/               # Question editor, item analysis, placement components
│   ├── Flashcards/          # Deck editor, study view, insights
│   ├── Grading/  Comments/  Standards/  Statistics/  Vocabulary/
│   ├── Students/  Essay/  Attachments/  Recordings/  Monitor/  Modals/  Search/
│   ├── Dashboard/  Rubric/  Settings/  Tour/
│   ├── auth/                # Login buttons, MigrationPrompt, onboarding helpers
│   └── ui/                  # ErrorBoundary, RouteSkeleton, HelpPopover, modals
│
├── pages/                   # One file per route (teacher app)
│   ├── Dashboard.tsx        # Overview: stat cards, at-risk panel
│   ├── RubricList.tsx / RubricBuilder.tsx / RubricPreviewPage.tsx
│   ├── GradeStudent.tsx     # Main grading interface
│   ├── ComparativeGrading.tsx / PeerReviewView.tsx / PeerReviewAnalyticsPage.tsx
│   ├── SelfAssessPage.tsx / SpeakingSession.tsx
│   ├── StudentsPage.tsx / StudentProfilePage.tsx
│   ├── CefrOverviewPage.tsx / StudentCefrOverviewPage.tsx / StudentLearningPathPage.tsx
│   ├── VocabularyDashboardPage.tsx
│   ├── TestListPage.tsx / TestBuilderPage.tsx / TestResultsPage.tsx / LiveMonitorPage.tsx
│   ├── EssayListPage.tsx / EssayBuilderPage.tsx
│   ├── FlashcardsPage.tsx / FlashcardDeckPage.tsx
│   ├── NewsFlashesPage.tsx / QuestionBankPage.tsx / CommentBankPage.tsx
│   ├── MarketplacePage.tsx / ModerationQueuePage.tsx / MessagesPage.tsx / NotificationsPage.tsx
│   ├── StatisticsPage.tsx / ExportPage.tsx / AttachmentsPage.tsx
│   ├── ActivityDashboardPage.tsx / AdminPage.tsx / SettingsPage.tsx
│   ├── DocsPage.tsx         # In-app documentation, route map, glossary
│   ├── PrivacyPage.tsx      # In-app GDPR/AVG documentation (/privacy)
│   ├── LandingPage.tsx      # Unauthenticated landing page
│   ├── StudentPortalPage.tsx / StudentFlashcardStudyPage.tsx   # Student portal
│   ├── StudentFeedbackPage.tsx / StudentEssayPage.tsx / StudentTestPage.tsx  # Public share-code pages
│   ├── OnboardingPage.tsx   # First-run setup wizard
│   └── NotFoundPage.tsx
│
├── context/
│   ├── AppContext.tsx        # Provider + reducer; exposes the 7 domain contexts
│   ├── domains/ / storeCore.ts  # Domain context definitions and shared store plumbing
│   ├── useStore.tsx          # useStoreSelector / useStoreActions
│   ├── ToastContext.tsx      # Global toast notification system
│   └── MobileMenuContext.tsx / TourContext.tsx
│
├── hooks/
│   ├── useToast.ts / useConfirm.ts / useMediaRecorder.ts / useTTS.ts
│   ├── useVoiceGrading.ts    # Speech recognition hook
│   ├── useDbStatus.ts / useNotificationFeed.ts / usePendingGrading.ts / useDeadlineCountdown.ts
│   ├── usePageTour.ts / useCameraCapture.ts / useUdGrammarProfile.ts
│   ├── useFeedbackAudioSrc.ts / useLiveSessionTelemetry.ts / useUnsavedChangesGuard.ts
│
├── services/
│   ├── standardsApi.ts       # Common Standards Project API client
│   ├── freeDictionaryApi.ts  # Free Dictionary API (definition enrichment, no key)
│   ├── mediaStore.ts         # IndexedDB blob store for speaking-session recordings
│   ├── scanStore.ts          # IndexedDB store for handwriting scans
│   ├── snapshotCache.ts      # IndexedDB cache for the student-rubric collection
│   ├── wordLookup.ts / wordnetPack.ts  # Offline WordNet definitions + optional online look-ups
│   ├── logging/clientLogger.ts  # Client-side diagnostic log stream (stress-test windows)
│   └── database/             # Supabase sync layer (dynamically imported — ~450KB chunk)
│       ├── lazyDb.ts / supabaseConfig.ts  # Dependency-free config read + lazy loader
│       ├── SupabaseAdapter.ts / StorageSync.ts / AttachmentSync.ts
│       ├── EssayAdapter.ts / TestAdapter.ts / FeedbackAudioSync.ts
│       ├── AuditLogger.ts / RecordingSync.ts / ScanSync.ts / signedUrlCache.ts / trustedSupabaseUrl.ts
│       ├── types.ts / index.ts
│
├── store/
│   └── storage.ts            # localStorage read/write, rm_pending_sync queue, demo data
│
├── utils/                    # Pure, tested logic
│   ├── gradeCalc.ts / testCalc.ts / cefrStudentAggregator.ts / masteryProfileAggregator.ts
│   ├── learningPathAggregator.ts / learningGoalsAggregator.ts / standardsCoverageAggregator.ts
│   ├── vocabularyAnalyser.ts / cefrVocabularyProfiler.ts / grammarChecker.ts / vocabProfileAggregator.ts
│   ├── syncMerge.ts / syncDiff.ts / clozeParse.ts / placementRouting.ts / placementResult.ts
│   ├── placementStaircase.ts / placementGenerator.ts / proctorAggregator.ts / eloProgressAggregator.ts
│   ├── pdfExport.ts / docxExport.ts / docxTemplateExport.ts / docxStyleTemplate.ts
│   ├── essayExport.ts / periodReportExport.ts / reportCardAggregator.ts / gradebookExportPresets.ts
│   ├── flashcardScheduler.ts / flashcardInsights.ts / flashcardImport.ts / questionBankImport.ts
│   ├── textExtraction.ts / rubricImport.ts / contrastCheck.ts / accentScale.ts / rtlLanguages.ts
│   ├── globalSearch.ts / portalSearch.ts / shareCode.ts / audioResponseCode.ts
│   ├── csvImportMatch.ts / cohortAggregator.ts / classComparisonAggregator.ts / nanoid.ts
│   └── … (many more; see the repo for the full list)
│
├── types/
│   └── index.ts              # All shared TypeScript interfaces and types
│
├── data/
│   ├── cefrDescriptors.ts    # CEFR descriptors + CEFR_LEVEL_COLORS
│   ├── cefrLevels.ts / academicWordLists.ts       # generated CEFR + AWL/NAWL word lists (scripts/build-cefr-index.mjs)
│   ├── grammarStandards.ts / cefrjGrammar.ts       # grammar taxonomy (CEFR-J Grammar Profile)
│   ├── speakingDimensions.ts / voTracks.ts / schoolYears.ts / cefrTrackYearTargets.ts
│   ├── templates.ts / themes.ts / bloomsTaxonomy.ts / ibLearnerProfile.ts / cambridgeExams.ts
│   └── TutorialSteps.ts / StudentPortalTutorialSteps.ts / PageTourSteps.ts
│
└── locales/
    ├── en.json               # English UI strings (bundled fallback)
    ├── nl.json / fr.json / de.json / es.json   # lazy-loaded on demand
```

---

## State management

There is no Redux or Zustand. State is managed with React's built-in `useContext` + `useReducer`.

**`AppContext`** is split into seven domain contexts so a dispatch that touches one collection only re-renders consumers that read that domain:

| Hook | Holds |
|---|---|
| `useRoster()` | Students, classes, student rubrics (grades), attachments |
| `useAuthoring()` | Rubrics, grade scales, comment bank, question bank, templates |
| `useAssessment()` | Tests, student tests, peer reviews, self-assessments, speaking sessions, analysis results |
| `useEssays()` | Essay assignments/submissions/templates, messages, news flashes |
| `useFlashcards()` | Flashcard decks, assignments, reviews, standard mastery targets |
| `useSettings()` | Settings, `updateSettings`, `getActiveGradeScale` |
| `usePlatform()` | Auth, landing/session, database connection, schools, backup |

Components call the hooks for the data they read. Pages that need slices from many domains use `useStoreSelector` (`src/context/useStore`) so they re-render only when a selected slice changes. The old merged `useApp()` view no longer exists.

**Persistence rule (Supabase-primary, offline-capable):**

- While a Supabase connection is live, the reducer writes to `localStorage` **only** when offline or disconnected (`isOffline()`); otherwise the authoritative write is the Supabase push (`StorageSync.pushOne`). If a push fails while "connected", the edit lands in the `rm_pending_sync` queue as a per-record retry buffer.
- On startup/reconnect, `StorageSync.hydrate()` pulls from Supabase and writes a merged snapshot to `localStorage` as an **offline-readiness cache**, not a live mirror. The student-rubric collection (the largest) goes to IndexedDB instead (`snapshotCache.ts`), so it can't hit the localStorage quota.
- Concurrent edits from different devices resolve last-write-wins by `updatedAt` in `src/utils/syncMerge.ts`, which also protects in-flight pending-queue edits from a stale hydrate and folds duplicate grades for the same student/rubric/round (`dedupeStudentRubrics`).
- With no connection configured, `localStorage` is the sole, permanent store.

`src/store/storage.ts` is the single write point for localStorage — components never write to it directly.

**`ToastContext`** is a lightweight notification queue. Components call `useToast()` to show success/error/info messages.

---

## Persistence layer

`src/store/storage.ts` provides typed read/write functions over `localStorage`, serialised as JSON. There is no versioned migration system on the localStorage side (structural changes ship with the app); the Supabase schema, by contrast, has a **sequential migration system — 92 files** in `supabase/migrations/` as of October 2026 (`NNN_description.sql`; a few CLI-generated timestamped files exist too). Migrations are idempotent (`IF NOT EXISTS`), never modified once applied, and verified with `npm run db:reset`. See [Supabase Sync](Supabase-Sync).

`localStorage` has a browser-imposed limit of roughly 5–10 MB. Attachments stored as base64 can approach this quickly; the app warns when storage runs low. The **PWA service worker** (vite-plugin-pwa) precaches the app shell and lazily caches non-English locale chunks; Supabase API routes are explicitly `NetworkOnly` so a cached response never masks a failed sync.

---

## Routing

Routing uses React Router 7's **hash router** (`createHashRouter` in `src/main.tsx`): URLs look like `https://host/#/rubrics`. Because the route lives after the `#`, **deep links work on any static host with no server rewrite configuration** — no `try_files`/`_redirects` fallback is required.

The teacher app's routes are defined in `src/App.tsx` (`<Routes>` / `<Route>`, every page lazy-loaded). The four **public student share-code routes** (`/feedback/:code`, `/preview/:code`, `/essay/:code`, `/test/:code`) are registered separately in `main.tsx`, outside the app context — they render from URL-encoded data only, so they work without Supabase. The student portal (`/portal/:studentId`, `/portal/:studentId/flashcards/:deckId`, `/privacy`) is gated by role/email matching inside `App.tsx`.

The app also enforces a **single active tab**: a Web Locks API lock (`rubricmaker-active-tab`) shows a "RubricMaker is already open" screen instead of letting two tabs race on the same data.

---

## Document processing pipeline

When a student attachment or essay is opened:

1. The file is read as an `ArrayBuffer` in the browser.
2. **PDF files** → rendered via PDF.js in a canvas; text layer extracted for search.
3. **DOCX files** → converted to HTML by Mammoth and rendered in a paginated, TipTap-formatted read-only view; a "view as sent" toggle can switch back to the original `docx-preview` rendering when conversion loses layout fidelity.
4. **Images** → displayed directly; if no text is detected, Tesseract.js OCR runs in a Web Worker to extract text.

OCR is CPU-intensive, so Tesseract runs in a Web Worker to avoid blocking the UI thread. In the grading view, selectable text supports **inline document comments** (anchored, resolvable notes) on essays and DOCX submissions.

---

## Export pipeline

| Export format | Library | Entry point |
|---|---|---|
| PDF report | Sanitised HTML (DOMPurify) printed through the browser's print dialog (*Save as PDF*) | `src/utils/pdfExport.ts` |
| Word (raw) | docx | `src/utils/docxExport.ts` |
| Word (mail-merge template) | docx + custom merge | `src/utils/docxTemplateExport.ts` |
| Word (style template) | docx + jszip (reads `styles.xml`) | `src/utils/docxStyleTemplate.ts` |
| Essay export (Markdown/DOCX/PDF) | docx + custom markdown | `src/utils/essayExport.ts` |
| Period report / report card | shared `buildReportCardSections()` | `src/utils/periodReportExport.ts` |
| CSV | PapaParse | `src/pages/ExportPage.tsx`, `TestResultsPage.tsx` |
| JSON backup / question-bank JSON | Native `JSON.stringify` | `AppContext.tsx`, `QuestionBankPage.tsx` |
| Gradebook presets (Magister/SOMtoday), `.ics` calendar | custom | `src/utils/gradebookExportPresets.ts` |

All exports are generated entirely in the browser. File exports download via `file-saver`; PDFs go through the browser's print dialog, so no PDF library ships in the bundle.

---

## Design System — "Option B" UI Conventions

A design mockup ("RubricMaker Option B," Claude Design project) proposed a page-content-level visual pass across most of the app. Research before adopting any of it found the mockup's foundational layer — colors, fonts, and the two-tier nav shell — **already shipped** (the "Warm Scholar" re-skin and two-tier navigation redesign). What the mockup actually adds is a set of smaller, reusable content patterns. This section is the canonical reference for those patterns so roadmap phases implement the same shape instead of re-deriving it per PR.

- **Color tokens & fonts** — tokens live in `src/index.css` (`--bg`, `--bg-raised`, `--bg-elevated`, `--bg-card`, `--border`, `--border-light`, `--text`/`--text-muted`/`--text-dim`, `--accent`/`--accent-hover`/`--accent-fg`/`--accent-soft`, `--green`/`--yellow`/`--red`/`--purple`), toggled via `data-theme` on `<html>`. Fonts (Bricolage Grotesque for display/headings via `--font-display`, Hanken Grotesk for body via `--font`) are preloaded in `index.html`.
- **Two-tier nav shell** — `src/components/Layout/Sidebar.tsx` (icon rail of top-level domains + a contextual sub-panel) and `Topbar.tsx` (search, notifications, theme toggle) are the canonical implementation.
- **CEFR level colors** — canonical mapping is `CEFR_LEVEL_COLORS` in `src/data/cefrDescriptors.ts`, consumed by the shared `CefrBadge` component. Keep the app palette; do not fork a second CEFR color source.
- **Card/List segmented-toggle pattern** — a pill-shaped segmented control (active option gets `background: var(--accent)` + `color: var(--accent-fg)`) for switching a page between card-grid and data-table views (Rubrics, Tests).
- **Stat-card-with-trend pattern** — icon chip + large number + label, with a trend badge underneath, first shipped on `Dashboard.tsx`; trend badges derive from real timestamps (`createdAt`/`updatedAt`/`gradedAt`), never fabricated percentages.
- **Criterion × level grading grid pattern** — the target shape for the Grading page (criteria as rows, levels as columns, clickable cells) — implemented as an optional grid layout in `GradeStudent.tsx`.
- **Focus-mode page pattern** — the shared shape behind the student portal's essay/test/vocabulary-study experiences: an exit control, saved/progress badge, time/count badge, and a context sidebar.
- **Filter chip vs. dropdown** — pill/chip filters preferred over `<select>` for cohort/class pickers on new UI; existing `<select>`s are not retroactively required to change.

---

## Tech stack summary

| Layer | Library | Version (package.json) |
|---|---|---|
| UI framework | React | 19 |
| Language | TypeScript | 6 (strict, target ESNext) |
| Build tool | Vite | 8 (+ vite-plugin-pwa) |
| Routing | React Router | 7 |
| Rich-text editor | TipTap | 3 |
| Drag and drop | @hello-pangea/dnd | 18 |
| Charts | Recharts | 3 |
| Document rendering | PDF.js (pdfjs-dist), Mammoth, docx-preview | — |
| OCR | Tesseract.js | 7 |
| NLP | compromise.js | 14 |
| Spaced repetition | ts-fsrs (FSRS v6) | 5 |
| Export (Word) | docx | 9 |
| Export (CSV) | PapaParse | 5 |
| Icons | lucide-react | 1 |
| QR codes | qrcode | 1 |
| Misc | jszip, dompurify, file-saver, read-excel-file, @radix-ui/react-dialog, @floating-ui/dom | — |
| Database sync (optional) | @supabase/supabase-js | 2 |
| i18n | i18next, react-i18next, i18next-browser-languagedetector | 26 / 17 |
| Speech | react-speech-recognition | 4 |
| Unit tests | Vitest + Testing Library (jsdom) | 5 |
| E2E tests | Playwright (+ axe-core accessibility gate) | 1 |
| Tour | react-joyride | 3 |
| Container runtime | nginx Alpine (+ optional Caddy for HTTPS) | — |

*(Major versions only; `package.json` has the exact ranges.)*
