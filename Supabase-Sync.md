# Supabase Sync (optional)

Rubric Maker works entirely without a backend — everything runs from browser `localStorage` (reduced capabilities). Connecting an optional **Supabase** instance upgrades the app to its full feature set:

- **Cross-device sync** — rubrics, students, grades, essays, tests, flashcards, and settings available on every device you sign in to.
- **Colleague sharing** — share a rubric or class with another teacher account (viewer or editor), plus the school Marketplace and department sharing.
- **Student portal** — self-assessment, essay submission, test-taking, flashcards, news flashes, and student→teacher messaging.
- **File storage offload** — attachments and templates live in Supabase Storage instead of base64 strings, removing the 5–10 MB browser limit for files.

> **Storage model (important):** when a Supabase connection is configured, **Supabase is the primary store**. `localStorage` is not a permanent duplicate — while connected, edits are pushed to Supabase, and `localStorage` only buffers edits made while offline (`isOffline()`), plus a pending-queue retry buffer (`rm_pending_sync`) for failed pushes. On reconnect the queue flushes; on startup a merged snapshot is cached locally as an offline-readiness copy. With **no** connection configured, `localStorage` is the sole, permanent store. (This "Supabase-primary, offline-capable" model replaced the older "offline-first" framing.)

---

## Architecture

```
Browser
  └── AppContext (reducer — writes localStorage only when isOffline())
        └── StorageSync singleton (background, async; loaded via lazyDb.ts)
              ├── SupabaseAdapter   — Supabase client wrapper (RLS, realtime, auth)
              ├── AttachmentSync    — file upload/download via Supabase Storage
              ├── EssayAdapter      — essay assignments & submissions
              ├── TestAdapter       — tests, results, placement sessions
              ├── RecordingSync / ScanSync — speaking recordings, handwriting scans
              └── FeedbackAudioSync — per-criterion voice-feedback audio in Storage
        └── Supabase Edge Functions — submissions, placement, notifications, digests, retention
```

Components never talk to Supabase directly. `StorageSync` subscribes to state changes, mirrors them to Supabase, hydrates `localStorage` from the DB on reconnect (full hydrate, or a partial refresh of just the changed collections via realtime), and handles the pending queue. The student-rubric collection is cached in IndexedDB rather than `localStorage` so it can't hit the browser quota.

---

## Option A — Local Supabase (development)

### Prerequisites

- [Supabase CLI](https://supabase.com/docs/guides/cli) installed
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) running

### Steps

```bash
npm run db:start        # or: supabase start
```

The CLI prints something like:

```
API URL:  http://127.0.0.1:54321
anon key: eyJhbGci...
Studio:   http://127.0.0.1:54323
```

