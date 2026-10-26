# Data & Privacy

## How data is stored

Rubric Maker has two storage modes:

- **Local mode (no Supabase):** all data lives in the browser's `localStorage` (plus IndexedDB for recordings). Nothing is transmitted to any external server. There is no telemetry, no analytics, and no accounts.
- **Connected mode (Supabase configured):** data is **mirrored to the configured Supabase instance**, which becomes the primary store. `localStorage` keeps an offline-readiness cache and buffers edits made while offline (including a pending-queue retry buffer). This is opt-in — you connect an instance yourself in **Settings → Administration → Database → Connect & Sync**.

Network requests at runtime (all opt-in):

- **Supabase** — only if you connect a Supabase instance.
- **Common Standards Project API** — only if you use the standards picker.
- **Free Dictionary API** (`api.dictionaryapi.dev`) and **MyMemory** translation (`api.mymemory.translated.net`) — only when you look up words in the vocabulary editor or seed a flashcard deck from a screened text, and only for words the bundled offline WordNet pack can't answer. Only the word itself is sent; no key or account is involved.

---

## What is stored

| Data category | Description | Contains PII? |
|---|---|---|
| Rubrics (+ version history) | Rubric definitions (criteria, levels, scoring mode) | No |
| Students | Names, email addresses, class assignments, cohort fields | Yes |
| Graded rubrics | Scores and feedback per student per rubric | Yes (linked to student) |
| Comment bank / question bank | Reusable feedback snippets and test questions | No |
| Attachments | Uploaded student work (PDF, DOCX, images) | Potentially |
| Essay submissions | Student essay text submitted via share code | Yes |
| Peer reviews / self-assessments | Peer scores/comments and student self-scores | Yes |
| Speaking sessions + recordings | Session notes/scores; audio/video blobs (IndexedDB → optional cloud) | Yes |
| Handwriting scans | Photos of handwritten work plus OCR text (IndexedDB → optional `scans` bucket, kept one academic year) | Yes |
| Voice feedback audio | Per-criterion audio feedback (Storage when connected) | Yes |
| Tests & results | Test definitions, student responses, proctoring telemetry | Yes |
| Placement sessions | Adaptive test runs (level paths, Elo ratings) | Yes |
| Flashcards | Decks (incl. student-created), assignments, FSRS review state | Partially |
| News flashes + read receipts | Teacher articles; who has read what | Partially |
| Messages | Student↔teacher threads | Yes |
| Document comments | Inline anchored comments on submissions | Yes |
| Settings | Language, theme, Supabase connection, digests | No |
| CEFR / vocabulary data | Bundled reference lists; locally cached lookups | No |
| Standards favourites | Saved standard codes and titles | No |
| Audit log (Supabase only) | Role changes, deletions, grade saves, exports, auth events — admin-only | Yes (actor identity) |
| Client logs (optional) | Diagnostic log stream during stress-test windows | Potentially |

---

## localStorage limits

Browsers impose a limit of roughly **5–10 MB** per origin on `localStorage`. Attachments stored as base64 strings are the biggest consumers (a 1 MB PDF becomes ~1.3 MB after base64 encoding). The app displays a warning when storage is running low.

If you hit the limit:
1. Export a backup from **Settings → Teaching → Export backup** (admins: **Settings → Administration**, which also has import).
2. Remove attachments from old or completed grading sessions (Library → Attachments).

With Supabase connected, attachments and templates move to **Supabase Storage**, removing the localStorage limit for files entirely.

---

## Backup and restore

Regular backups are strongly recommended, especially on shared or managed devices where browser storage can be cleared by IT policy, browser updates, or a cache wipe.

**Export a backup:** Settings → Teaching → **Export backup** (teachers and admins) — downloads `rubric-maker-backup.json`. Admins have the same flow plus import under **Settings → Administration**.

**Restore from backup:** Settings → Administration → **Import backup** → select the JSON file. A preview modal shows a summary, including which settings would change, before applying. **All existing data is replaced** — export a backup first.

These JSON backups are per-user and app-level. For a self-hosted server (database + uploaded files, encrypted off-site copies, restore drills) see [HestiaCP Maintenance](HestiaCP-Maintenance) → Backups.

The JSON file is human-readable and can be opened in any text editor.

---

## Transferring data between devices

- **Local mode:** export a backup on the source device, import it on the target device.
- **Connected mode:** sign in to the same Supabase account on a second device and data is pulled automatically — no manual export/import needed.

---

## GDPR / AVG considerations

Because student data (names, emails, submitted work) may be stored in `localStorage` and/or Supabase, the institution running the application is the **data controller**.

**Local-only mode:**
- Data never leaves the device unless the operator exports a backup.
- Ensure the device is secured (password-protected, full-disk encryption).

**Supabase connected:**
- For EU institutions, use the **eu-central-1 (Frankfurt)** Supabase region to keep data within the EU.
- A self-hosted Supabase instance on school infrastructure (see [Deployment](Deployment) → Docker) gives maximum control.
- Document the Supabase instance as a sub-processor in your school's data-processing register.
- `pg_cron` jobs purge audit-log entries by category — admin actions after 3 years, grade events after 1 year, export/auth events after 1 month — anonymise students past their retention date, and delete diagnostic `client_logs` after 30 days. Attachments past the school's retention period and scans older than the current academic year are swept by the `delete-old-attachments` job (Supabase function or `scripts/delete-old-attachments.sh`). Where the `nightly-backup` function is scheduled, per-owner JSON snapshots (7 per user) go to the `backups` bucket.
- Students can be archived, then **anonymized** (scrubs PII, keeps aggregate grade history) or **erased permanently** (deletes the student and everything linked — grades incl. other teachers', voice feedback, essays, test answers, messages, attachments, scans, recordings) from Admin → Archive. A student's own sign-in account is separate: delete it under Authentication → Users in Supabase.
- **Backups are not touched by an erasure.** Erased data disappears from rotated backups only once those backups age out (7 nightly snapshots; `LOCAL_KEEP` / `OFFSITE_KEEP` for server backups). Record that period in your retention documentation, and don't restore an old backup over erased students without erasing them again.

**General guidance:**
- At the end of an assessment cycle, export a backup and clear browser site data to remove student records from the device.
- Attachments (student work) may contain sensitive information — treat exported backup files with the same care as physical student records.
- The app includes an in-app **Privacy page** (`/privacy`, sidebar shield icon) documenting all data categories, legal basis, and student rights (erasure, portability) in English and Dutch.

For the full data inventory and GDPR article references, see [PRIVACY.md](https://github.com/NesiciCoding/RubricMaker/blob/main/PRIVACY.md) in the repository.

---

## Clearing all data

To remove all application data from the browser:

1. Open the browser's developer tools (F12).
2. Go to **Application → Storage → localStorage** (and **IndexedDB**, which holds recordings, scans and the cached grade snapshot).
3. Select the Rubric Maker origin and click **Clear**.

Or use the browser's **Clear site data** option under Site settings. This is irreversible — export a backup first if you want to keep the data. Note: clearing browser data does **not** delete data from a connected Supabase instance — that's a separate delete (Admin → Archive / Data, or the Supabase dashboard).
