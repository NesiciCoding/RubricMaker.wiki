# Features

A detailed, educator-focused reference for every major tool in Rubric Maker.

> **Finding your way:** each section notes where the tool lives in the app. Captured screenshots appear inline as images; any remaining 📷 marker means the screenshot still needs a manual capture (see [Screenshots](Screenshots) and [Manual Capture](Manual-Capture)).

---

## Onboarding & first run

When you open Rubric Maker for the first time (or in a new browser), you see the **landing page**, then a short **onboarding wizard** that asks for your role (teacher/student/other) and, for teachers, school context. Everything set there can be changed later in **Settings → General**.

A one-time **guided tour** (React Joyride) walks you through the main screens. It never returns after you skip or finish it, but most pages also have a **"Tour this page"** button — see [Help & page tours](#help--page-tours).

![First-run onboarding welcome step](images/onboarding-welcome.png)

*The first onboarding step.*

---

## Rubric Builder

**Access:** Assessments → Rubrics → *New rubric* (or open an existing one)

### Starting, importing and organising rubrics

- **New rubric chooser** — start from a blank form, one of your saved templates (**Export → Save as Template** in the builder) or a built-in starter, or import a file or a share code.
- **Import** — a Word (`.docx`) or PDF rubric laid out as a table (criteria in the first column, one level per column, level names in the header row), or a RubricMaker JSON export. Points are read from headers such as "Good (3 pts)" or "Weak (1-2 pts)", and "Content 40%" next to a criterion becomes its weight. The preview shows every level's points and every weight, and warns about anything it had to guess.
- **Export & share** — PDF rubric document, DOCX, or JSON; the copy-code button on a rubric card copies the whole rubric as a text code a colleague pastes under *Import from code*, and the preview button copies a read-only preview link for students.
- **Rubrics page** — Cards / List toggle (the list is a compact table with subject, criteria/level counts, students graded and CEFR target), a cohort filter, and drag-to-reorder in card view (also on the Tests, Essays and Activity Dashboard lists; order is per teacher).

### Criteria and levels

A rubric consists of one or more **criteria** (rows) and **performance levels** (columns). Add as many of each as you need. Every cell can contain a description, a point value, and optional sub-items. Criteria can be dragged to reorder.

![Rubric Builder with criteria and level columns](images/rubric-builder-criteria.png)

*Rubric Builder with two criteria and the level columns.*

### Scoring modes

| Mode | How it works |
|---|---|
| **Total Points** | Each criterion has a raw point value. The final score is the sum of the selected levels. |
| **Weighted Score** | Each criterion has a weight (percentage). The final score is a weighted average, shown as a percentage. |
| **Single-Point Rubric** | Each criterion has three columns: *below expectations*, *meets expectations* (the criterion descriptor itself), and *exceeds expectations*. The below/exceeds columns carry comments instead of separate level text. |

### Advanced level options

- **Sub-items:** attach a checklist to any level. Students can be scored on individual items inside the level, giving finer feedback without changing the rubric structure.
- **Point ranges:** instead of a fixed point value, define a minimum and maximum. The grader picks the exact score with a slider.

![Expanded level options: sub-items and point-range slider](images/rubric-builder-level-options.png)

*The expanded level options: sub-items and a point-range slider.*

### Standards integration

Link any criterion to educational standards (CCSS, NGSS, state standards, and more) via the **Common Standards Project API**. The picker needs an API key configured once by an admin (**Admin → Integrations**); saved favourites appear at the top of the picker for quick access.

![Standards picker modal](images/standards-picker.png)

*The standards picker modal.*

### Assessment frameworks

Criteria can be linked to one of three descriptor frameworks:

| Framework | Use case |
|---|---|
| **CEFR** (A1 → C2) | Language proficiency — dominant in European language education |
| **IB Learner Profile** | 10 IB attributes (inquirer, thinker, communicator, …) |
| **Bloom's Taxonomy** | 6 cognitive levels (remember, understand, apply, analyse, evaluate, create) |

A framework selector in the Rubric Builder chooses which descriptors are offered. CEFR badges appear in the grading interface and on exported reports.

![CEFR descriptor picker linked to a criterion](images/cefr-framework-link.png)

*CEFR descriptor picker linked to a criterion.*

### Grammar linker

Beyond frameworks, criteria can be tagged with **English grammar standards** grouped by topic (e.g. *Past Simple → regular/irregular verbs*), each with a CEFR level (CEFR-J Grammar Profile). Linked grammar is **auto-checked in scanned essays during grading** — a per-criterion pass/fail breakdown that can be applied as a comment (rule/NLP-based detection, no AI).

### Cambridge English exam labels

**Access:** Settings → General → "Show Cambridge exam labels"

When enabled, every CEFR badge (A2 → C2) gains a second label naming the matching Cambridge English Qualification main-suite exam, e.g. a B2 badge shows **"B2 · FCE"**.

| CEFR level | Cambridge exam |
|---|---|
| A2 | A2 Key (KET) |
| B1 | B1 Preliminary (PET) |
| B2 | B2 First (FCE) |
| C1 | C1 Advanced (CAE) |
| C2 | C2 Proficiency (CPE) |

A1 has no main-suite exam, so no label appears at A1. Labels show up wherever a CEFR badge is rendered (CEFR overview, student profiles, reports) — no other configuration needed.

**Vocabulary lookups (optional):** in the Rubric Builder's vocabulary panel, each word gets a **"Look up"** button that fetches its definition, phonetic transcription, and part of speech from the **free Dictionary API** (`dictionaryapi.dev`) — no key or account required. CEFR level comes from the bundled 64k-word CEFR index, not the dictionary. Lookup only fills empty fields, fails silently offline, and never overwrites teacher-entered values.

### Rubric versioning

Every save snapshots the rubric automatically (capped at 20 + any manual versions). Open the version history to compare and restore any previous version. Versions are stored separately from the rubric record so they don't bloat sync traffic.

**Graded work keeps its rubric version.** A saved grade keeps the rubric and grade scale it was given with, so later edits never silently change a grade or the letter a student sees. Reopening such a grade shows a banner: *Show changes* lists the differences, and *Regrade on latest version* moves the grade to the current rubric and scale (scores carry over where the criterion and level still exist; nothing changes until you save). To move every grade of a rubric at once, choose *Update grades* when the builder asks after saving a change.

---

## Grading Interface

**Access:** Rubrics list → select a rubric → *Grade* (pick a student)

### Student selection

Pick a student from the class roster before grading. Manage students from the **Students** page; you can also select **two or more students to grade as a group** (see [Group grading](#group-grading) below).

### Scoring interactions

- **Click a level cell** to select it as the student's score for that criterion.
- **Toggle sub-item checkboxes** to score checklist items within a level.
- **Drag the slider** (point-range levels) to set an exact score.
- **Card or grid layout:** toggle between the stacked criterion cards and a compact **criterion × level grid** (multi-level rubrics). In the grid, selecting a cell opens a per-criterion detail panel with a fine-tune points slider, sub-item chips, a manual override, and the comment composer. Single-point rubrics keep the card layout.
- **Score modifiers:** apply a percentage, point, or level adjustment with a reason (e.g. late penalty) — the reason is stored with the grade.

![Grading interface with level cells, sub-item chips, and feedback composer](images/grading-interface.png)

*Grading with level cells, sub-item chips, and the feedback composer.*

![Criterion × level grid layout](images/grading-grid-layout.png)

*The criterion × level grid layout (multi-level rubrics).*

![Single-point rubric layout during grading](images/grading-single-point.png)

*Single-point rubric layout during grading.*

### Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `1` – `5` | Select a performance level for the focused criterion |
| `A`–`Z` then `1`–`5` | Jump straight to a criterion's level (e.g. `B` + `2`) |
| `Tab` / `Shift+Tab` | Move focus between criteria |
| `Ctrl+S` | Save and advance to the next student |
| `?` | Open the shortcut cheat-sheet overlay |

![Keyboard-shortcut cheat-sheet overlay](images/keyboard-shortcuts.png)

*The `?` cheat-sheet overlay.*

### Comment bank

Pre-write feedback snippets and tag them by criterion, topic, or CEFR skill/level. While grading, open the bank and click a snippet to insert it into the feedback field. When a criterion has a run of low scores, the bank opens with a **Suggested** group of comments tagged with that criterion's CEFR skill or level. Insertions are counted, so the Comment Bank page's *Sort* control can surface your most-used comments first.

![Comment bank open during grading](images/comment-bank-modal.png)

*Comment bank open during grading.*

### Voice grading

Click the microphone button in the feedback field to dictate feedback by voice. Uses the browser's built-in Speech Recognition API (Chrome or Edge).

### Attachments & document viewing

Attach a student's work to the graded rubric:

- **Word documents (.docx)** — rendered inline (Mammoth → formatted view, with a "view as sent" toggle to the original rendering)
- **PDFs** — rendered inline via PDF.js; text layer searchable
- **Images** — displayed directly; scanned images without a text layer go through Tesseract.js OCR

Select any text in the document view to leave an **inline document comment** (anchored note with resolve/delete), shown in a sidebar below the document. Commenting is grading-side only and never modifies the submission.

### Scan handwritten work

In a criterion's feedback panel, **Scan handwriting** photographs a paper answer (or imports a photo or scanned PDF), recognises the text on your device with Tesseract.js, highlights the least-confident words for you to correct, and inserts the result into your feedback. Nothing is uploaded and the image isn't stored. The recognition engine and language data are downloaded once from `cdn.jsdelivr.net` on the first scan, so that first scan needs internet access (ask IT to allow the site if the school network blocks it). For paper tests, see *Scan answer sheet* in [Tests & Practice](Tests-and-Practice#paper-and-offline-submissions).

### Overall feedback

Below the rubric grid, add a general comment for the whole submission. It appears on the exported PDF report.

### Deleting a grade

**Delete grade** in the settings-cog menu of a grading page removes the grade after a confirmation; for a group grade you choose between this student's copy and the whole group. Deleted grades can be restored from **Admin → Archive → Recently deleted grades**.

### Phones and tablets

On phones and iPad portrait the grading view is touch-optimised: point-range and sub-item sliders gain a **− / +** stepper, level cards and score pickers have larger tap targets, and the Save bar stays pinned to the bottom of the screen. Swiping left on an empty part of the page offers to save and move to the next student (swipes starting on a slider, stepper, text field or scrollable table never count). Comparative grading stacks into one column.

### Group grading

**Access:** Rubrics list → select a rubric → pick 2+ students → grade

Saving any group member's grade fans scores and comments out to the rest of the group (each student keeps their own record). In the Rubric Builder, individual criteria can be excluded from the fan-out with a per-criterion **"Group grading"** toggle — so a mixed rubric (shared project score + individual participation criterion) grades correctly.

![Group-grading student multi-select](images/group-grading-selector.png)

*The group-grading student multi-select on the Rubrics list.*

---

## Comparative Grading

**Access:** Rubrics list → select a rubric → *Compare*

Grade two students side-by-side in a split-screen view — useful for calibrating scoring consistency. On phones/small tablets the split view reflows to a single stacked column.

![Split-screen comparative grading](images/comparative-grading.png)

*Split-screen comparative grading.*

---

## Co-grading & Moderation

**Access:** from a graded submission → send for second marking · Moderation queue: Assessments → Moderation

- Send a graded submission to a colleague for an independent second marking (reuses the peer-review screen and math, teacher-to-teacher).
- Disputes above a configurable point threshold surface in the **Moderation queue** with a per-criterion delta breakdown and a keep/accept resolution. The sidebar shows a pending-dispute count; the queue sorts oldest-first with a days-pending badge.

![Moderation queue with per-criterion delta breakdown](images/moderation-queue.png)

*Moderation queue with per-criterion delta breakdown.*

---

## Tests, Practice & Placement

**Access:** Assessments → Tests

Rubric Maker includes a full test engine separate from rubrics and essays: multiple question types, practice vs. assessment modes, adaptive placement testing, a live proctoring monitor, and a reusable question bank.

→ **Full documentation:** [Tests & Practice](Tests-and-Practice)

---

## Question Bank

**Access:** Library → Question Bank

Save any test question to a reusable bank (bookmark icon in the Test Builder), then insert it into other tests. Bank items carry a structured CEFR level and optional tags; whole reading/listening passages (content, audio, and questions) can be bundled as one reusable **section** item. Import a set of questions from JSON (a downloadable sample shows the shape), export the bank as JSON for backup or sharing, and bulk-manage items (delete, tag, CEFR level) from the bank page.

→ **Full documentation:** [Tests & Practice](Tests-and-Practice)

---

## Flashcards

**Access:** Assessments → Flashcards

Anki-style flashcard decks scheduled with the **FSRS spaced-repetition algorithm**:

- **Deck types:** Vocabulary or Grammar. Grammar decks tag each card with a grammar item, feeding the grammar practice recommendations on learning paths.
- **Cards:** front/back, optional phonetic (IPA) and part-of-speech fields; import from `.csv`, `.xlsx`, `.docx`, or `.txt` (`.xls` is not supported — save as `.xlsx`/CSV).
- **Assignment:** assign a deck to a class; students study it in their portal with Again/Hard/Good/Easy ratings.
- **Insights:** per-student progress by learning stage, focus items ranked by lapses/difficulty.
- Students can also create their **own decks** (private by default, optionally shared read-only with their teacher).

→ **Full documentation:** [Flashcards](Flashcards)

---

## News Flashes

**Access:** Assessments → News Flashes

Write short articles (rich-text editor) with a summary teaser, optional CEFR level, tags, and an optional link to an existing flashcard deck, test, or rubric. Flashes broadcast to every student of the creating teacher and appear as a chronological timeline in the student portal with an unread badge. The teacher-side list shows a **read-receipt count** per flash with an expandable list of who has read it.

![News Flashes list with read-receipt counts](images/news-flashes.png)

*News Flashes list with read-receipt counts.*

---

## Marketplace & Department Sharing

**Access:** Assessments → Marketplace (requires cloud sync and a school)

- **Marketplace:** publish a rubric, test, flashcard deck, or question-bank item for colleagues at your school to browse, clone, and upvote — filterable by type.
- **Department sharing:** mark a rubric or comment-bank item read-only-visible to every teacher in your school with one toggle. Unlike the Marketplace, this shares the **live** rubric, not a cloned snapshot.

---

## Student Management

**Access:** Students

- Add students individually or import a class list from **CSV** (re-importing updates existing students by email; optional "remove students not in this file" mode keeps the roster in lockstep with an SIS export).
- Organise students into **classes** with a Dutch school year (groep 7/8, jaar 1–6) and **VO track** (VMBO-BB/KB/TL, HAVO, VWO — groep 7/8 classes have no track). A student's own track can differ from their class default by at most one adjacent level.
- Classes can carry a **custom color or picture** for fast visual scanning.
- View a student's full grading history on their **profile page**, which links to their CEFR overview, learning path, vocabulary, and flashcard data. The **Portfolio** tab is a chronological timeline of rubric grades, speaking sessions and self-assessments, each linking to the full record.
- Per-student options include a **read-aloud accommodation** for tests and a student password (set or reset by the teacher when school mail filters block sign-in codes).
- Generate **share codes and QR codes** for student-facing features (self-assessment, essay submission, feedback, test links).

![Students roster with class tabs](images/students-roster.png)

*Students roster with class tabs.*

![Student profile with history, CEFR badges, and links](images/student-profile.png)

*Student profile: history, CEFR badges, links.*

---

## Essay Management

**Access:** Assessments → Essays

A standalone essay workspace parallel to Tests:

- **Builder:** prompt (rich-text), optional CEFR-linked rubric, word/time limits, assignment to a class, per-student share links, submission-code import, and a live monitor link.
- **Student side:** anonymous share-code submission with a distraction-free **focus mode** (exit control, draft-saved badge, sidebar with prompt/tips). With Supabase connected, essays hand in automatically; the code is the fallback for local mode.
- **Import:** paste a submission code to pull the essay from the database, or import essay text from an uploaded DOCX/PDF.
- **Exports:** from the Export page, export one or several essays as Markdown, DOCX, or PDF — separate files or combined — optionally with the rubric grade and grammar/vocabulary analysis attached.
- **Calendar:** due dates export as `.ics` so they land in a shared calendar.

### Document analysis

When a graded submission has an essay attachment, an **Analyse Document** button appears in the grading interface. It runs the built-in NLP pipeline (no AI):

- **Vocabulary highlighting** — target vocabulary items highlighted inline
- **Grammar flagging** — common errors flagged with suggestions
- **Comment bank insertion** — detected vocabulary items added to the bank in one click
- **Writing statistics** — word and sentence counts, average sentence length and its variance, transition words by type, Flesch-Kincaid grade and Reading Ease
- **Grammar range** — constructions used (tenses, passive, relative clauses, conditionals…) banded by CEFR-J level, with the typical and highest level reached. This needs the English UD parser model, which is **not bundled** (it is CC BY-NC-SA, non-commercial): self-hosters download it once into `public/models/` (see the README there); without it the panel stays hidden. With the model present, more rubric-linked grammar structures are checked automatically.

Results persist with the grade. Everything runs in the browser and is rule-based; treat the grammar range as an indicator, not a grade.

### Writing trends

On a student's profile (Overview tab) and on the Statistics page for a class, each rubric criterion is followed across the student's graded, handed-in essays, and criteria that are persistently weak (last three essays all at or below 60%) or declining are flagged.

---

## Self-Assessment & Peer Review

- **Self-assessment:** share a link/QR code with students. They score themselves against the rubric criteria (CEFR Can-Do statements); their self-scores appear alongside the teacher's.
- **Peer review:** students review each other's work using the rubric; peer scores are stored separately and visible to the teacher.
- **Peer review analytics:** from a rubric → Compare/Peer Review → Analytics (`/peer-analytics/:rubricId`) — consistency scoring (mean absolute deviation of peer scores vs. the teacher's baseline), per-reviewer leniency bias, a comment-frequency heatmap, and round-over-round trends.

---

## Speaking Sessions

**Access:** Assessments → Rubrics → open a rubric → Grade → Speaking (or directly from a graded submission)

Structured oral assessment with six pre-built dimensions aligned to Dutch VO CEFR targets (VMBO-BB through VWO). Audio (and, with cloud sync, video) recordings can be attached and play back from the student's portfolio. A **Graded/Practice toggle** lets a student record an ungraded, retakeable attempt before the graded one — kept as a separate record.

---

## CEFR & Language Assessment

**Access:** Students → CEFR Overview (whole class) · a student's profile → CEFR

- **CEFR overview:** per-student and whole-class proficiency across Reading, Writing, Speaking, and Listening. A track/year **expected-range band** (per-track, per-school-year Dutch curriculum benchmarks) shows a student's level as ahead, on track, or behind for their specific class year and VO track.
- **Standard mastery targets:** set an expected mastery percentage for a linked standard (CCSS, NGSS, Dutch kerndoelen, or custom) per school year/VO track from **Settings → Teaching**; surfaces the same ahead/on-track/behind status on learning-goal views.
- **Learning paths & interventions:** rule-based (no AI) rubric recommendations for CEFR skills where a student trails the class average, plus flags for three or more consecutive low scores on the same criterion or skill — from each student's profile. A separate **Grammar practice** section suggests a matching flashcard deck and practice test after repeated low scores on grammar-linked items.
- **Grammar Mastery Profile:** one row per grammar item merging evidence from test accuracy, flashcard spaced-repetition progress, and rubric criteria linked to that grammar point.
- **Placement testing:** author a placement test (Test Builder → Mode: Placement) with multistage, staircase, or generator engines — see [Tests & Practice](Tests-and-Practice).

![Whole-class CEFR overview grid](images/cefr-overview.png)

*Whole-class CEFR overview grid.*

![Per-student CEFR detail with track/year band](images/student-cefr-detail.png)

*Per-student CEFR detail with track/year band.*

![Student learning path with recommendations](images/learning-path.png)

*Student learning path with recommendations.*

---

## Vocabulary Profiling Dashboard

**Access:** Students → Vocabulary

Aggregates document-analysis data across a class or student into **CEFR-banded vocabulary distribution charts** (A1 → C2 stacked bars), backed by a bundled, validated 64k-word CEFR index, plus an estimated CEFR **reading level** and **academic vocabulary** coverage against the AWL (Coxhead) and NAWL. Export the filtered word list to CSV. All matching is rule-based and offline.

**Text screening** (*Is this text right for my class?*): paste a text or upload a PDF, Word, plain-text or image file to see its estimated CEFR level, which words sit above the class's target level, and seed a pre-teaching flashcard deck from them. Definitions come from a bundled WordNet pack first; only words it can't answer go to the free Dictionary API, and optional translations to MyMemory (no key; only the word is sent).

---

## Statistics & Analytics

**Access:** Insights → Statistics

### Overview

- Class average, median, highest, and lowest scores (raw points or percentage depending on the scoring mode).
- A **Custom Views** gallery offers curated chart combinations you can show/hide and recolour, each exportable as PNG.

### Charts

| Chart | What it shows |
|---|---|
| Score histogram | Distribution of grades across the class |
| Criterion heatmap | Which criteria students perform best and worst on |
| Criterion radar | Per-criterion performance on a radar/spider chart |
| CEFR progress | How many students are at each CEFR level |
| Class trend | Average score over time across grading sessions |
| Learning goal chart | Aggregate attainment per learning goal |
| Placement progress | Estimated CEFR level across placement attempts (Elo-scaled, student view) |

All charts update in real time as grading data changes.

![Statistics dashboard with class average card and charts](images/statistics-dashboard.png)

*Statistics: class average card and charts.*

### Multi-class comparison

The **Compare** view lets you select up to 4 classes on the same rubric: grouped average bars, a per-criterion gap chart, and a multi-class trend line. A collapsible **Insights** panel flags a struggling class (<55% avg), a weak criterion (≥15 pp below the class average), or the largest inter-class divergence (≥20 pp gap). Track (VMBO/HAVO/VWO) and school-year dropdowns filter the class selector.

![Multi-class Compare view with insights panel](images/statistics-compare.png)

*Multi-class Compare view with insights panel.*

---

## Activity Dashboard

**Access:** Insights → Activity Dashboard

A single grid tracking what's been assigned and submitted across a whole cohort:

- Rows grouped by activity type (Rubrics / Tests / Essays); columns are classes, filtered by school year and track.
- Each cell shows a `submitted/total` count badge.
- Act directly from the grid: link/unlink a rubric to a class, bulk-assign an essay to everyone not yet enrolled, assign ungraded students to a colleague, or jump into a test's builder. Rows can be drag-reordered (per teacher, persists).

![Activity Dashboard grid](images/activity-dashboard.png)

*Activity Dashboard grid.*

---

## Messages & Notification Center

**Access:** Students → Messages (inbox) · Topbar bell → Notifications

- **Messages:** portal-authenticated students can ask a question about a rubric grade, test, essay, or anything else; teachers reply from the Messages inbox or start threads themselves. Requires Supabase.
- **Notification Center:** the bell shows overdue grading, unread messages, and pending moderation reviews; `/notifications` has the full, filterable history. Dismissing an overdue-grading or moderation item snoozes it and syncs across devices; unread messages can only be cleared by reading them.
- **Email digests:** each of the three categories has its own opt-in nightly digest (**Settings → Administration → Email Digest**, self-hosted deployments only — needs the server-side digest job and SMTP).

![Messages inbox with a student thread](images/messages-inbox.png)

*Messages inbox with a student thread.*

![Notification Center with the three categories](images/notification-center.png)

*Notification Center with the three categories.*

---

## Export

**Access:** Insights → Export (or from within a graded rubric)

| Format | Content |
|---|---|
| **PDF** | Formatted student report with rubric grid, scores, and feedback — one student or the whole class (printed through the browser's *Save as PDF*) |
| **Period report / report card** | One DOCX per student for a date range; the report card adds toggleable sections (rubric grades, standards coverage, learning goals, CEFR overview, test summary) and a grade-trend chart, and can batch-export a file per student |
| **Word (.docx)** | Raw rubric data; or upload a custom `.docx` template with mail-merge fields for a branded report |
| **CSV** | Flat table of scores per student per criterion, for Excel or a gradebook; test results add points, max points, grade and status |
| **Markdown** | Essay content export (separate or combined files) |
| **JSON backup** | Full export of all app data (rubrics, students, grades, comments, settings) |
| **Gradebook presets** | Magister / SOMtoday column formats |
| **Calendar** | Essay and test due dates as `.ics` |

**Word mail-merge templates:** upload a `.docx` with placeholders like `{{studentName}}`, `{{totalScore}}`, `{{criterion_1}}`; the engine fills them per student. A sample template is at `public/sample-template.docx`. **Style templates** can also set heading/body fonts and colours for essay and period-report exports.

**Printing directly:** **Print Rubric** triggers `window.print()` — a `@media print` stylesheet hides chrome, enforces page-break rules, and applies portrait/landscape from the rubric's format setting.

![Export page with format selection](images/export-page.png)

*The Export page with format selection.*

---

## Supabase Sync

**Access:** Settings → Administration → Database → Connect & Sync

An optional backend that mirrors your data to Supabase (PostgreSQL + Storage + Auth). Enables:

- Syncing rubrics, students, and grades across devices
- Sharing rubrics/classes with colleagues (viewer or editor) plus the Marketplace and department sharing
- The **student portal** (self-assessment, essays, tests, flashcards, messaging)
- Storing attachments and templates in Supabase Storage, removing the localStorage size limit for files

The app continues to work offline (with reduced capabilities) when Supabase is configured. See [Supabase Sync](Supabase-Sync) for full setup.

---

## Privacy Page

**Access:** Sidebar → Privacy (shield icon) or `/privacy`

An in-app GDPR/AVG page covering all data categories and where they're stored, the legal basis for processing student data, and rights (erasure, portability), plus contact info for the Dutch supervisory authority (Autoriteit Persoonsgegevens).

![The in-app privacy page](images/privacy-page.png)

*The in-app /privacy page.*

---

## Backup & Restore

**Access:** Settings → Teaching (export backup, teachers) · Settings → Administration (export and import, admins)

- **Export backup:** downloads `rubric-maker-backup.json` containing all rubrics, students, grades, comment bank, question bank, and settings.
- **Import backup:** upload a previously exported JSON file to restore (this **overwrites** existing data — export first; a preview modal shows a summary of the file, including which settings would change, before applying).
- Running your own server? Server-side backups are covered in [HestiaCP Maintenance](HestiaCP-Maintenance).

---

## Themes & Appearance

**Access:** Settings → General

### Theme bundles

One-click bundles that set accent color, UI font, and export styling together (single atomic update; overriding the accent afterwards clears the bundle):

| Bundle | Accent | UI font | Export style |
|---|---|---|---|
| **Academy** | Blue | Inter | Calibri, blue headers |
| **Nature** | Green | Nunito | Calibri, green headers |
| **Midnight** | Indigo | Source Sans 3 | Calibri |
| **Warm** | Orange | Lato | Calibri, orange headers |
| **Slate** | Teal | Roboto | Calibri, teal headers |
| **Rose** | Rose | Inter | Calibri, rose headers |

![Theme bundle picker](images/settings-theme-bundles.png)

*Theme bundle picker.*

### Tonal accent scale

The active accent generates a full tonal scale (`--accent-50` … `--accent-900`) via CSS `color-mix()`, driving hovers, badges, charts, and borders consistently in light and dark mode.

### Export fonts & reading mode

Five decorative fonts (Playfair Display, Oswald, Bebas Neue, Special Elite, Courier Prime) are available for PDF/DOCX exports via the rubric's **Format** tab, with a live preview. All fonts are bundled with the app, so no page or print calls out to Google Fonts. A **dyslexia-friendly reading mode** and light/dark themes round out the appearance options.

**Language:** English, Dutch, French, German or Spanish, or **Automatic** to follow the browser language. Students have the same picker in the portal header.

![Settings → General with language, theme, and Cambridge labels](images/settings-general.png)

*Settings → General (language, theme, Cambridge labels).*

---

## PWA & Offline

Rubric Maker is an installable **PWA**: open it in a browser, choose "Install app" (on iPhone/iPad: Share → *Add to Home Screen*), and it runs like a desktop app with an offline-capable service worker. While data loads, pages show page-shaped placeholders instead of a spinner. Without Supabase, everything still works from `localStorage` (single device); with Supabase, the service worker never caches API requests so a cached response can't mask a failed sync.

---

## Admin Dashboard

**Access:** Main menu → Admin (admin role required; Settings → Administration for admins too)

| Tab | What it does |
|---|---|
| **Users** | Manage user accounts and roles |
| **Schools** | School records used by the marketplace and department sharing |
| **Database** | Supabase connection, **Push local → database**, **Pull database → local**, sharing management |
| **Integrations** | Standards API key (Common Standards Project) with CORS setup instructions |
| **Data** | Search students and permanently delete or **anonymize** (scrub PII from) individual records |
| **Retention** | Data-retention configuration (see below) |
| **Audit** | Searchable, category-filterable log of role changes, deletions, grade saves, rubric edits, exports, and auth events, with CSV export (backed by the `audit_logs` table + `pg_cron` retention job) |
| **Archive** | Archived students can be **restored**, **anonymized** (PII scrubbed, aggregate grade history kept) or **erased permanently** (student and everything linked, from the device and the database; earlier backups are not affected). Also lists **Recently deleted grades** for restoring |

**Roles:** `teacher` (renamed from `user`), `admin`, and `student`, enforced via Supabase RLS. The last admin can't be demoted from the app; if no admin can sign in, an operator restores one in the database (see *Admin recovery* in `docs/SELF_HOSTING_OPS.md`).

**Sign-in options:** Google, Microsoft (personal or school account) and an emailed one-time code; admins choose which buttons appear via the `auth_providers` setting.

**Roster sync:** CSV upsert updates existing students by email on re-import; an optional "remove students not in this file" mode keeps a class roster in lockstep with a school's SIS export.

---

## Accessibility

Rubric Maker targets **WCAG 2.1 AAA** contrast where physically possible (button/large-text contrast uses the 4.5:1 bar; link/body text targets 7:1). `src/utils/contrastCheck.ts` audits every theme bundle, accent preset, and CEFR badge color in the unit tests.

- **Automated gate:** CI runs axe-core (WCAG 2.0/2.1/2.2 A + AA and best practices) against every route in light and dark mode and fails on new serious or critical violations; remaining known issues are tracked in a baseline file until fixed.
- **Keyboard:** full keyboard dragging in the Rubric Builder, a global `:focus-visible` outline, and a translated skip-to-content link.
- **Focus management:** modals trap focus and restore it to the triggering element on close.
- **Screen readers:** drag handles and proctoring flags carry translatable `aria-label`s, the page `lang` follows the chosen interface language, and English test/essay content is marked as English so it is read with the right voice.
- **Reading support:** a dyslexia-friendly display mode, **Read aloud** buttons on every piece of teacher feedback in the portal and on shared feedback links (browser voice, works offline), and a per-student read-aloud accommodation for tests.

---

## Help & Page Tours

- **"Tour this page"** — an interactive Joyride walkthrough is available on most major pages (Rubric Builder, Export, Statistics, Grading, Comparative Grading, Essays, Tests, Activity Dashboard, CEFR Overview, Speaking, Student Profile, Students, and more).
- **Contextual tooltips** — a hover/click help icon (`HelpPopover`) next to less-obvious controls, including the score modifier, the LWW sync indicator (Admin → Database), and proctoring flags on Test Results / Live Monitor.
- **In-app Docs page** — the sidebar question-mark icon opens the Docs page with a route map, glossary, and keyboard-shortcut reference.
- **Search** — `Ctrl/Cmd+K` (or the Topbar search icon) searches rubrics, tests, students, classes and essays at once. Narrow with `type:test`, `class:5A`, `year:jaar-3` or `track:havo`; typing a student's and a rubric's name together jumps straight to that grading page. The Topbar class selector sets an **active class** that the Dashboard, Students, Rubrics, Tests and Statistics pages follow. Students get their own search in the portal.
- All tour and tooltip text is translated across all 5 locales.

---

*Something missing or out of date? This wiki is verified against the `main` branch of the repository — check the [Contributing](Contributing) page for how to report issues.*