In the app, go to **Settings → Administration → Database → Connect & Sync** and paste the URL and anon key. (Supabase Studio for browsing the database: http://127.0.0.1:54323.)

Alternatively, add them to `.env.local` to pre-fill the form automatically:

```env
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

> `.env.local` is gitignored. Never commit real credentials to the repository.

### Useful commands

```bash
npm run db:start      # start the local stack
npm run db:stop       # stop it
npm run db:reset      # drop everything and re-apply all migrations from scratch
npm run db:status     # print connection info/ports
```

---

## Option B — Cloud Supabase (production / shared)

> Self-hosting the backend instead? Use the official Supabase Docker stack or this repo's `docker-compose.yml`; see [Deployment](Deployment) → Docker and [HestiaCP Maintenance](HestiaCP-Maintenance) for applying migrations and edge functions there.

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) and create a new project.

> **Region:** choose **eu-central-1 (Frankfurt)** for AVG/GDPR compliance when serving EU users.

### 2. Run the database migrations

The **92 migration files** in `supabase/migrations/` set up the full schema, applied sequentially (`NNN_description.sql`, plus one CLI-generated timestamped file). Push them with the CLI:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push --include-all
```

Keep `--include-all` on every later push too: `20260617093844_delete_old_attachments_fn.sql` sorts after all the numbered files, so without it the CLI refuses newer numbered migrations as "older than the last remote version". Applying by hand in the SQL editor works as well: run `001` up to the highest number in order, then the timestamped file last.

Selected migrations (not exhaustive — see `supabase/migrations/` for the full sequential history):

| Migration | What it does |
|---|---|
| `001_initial_schema.sql` | Core tables: `rubrics`, `students`, `classes`, `student_rubrics`, `attachments`, … |
| `002_rls_policies.sql` | Row Level Security — users can only read/write their own rows |
| `003_storage_buckets.sql` | Storage buckets `attachments` + `export-templates` with RLS |
| `004_profile_trigger.sql` | Auto-creates a `profiles` row on new auth sign-up |
| `008_essay_tables.sql` | Essay assignments/submissions + `essays` storage bucket |
| `012_site_config.sql` | `site_config` table (school-level configuration) |
| `015_auto_student_role.sql` | Auto-assigns the `student` role to matching users |
| `016_schools_onboarding.sql` | `schools` table + onboarding flow |
| `033_tests_tables.sql` | Tests, student attempts, proctoring tables |
| `034_recordings_storage.sql` | Speaking-session `recordings` bucket |
| `037_rename_user_role_to_teacher.sql` | `user` role → `teacher` (roles: `admin`, `teacher`, `student`) |
| `038_audit_logs.sql` | `audit_logs` table backing Admin → Audit |
| `040_rubric_marketplace.sql` | Marketplace sharing model |
| `044_test_assignments.sql` | `test_assignments` (class assignments, due dates) |
| `048_nightly_backup.sql` | Nightly per-owner data dumps to the `backups` bucket |
| `050_messages.sql` | Student↔teacher messaging |
| `051_flashcards.sql` | Flashcard decks/assignments/reviews (FSRS state) |
| `056_test_multiple_attempts.sql` | Practice-mode retakes (`UNIQUE(assignment_id, attempt_number)`) |
| `057_news_flashes.sql` | News flashes + read receipts |
| `058_rubric_versions.sql` | Rubric version history moved to its own table |
| `059_scheduled_digest.sql` | `pg_cron`-driven email digest job |
| `061_question_bank.sql` | Question bank items |
| `063_placement_sessions.sql` | Adaptive placement runs |
| `066/067_notification_dismissals*.sql` | Cross-device notification dismissal state |
| `068_student_flashcard_decks.sql` | Student-created flashcard decks |
| `069_feedback_audio_storage.sql` | Per-criterion voice-feedback audio bucket |
| `074_scans_storage.sql` | Handwriting-scan `scans` bucket + `scan_metadata` (kept one academic year) |
| `083_role_repair_last_admin.sql` | Operators can repair roles; the last admin can't be demoted in the app |
| `084_erase_student.sql` | Admin → Archive → *Erase permanently* (student + all linked data and files) |
| `088_site_config_anon_providers.sql` | Logged-out visitors can read which sign-in providers to show |
| `089_client_logs_bounds.sql` | Row-size limits and 30-day `pg_cron` cleanup of `client_logs` |
| `091_monitoring_job_failures.sql` | `monitoring.failed_jobs()` for the Grafana job alerts |
| `2026…_delete_old_attachments_fn.sql` | Housekeeping function (timestamped, CLI-generated) |

### 3. Connect the app

In the app, go to **Settings → Administration → Database → Connect & Sync** and enter your project URL and anon key (found in **Project Settings → API** in the Supabase dashboard). The connection status indicator and sync controls live on the same panel (and in **Admin → Database**).

> 📷 **Screenshot needed — manual capture:** `images/settings-database-connected.png` — the database panel showing a connected instance. See [Manual Capture](Manual-Capture).

---

## Database schema

All tables follow the same pattern: `id` (text, primary key), `owner_id` (uuid, FK to `profiles`), and a `data` JSONB column holding the full entity — avoiding camelCase ↔ snake_case column mapping while keeping RLS policies simple.

| Table | Description |
|---|---|
| `profiles` | One row per auth user; auto-created by trigger. `role` is `admin`, `teacher` or `student` |
| `user_settings` / `user_templates` | Per-user settings and saved templates |
| `schools` / `school_members` | School records (onboarding, marketplace scoping) and membership |
| `site_config` | Site-level configuration |
| `rubrics` / `rubric_versions` / `rubric_shares` | Rubric definitions, version history, per-rubric sharing |
| `classes` / `class_members` | Class definitions; sharing with other teachers (`viewer`/`editor`) |
| `grading_tasks` / `comparative_matchups` | Co-grading task assignment; comparative-judgement pairs |
| `students` | Student records, linked to a class |
| `student_rubrics` | Graded rubrics + peer reviews (`is_peer_review`) |
| `attachments` | Attachment metadata; file in Storage |
| `self_assessments` / `speaking_sessions` / `analysis_results` | Student self-assessments, speaking sessions, document-analysis results |
| `recording_metadata` / `scan_metadata` | Metadata for recordings and handwriting scans; files in Storage |
| `comment_bank` / `comment_snippets` | Feedback snippets (snippets is the legacy table, kept non-destructively) |
| `question_bank_items` | Reusable test questions and section bundles |
| `export_templates` | Mail-merge/style template metadata; file in Storage |
| `grade_scales` | Custom grade scale definitions |
| `favorite_standards` | Saved CSP standard codes |
| `tests` / `student_tests` / `test_assignments` | Test definitions, attempts/results, class assignments |
| `essay_assignments` / `essay_submissions` | Essay workspace assignments and submissions |
| `essay_templates` / `essay_batch_assignments` / `essay_offline_submissions` | Essay templates, batch assignment, offline (paper) submissions |
| `flashcard_decks` / `flashcard_assignments` / `flashcard_reviews` | Decks (incl. student-owned), assignments, FSRS review state |
| `standard_mastery_targets` | Per-standard mastery targets |
| `marketplace_listings` / `marketplace_upvotes` | School Marketplace items and upvotes |
| `news_flashes` / `news_flash_reads` | Teacher articles + read receipts |
| `messages` | Student↔teacher threads |
| `document_comments` | Inline anchored comments on submissions |
| `placement_sessions` | Adaptive placement runs (mst/staircase/generator) |
| `notification_dismissals` | Cross-device dismissal state |
| `audit_logs` | Admin/grade/auth event log (Admin → Audit) |
| `client_logs` | Optional diagnostic log stream (stress-test windows) |

### Storage buckets

| Bucket | Contents |
|---|---|
| `attachments` | Grading attachments (DOCX, PDF, images) |
| `export-templates` | Mail-merge/style DOCX templates |
| `essays` | Essay submission files |
| `recordings` | Speaking-session audio recordings |
| `feedback-audio` | Per-criterion voice-feedback audio (kept out of `student_rubrics.data`) |
| `scans` | Scanned handwriting images (15 MB max, images only, kept one academic year) |
| `backups` | Nightly per-owner JSON data dumps |

Access is controlled by per-bucket storage policies: `attachments` and `export-templates` match the first path folder to `auth.uid()`, while `essays` is keyed on the assignment owner. Check each bucket's migration for the exact rules. Recordings also flow through `mediaStore.ts` (IndexedDB) locally and `RecordingSync.ts` for cloud sync.

### Edge functions

`supabase/functions/` (TypeScript for Deno) handles server-authoritative flows that need the service role or anonymous access:

| Function | Purpose |
|---|---|
| `get-essay-assignment` / `submit-essay` | Essay share-link flow; server-side word-count, expiry and duplicate checks |
| `get-test-assignment` / `submit-test` | Test share-link flow; server-side expiry/duplicate checks, placement replay, Elo item calibration |
| `get-feedback-audio-url` | Short-lived signed URL so a portal student can play their own voice feedback |
| `next-placement-question` | Server-authoritative adaptive placement (generator engine) |
| `notify-student-graded` / `notify-student-message` | Emails a student about a new grade or message (needs SMTP; no-op otherwise) |
| `scheduled-digest` | Nightly email digest (via `pg_cron`) |
| `set-student-password` | Student portal password management |
| `nightly-backup` | Per-owner data dumps to the `backups` bucket (schedule it yourself) |
| `delete-old-attachments` | Deletes attachments past the school's retention period and scans older than the academic year (schedule it yourself) |

Scoring, placement routing and seeded shuffling live in `supabase/functions/_shared/`, which the browser imports too, so the server validates exactly what the student's browser computed.

---

## Conflict resolution & sync strategy

The merge logic lives in `src/utils/syncMerge.ts` (with `syncDiff.ts`) and runs at startup sync, network-reconnect hydration, and after an in-page OTP sign-in.

### Last-write-wins (LWW)

Every collection with an edit/update action carries an `updatedAt` timestamp, set automatically on create/save: rubrics, graded rubrics, peer reviews, classes, students, grade scales, comment snippets, comment-bank items, self-assessments, speaking sessions, document analysis results, and more.

When the same record exists locally and remotely, the merge keeps **whichever copy has the later `updatedAt`** — the whole record is replaced, not merged field-by-field. If two devices edit different fields of the same rubric while offline, the device that reconnects last wins the whole record; the other device's concurrent edit to that record is discarded.

### Pending-queue protection

Local edits made while offline are queued in `rm_pending_sync` (localStorage) and flushed when the app comes back online. While a record has a queued (not-yet-flushed) write, the merge **always keeps the local copy**, regardless of timestamps — preventing reconnect-hydration from clobbering an edit that hasn't reached the server yet.

### Deletions

Remote state is the baseline for deletions: a record that exists locally but was deleted remotely (with no pending-queue entry protecting it) is dropped during the merge. A pending local delete is not "resurrected" by a stale remote copy.

### Limits

- **Record-level only** — concurrent edits to *different fields* of the same record are not merged; one edit wins entirely.
- **Clock-dependent** — LWW compares ISO timestamps from each device's local clock; significant clock skew could let an older edit win.
- **No conflict UI** — there is no notification when a concurrent edit was discarded by LWW. The sync indicator in the database panel reflects connection state; teachers working on the same record from multiple devices should know the most recently saved version wins silently.

---

## Authentication

| Stage | Mechanism |
|---|---|
| First connect | Anonymous session — no email required |
| Upgrade to named account | Sign in with Google, Microsoft (personal or Entra ID / school account) or an email one-time code |
| Sharing rubrics/classes | Both parties need a named (non-anonymous) account |
| Students | Portal-authenticated via a linked student record (role `student`); optional password set via the `set-student-password` edge function |

Anonymous sessions persist across browser restarts. Upgrading to a named account merges the anonymous data into the new user's account.

Which sign-in buttons appear is set by the `auth_providers` row in `public.site_config` (default: all four — `google`, `azure_personal`, `azure_ad`, `email`). Each listed provider must also be enabled under Authentication → Providers in Supabase. See *Login providers* in [SELF_HOSTING_OPS.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/SELF_HOSTING_OPS.md#login-providers).

---

## Sharing rubrics and classes

Once signed in with a named account:

1. Open a rubric or class in the app.
2. Go to **Share** and enter a colleague's email address.
3. Choose **Viewer** (read-only) or **Editor** access.
4. The colleague sees the shared item appear in their list on next sync.

Sharing is managed via the `class_members` table and RLS policies that grant read access to shared rows. The **Marketplace** (publish/clone/upvote items school-wide) and **department sharing** (live, read-only visibility for the whole school) build on the same school-scoped model.

---

## Migrating existing data to Supabase

1. Connect to Supabase (Settings → Administration → Database → Connect & Sync).
2. Use **Push local → database** (Admin → Database, or the same panel) to bulk-upload all localStorage data to Supabase.
3. **Pull database → local** does the reverse (e.g. after a long offline period or a fresh device).

---

## Environment variables

| Variable | Description | Required |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase project URL (e.g. `https://xyz.supabase.co` or `http://127.0.0.1:54321`) | No — can be entered in the UI |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key | No — can be entered in the UI |
| `VITE_STRESS_TEST_LOGGING` | Enables the `client_logs` diagnostic stream (build-time) | No |

Copy `.env.example` to `.env.local` and fill in the values; `.env.local` is never committed to version control. The same two Supabase variables are also the Docker build args in `docker-compose.yml`.

---

## Troubleshooting

### "Failed to connect" in Settings/Admin

- Check the URL starts with `https://` (cloud) or `http://127.0.0.1:54321` (local).
- Check the anon key is the full JWT string.
- For local: confirm `npm run db:start`/`supabase start` is running and Docker is up.

### Data not appearing after connect

Initial hydration runs automatically on connect/sign-in. If something looks stale, use **Pull database → local** in Admin → Database to force a full refresh.

### localStorage and Supabase out of sync

After a long offline period, Supabase may hold newer data than the local cache. Use **Pull database → local** to overwrite the local cache with the DB state, or **Push local → database** for the reverse.
