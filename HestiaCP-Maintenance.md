# HestiaCP VPS: updates & maintenance

This page covers **day-two operations** for a self-hosted Rubric Maker on a VPS managed by [HestiaCP](https://hestiacp.com): updating the app and the database, the ops scripts that ship in `scripts/`, how to set them up, and which scheduled jobs (cron) are worth running.

For the **first-time install** see [Deployment](Deployment) and the repository guides [HESTIACP_SETUP.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/HESTIACP_SETUP.md) (front end) and [SELF_HOSTING_OPS.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/SELF_HOSTING_OPS.md) (the full operations reference this page summarises).

---

## 1. Know which stack you run

The scripts are not interchangeable: some target the repository's own `docker-compose.yml`, others the **official Supabase self-hosted Docker stack**. Work out which one you have first.

| Layout | Front end | Backend | How to tell |
|---|---|---|---|
| **A. Front end only** | HestiaCP web domain (`/home/<user>/web/<domain>/public_html/`) | Supabase Cloud, or none (offline mode) | No Supabase containers on the server |
| **B. HestiaCP + official Supabase stack** (the production setup) | HestiaCP web domain | Official Supabase Docker stack, e.g. in `/opt/supabase/docker` | `docker ps` shows `supabase-db`, `supabase-kong`, `supabase-edge-functions`… |
| **C. Repository compose stack** | The `app` container (nginx), optionally behind HestiaCP's proxy | This repo's `docker-compose.yml` | `docker ps` shows `rubricmaker-db-1`, `rubricmaker-app-1`… |

### Which script works where

| Script | A | B (official stack) | C (repo compose) | Purpose |
|---|:-:|:-:|:-:|---|
| `scripts/deploy.example.sh` → `deploy.sh` | ✅ | ✅ | — | Build locally and rsync `dist/` to the HestiaCP web root |
| `scripts/audit-live-stack.sh` | — | ✅ | — | Read-only health and hardening check |
| `scripts/stack-drift.py` | — | ✅ | — | Which migrations / edge functions are pending; applies migrations |
| `scripts/deploy-edge-functions.sh` | — | ✅ | — | Copy edge functions into `volumes/functions/` and restart the runtime |
| `scripts/backup.sh` / `restore.sh` | — | ❌ ([#931](https://github.com/NesiciCoding/RubricMaker/issues/931)) | ✅ | Database + uploads backup and restore |
| `scripts/scheduled-backup.sh` | — | ❌ ([#931](https://github.com/NesiciCoding/RubricMaker/issues/931)) | ✅ | Nightly backup → encrypted off-site copy → prune → heartbeat |
| `scripts/offsite-backup.sh` | — | ❌ ([#931](https://github.com/NesiciCoding/RubricMaker/issues/931)) | ✅ | Push / list / pull encrypted off-site copies (rclone, S3-compatible) |
| `scripts/restore-drill.sh` | — | ❌ ([#931](https://github.com/NesiciCoding/RubricMaker/issues/931)) | ✅ | Monthly proof that the newest backup restores |
| `scripts/delete-old-attachments.sh` | — | ❌ (use the edge function, §5.2) | ✅ | Retention sweep of old attachments and scans |
| `scripts/generate-docker-secrets.sh` | — | — | ✅ | Fill empty secrets in `.env` on first setup |
| `scripts/export-cloud.sh` / `import-cloud.sh` | — | — | ✅ | One-off move from Supabase Cloud to the compose stack |

> ⚠️ **Official stack (B) and backups:** `backup.sh` and everything built on it expects the repo compose's named volume `<project>_storage-data` and the `public._migrations` table. The official stack keeps uploads in a bind mount (`volumes/storage`), so `backup.sh` stops with *"uploads volume … does not exist"*. Until [#931](https://github.com/NesiciCoding/RubricMaker/issues/931) lands, use the stopgap in §6.2. HestiaCP's own nightly `v-backup-users` backs up web, mail and panel databases only, **not** Docker volumes.

Scripts not listed are developer/CI tooling (`edge-fix.sh` repairs a *local* `supabase start` edge runtime, `loadtest*.sh` is for a staging VM, `generate-bootstrap.sh` regenerates `supabase/bootstrap.sql`). Don't run them on production.

---

## 2. One-time: put an ops checkout on the server

The server-side scripts run from a checkout of this repository. Keep it in a permanent place (not `/tmp`, which is cleared on reboot) so cron jobs can use it:

```bash
sudo git clone --depth 1 https://github.com/NesiciCoding/RubricMaker /opt/rubricmaker-ops
```

Refresh it before every update (and let the weekly audit job in §7 do the same):

```bash
sudo git -C /opt/rubricmaker-ops pull --ff-only
```

On layout **C** the stack itself already runs from a checkout (e.g. `/opt/rubricmaker`); run the scripts from that project root instead.

Requirements on the host: Docker with Compose v2 (`docker compose`, or the older `docker-compose`), `python3` (for `stack-drift.py`), `curl`, `git`. The off-site scripts run rclone from a pinned container image, so nothing else needs installing.

---

## 3. Updating the front end

The front end is static files; updating it means rebuilding and replacing the web root.

### 3.1 Automatic (recommended)

Every push to `main` runs `ci.yml`. When **all** checks pass and the push changed app files, its `deploy-hestiacp` job builds and rsyncs `dist/` plus `deploy/.htaccess` to `/home/rubricmaker/web/<VPS_DOMAIN>/public_html/`. To deploy without waiting on CI, run **Actions → Deploy to HestiaCP VPS → Run workflow** (`deploy-hestiacp.yml`, manual only).

Both run in the `production` GitHub environment and need these secrets (**Settings → Secrets and variables → Actions**):

| Secret | Value |
|---|---|
| `VPS_HOST` | Server IP or hostname |
| `VPS_DOMAIN` | e.g. `rubricmaker.school.nl` |
| `VPS_SSH_KEY` | Private key of a dedicated deploy key pair (public half in `/root/.ssh/authorized_keys`) |
| `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | Optional: pre-fill the database connection |
| `SUPABASE_PUBLIC_URL` | Optional: public URL of the Supabase API |

The workflow connects as `root` and rsyncs with `--chown=rubricmaker:rubricmaker`. Without that, the files would be owned by uid 1001 (`hestiamail` on a HestiaCP box), which can make a HestiaCP domain rebuild drop its skeleton `index.html` back into the web root. If your HestiaCP user is not `rubricmaker`, change the paths and `--chown` in both workflows. Add required reviewers to the `production` environment if you want to approve each deploy.

### 3.2 Manual, from a laptop

```bash
cp scripts/deploy.example.sh deploy.sh     # deploy.sh is git-ignored
chmod +x deploy.sh
# edit DOMAIN, VPS_USER, VPS_HOST (and SSH_KEY); keep the HestiaCP REMOTE_PATH line
git pull origin main
./deploy.sh
```

It loads `VITE_*` values from `.env`, runs `npm run build`, rsyncs `dist/` with `--delete`, and uploads `deploy/.htaccess`.

### 3.3 After a front-end update

- Open the site and check the browser console for 404s on `.js`/`.css`.
- Asset names are content-hashed and `.htaccess` sends `no-cache` for HTML, so users get the new version on their next load; the PWA may need one extra reload.
- If you changed the web-server snippets in `deploy/`, copy them again to `/home/rubricmaker/conf/web/<domain>/nginx.ssl.conf_after` (or `apache2.conf_after`) and run `v-rebuild-web-domain rubricmaker <domain>`. Never edit HestiaCP's generated `nginx.conf`/`apache2.conf`: the panel overwrites them.

---

## 4. Updating the backend

Always **back up first** (§6). Then apply database migrations **before** new edge-function code, because new function code can depend on new schema.

### 4.1 Official Supabase stack (layout B)

```bash
sudo git -C /opt/rubricmaker-ops pull --ff-only

# 1. What is pending? (read-only, exit 1 = something pending or drifting)
sudo python3 /opt/rubricmaker-ops/scripts/stack-drift.py check

# 2. Apply pending migrations, each in its own transaction; stops at the first failure
sudo python3 /opt/rubricmaker-ops/scripts/stack-drift.py apply

# 3. Refresh the edge functions (shows a diff and asks first; backs up volumes/functions)
sudo bash /opt/rubricmaker-ops/scripts/deploy-edge-functions.sh

# 4. Verify
sudo bash /opt/rubricmaker-ops/scripts/audit-live-stack.sh \
    --app-url https://rubricmaker.school.nl --api-url https://supabase.school.nl \
    --repo-dir /opt/rubricmaker-ops
```

**First time only — baseline.** The official stack keeps no record of which migration files ran, so `check` infers each one's status from the live catalog (applied / missing / partial / unknown). Once everything that should be applied shows as applied, record it so later runs are exact:

```bash
sudo python3 /opt/rubricmaker-ops/scripts/stack-drift.py baseline
```

This creates `public._migrations` (the table `docker/migrate.sh` uses). It refuses while an earlier migration looks missing or partial; inspect that one by hand and pass `--accept <file>` only if it is in fact applied.

Notes:

- The Supabase directory is detected from the `supabase-db` container's compose labels; pass `--supabase-dir /opt/supabase/docker` if detection fails.
- `deploy-edge-functions.sh` refuses while migrations are pending (`--force` overrides), keeps the newest five `volumes/functions.bak-<timestamp>` copies, leaves the stack's own `main` router alone, and after restarting sends an `OPTIONS` request to each function via `127.0.0.1:8000`. If a function fails to boot it prints the command that restores the backup.
- `stack-drift.py check` also lists environment variables the functions read but the edge-runtime container lacks (e.g. heartbeat URLs, §8).

**Upgrading the Supabase images themselves** (postgres, auth, rest, storage, kong…) follows Supabase's own self-hosting instructions: bump one component at a time, read the [Supabase release notes](https://github.com/supabase/supabase/releases) for breaking changes, then run `docker compose pull && docker compose up -d` in the Supabase directory. Re-run the audit afterwards.

### 4.2 Repository compose stack (layout C)

```bash
cd /opt/rubricmaker
./scripts/backup.sh
git pull --ff-only
docker compose up -d --build db_migrate && docker compose logs db_migrate
docker compose up -d --build        # add --profile https if you use Caddy
```

`app` (the only container with a published port) starts only after `db_migrate` succeeds, so nobody can use a half-migrated database. If a migration fails, `app` stays down: fix the cause and run `docker compose up -d` again.

---

## 5. Scheduled jobs inside the database (pg_cron)

Several retention and notification jobs run **inside Postgres** via `pg_cron`; you don't add them to the host crontab. The bundled Supabase Postgres image preloads `pg_cron` and `pg_net`. pg_cron times are **UTC**.

| Job | Schedule (UTC) | Added by | What it does |
|---|---|---|---|
| `anonymize-overdue-students` | 02:00 daily | `038_audit_logs.sql` | Anonymises students past their retention date |
| `audit-cleanup-admin` | 03:15 daily | `038_audit_logs.sql` | Deletes admin audit rows older than 3 years |
| `audit-cleanup-grade` | 03:20 daily | `038_audit_logs.sql` | Deletes grade audit rows older than 1 year |
| `audit-cleanup-export-auth` | 03:25 daily | `038_audit_logs.sql` | Deletes export/auth audit rows older than 1 month |
| `client-logs-cleanup` | 03:35 daily | `089_client_logs_bounds.sql` | Deletes `client_logs` rows older than 30 days |
| `teacher-email-digest` | 06:00 daily | `059_scheduled_digest.sql` | Calls the `scheduled-digest` edge function (needs §5.1) |

Check them (Studio SQL editor, or `docker exec -it -e PGHOST=127.0.0.1 supabase-db psql -U supabase_admin -d postgres`):

```sql
SELECT jobname, schedule, active FROM cron.job ORDER BY jobname;
SELECT jobid, status, return_message, start_time
FROM cron.job_run_details ORDER BY start_time DESC LIMIT 20;
```

The audit script warns about failed pg_cron runs in the last 24 hours.

### 5.1 One-time settings for jobs that call edge functions

Jobs that call an edge function through `pg_net` need the API URL and the service-role key as database settings (a shared migration can't contain them). Run once per deployment:

```sql
ALTER DATABASE postgres SET app.settings.project_url = 'https://supabase.school.nl';
ALTER DATABASE postgres SET app.settings.service_role_key = '<service-role-key>';
```

Until both are set, the HTTP calls fail silently; look for the job in `cron.job_run_details`.

### 5.2 Recommended extra jobs on the official stack

The official stack has an edge runtime, so the **retention sweep** and the **per-teacher JSON snapshot** can run as edge functions. No migration schedules these two; add them yourself after §5.1 (times are UTC):

```sql
-- Retention: attachments past the school's retention period, scans older than the academic year
SELECT cron.schedule('delete-old-attachments', '0 1 * * *', $$
  SELECT net.http_post(
    url := current_setting('app.settings.project_url', true) || '/functions/v1/delete-old-attachments',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true),
      'Content-Type', 'application/json'),
    body := '{}'::jsonb)
$$);

-- Per-teacher JSON snapshot into the private `backups` bucket (7 newest per user)
SELECT cron.schedule('nightly-backup', '45 0 * * *', $$
  SELECT net.http_post(
    url := current_setting('app.settings.project_url', true) || '/functions/v1/nightly-backup',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key', true),
      'Content-Type', 'application/json'),
    body := '{}'::jsonb)
$$);
```

Remove one with `SELECT cron.unschedule('nightly-backup');`. The `nightly-backup` snapshot holds rows only (no uploaded files) and lives in the same Storage on the same disk, so it is **not** a disaster-recovery backup on its own; see §6.

On layout **C** (repo compose, no edge runtime) run `scripts/delete-old-attachments.sh` from the host crontab instead (§7).

---

## 6. Backups

### 6.1 Repository compose stack (layout C): the supported path

Backups are `scripts/backup.sh` (data-only dump of `public`/`auth`/`storage` + uploads archive + checksums), shipped encrypted to an S3-compatible bucket at **another provider** by `scripts/offsite-backup.sh`, all wrapped by `scripts/scheduled-backup.sh`.

Set up once:

1. Create a bucket at a different provider (EU options: Hetzner Object Storage, Scaleway, OVHcloud, IONOS; endpoints are in `.env.backup.example`) and an API key scoped to that bucket.
2. Configure:

    ```bash
    cd /opt/rubricmaker
    cp .env.backup.example .env.backup && chmod 600 .env.backup
    openssl rand -base64 32        # → BACKUP_ENCRYPTION_PASSPHRASE
    ```

    Fill in `OFFSITE_S3_*`, the passphrase, `OFFSITE_KEEP` (default 30 off-site copies), `LOCAL_KEEP` (default 7 local copies) and the two heartbeat URLs.
3. **Store `BACKUP_ENCRYPTION_PASSPHRASE` away from the server** (the school's password manager or a sealed envelope). Without it no off-site copy can be decrypted.
4. Test by hand: `./scripts/scheduled-backup.sh`, then `./scripts/offsite-backup.sh list`, then `./scripts/restore-drill.sh`.
5. Add the cron lines from §7.

Restore: `./scripts/restore.sh backups/<stamp>` (or first `./scripts/offsite-backup.sh pull latest` on a new server), then `docker compose restart app`. The restore runs in one transaction and changes nothing if any statement fails.

Hardening: give the backup key **no delete permission**, set `OFFSITE_KEEP=0` and let bucket lifecycle rules expire old copies; enable object lock/versioning where the provider supports it. Then someone with root on the server can't wipe the off-site copies.

### 6.2 Official Supabase stack (layout B): stopgap until #931

Until the backup scripts support the official stack ([#931](https://github.com/NesiciCoding/RubricMaker/issues/931)), keep at least a nightly full dump plus the uploads directory. A minimal wrapper (adjust the paths), e.g. `/usr/local/sbin/rubricmaker-stopgap-backup`, `chmod 700`:

```bash
#!/bin/bash
# Stopgap until #931. Restore with pg_restore onto a fresh stack, not scripts/restore.sh.
set -euo pipefail
SUPABASE_DIR=/opt/supabase/docker
DEST=/root/rubricmaker-backups
KEEP_DAYS=14
OUT="$DEST/$(date +%Y%m%d_%H%M%S)"
umask 077
mkdir -p "$OUT"
docker exec -e PGHOST=127.0.0.1 supabase-db \
    pg_dump -U supabase_admin -Fc postgres > "$OUT/postgres.dump"
tar czf "$OUT/storage.tar.gz" -C "$SUPABASE_DIR/volumes" storage
cp "$SUPABASE_DIR/.env" "$OUT/supabase.env"     # JWT secret + keys: needed to restore sessions
(cd "$OUT" && sha256sum postgres.dump storage.tar.gz supabase.env > SHA256SUMS)
find "$DEST" -mindepth 1 -maxdepth 1 -type d -mtime +"$KEEP_DAYS" -exec rm -rf {} +
if [[ -n "${HEARTBEAT_URL:-}" ]]; then curl -fsS -m 10 --retry 3 -o /dev/null "$HEARTBEAT_URL"; fi
```

This still sits on the same disk: copy `$DEST` off the server too (your VPS provider's snapshot/backup service, or an rclone job to another provider), and test a restore onto a throwaway VM at least once. Once #931 is merged, switch to §6.1 and remove this wrapper.

### 6.3 Other safety nets

- **VPS snapshots** from the hosting provider: stop the database first (`docker compose stop db` in the stack directory) for a consistent snapshot, then start it again.
- **App JSON export** (Settings → Database): handy before a risky change; not a replacement for a database dump.
- **Retention:** erased students disappear from rotated backups only after the rotation period (`LOCAL_KEEP`, `OFFSITE_KEEP` or bucket lifecycle). Record that period in the school's retention documentation; see [Data & Privacy](Data-and-Privacy).

---

## 7. Recommended host cron jobs

Edit root's crontab with `sudo crontab -e`. Host cron uses the **server's local time zone** (`timedatectl`), while pg_cron (§5) uses UTC, so check that the windows don't overlap. Every line logs to a file and calls `logger` on failure, so a failed run also shows up in `journalctl -t <tag>` and in the observability stack.

```cron
# Paths: layout C stack in /opt/rubricmaker, ops checkout in /opt/rubricmaker-ops
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

# ── Layout C (repo compose) ───────────────────────────────────────────────────
# 02:00 nightly — retention sweep of old attachments and scans
0 2 * * *  cd /opt/rubricmaker && ./scripts/delete-old-attachments.sh >> /var/log/rubricmaker-cleanup.log 2>&1 || logger -t rubricmaker-cleanup 'attachment cleanup FAILED - see /var/log/rubricmaker-cleanup.log'
# 03:15 nightly — backup, encrypted off-site copy, prune, heartbeat
15 3 * * * cd /opt/rubricmaker && ./scripts/scheduled-backup.sh >> /var/log/rubricmaker-backup.log 2>&1 || logger -t rubricmaker-backup 'nightly backup FAILED - see /var/log/rubricmaker-backup.log'
# 04:30 on the 1st — restore drill of the newest off-site backup
30 4 1 * * cd /opt/rubricmaker && ./scripts/restore-drill.sh >> /var/log/rubricmaker-drill.log 2>&1 || logger -t rubricmaker-drill 'restore drill FAILED - see /var/log/rubricmaker-drill.log'

# ── Layout B (official Supabase stack) ────────────────────────────────────────
# 03:15 nightly — stopgap full dump until #931 (§6.2)
15 3 * * * /usr/local/sbin/rubricmaker-stopgap-backup >> /var/log/rubricmaker-backup.log 2>&1 || logger -t rubricmaker-backup 'stopgap backup FAILED - see /var/log/rubricmaker-backup.log'
# Mondays 07:00 — refresh the ops checkout, then the read-only audit (exit 1 = something FAILed)
0 7 * * 1  git -C /opt/rubricmaker-ops pull -q --ff-only && bash /opt/rubricmaker-ops/scripts/audit-live-stack.sh --app-url https://rubricmaker.school.nl --api-url https://supabase.school.nl --repo-dir /opt/rubricmaker-ops --backup-dir /root/rubricmaker-backups > /var/log/rubricmaker-audit.log 2>&1 || logger -t rubricmaker-audit 'live-stack audit reported FAIL - see /var/log/rubricmaker-audit.log'

# ── Both ──────────────────────────────────────────────────────────────────────
# Sundays 05:00 — remove dangling Docker images left behind by upgrades
0 5 * * 0  docker image prune -f >> /var/log/rubricmaker-docker-prune.log 2>&1
```

Keep only the block that matches your layout. Inside a crontab a literal `%` must be written as `\%`, which is why the date stamps live inside the scripts rather than on the cron line.

Don't add cron entries for the things that already schedule themselves:

| Already handled by | What |
|---|---|
| HestiaCP's own cron (`sudo crontab -l -u hestiaweb` on HestiaCP 1.7+, `-u admin` on older versions) | Let's Encrypt renewal, panel backups (`v-backup-users`), log rotation, stats |
| pg_cron (§5) | Anonymisation, audit-log and `client_logs` cleanup, email digest (+ the two jobs you added in §5.2) |
| CI (`ci.yml`) | Front-end deploys on every green push to `main` |

**OS and panel updates:** let Ubuntu/Debian install security updates with `unattended-upgrades` (`sudo apt install unattended-upgrades && sudo dpkg-reconfigure -plow unattended-upgrades`) rather than a cron `apt upgrade`. HestiaCP updates through its own APT repository; enable automatic updates under **Server settings → Updates**, or run `apt update && apt upgrade` during a quiet hour. Reboot when `/var/run/reboot-required` exists, outside school hours.

### Rotating the script logs

The `/var/log/rubricmaker-*.log` files grow forever unless rotated. Add `/etc/logrotate.d/rubricmaker`:

```
/var/log/rubricmaker-*.log {
    weekly
    rotate 12
    compress
    delaycompress
    missingok
    notifempty
}
```

Test it with `sudo logrotate --debug /etc/logrotate.d/rubricmaker`. Also cap Docker's own container logs in `/etc/docker/daemon.json` (`"log-driver": "json-file", "log-opts": {"max-size": "50m", "max-file": "5"}`) and restart Docker in a quiet hour.

---

## 8. Monitoring: heartbeats and uptime

A job that never runs produces no error. Each scheduled job pings a **dead-man's-switch URL** only after a clean run; create one check per job (Healthchecks.io, Better Stack, or a self-hosted Uptime Kuma push monitor) with its expected schedule. A missed ping is the alert.

| Job | Where to set the URL |
|---|---|
| `scripts/scheduled-backup.sh` | `BACKUP_HEARTBEAT_URL` in `.env.backup` |
| `scripts/restore-drill.sh` (monthly) | `RESTORE_DRILL_HEARTBEAT_URL` in `.env.backup` |
| `scripts/delete-old-attachments.sh` | `CLEANUP_HEARTBEAT_URL` in `.env` |
| Stopgap backup wrapper (§6.2) | `HEARTBEAT_URL` environment variable, e.g. on the cron line |
| `nightly-backup` edge function | `NIGHTLY_BACKUP_HEARTBEAT_URL` in the edge-runtime environment |
| `delete-old-attachments` edge function | `CLEANUP_HEARTBEAT_URL` in the edge-runtime environment |
| `scheduled-digest` edge function | `DIGEST_HEARTBEAT_URL` in the edge-runtime environment |

On the official stack, add the function variables to the `functions` service's `environment:` in the Supabase compose file and recreate it (`docker compose up -d functions`); `stack-drift.py check` reports variables the functions read but the container lacks.

Add an **external uptime check** too, because anything running on the server goes down with it: probe `https://<app domain>/` and `https://<api domain>/auth/v1/health`.

For log search, dashboards and alerting (disk filling up, exhausted Postgres connections, failed pg_cron jobs, 5xx bursts), deploy the optional observability stack: [OBSERVABILITY_HESTIACP.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/OBSERVABILITY_HESTIACP.md). It has its own update procedure (`docker compose -f docker-compose.observability.yml --env-file .env.observability pull && … up -d`).

---

## 9. Maintenance checklist

| When | Task |
|---|---|
| **Every update** | Back up → `stack-drift.py check` / `apply` → `deploy-edge-functions.sh` → audit (layout B), or `backup.sh` → `docker compose up -d --build` (layout C) |
| **Weekly** | Read the audit log (`/var/log/rubricmaker-audit.log`); glance at heartbeat dashboards; `df -h` and `docker system df` |
| **Monthly** | Restore drill passed (layout C cron, or a manual restore onto a test VM for layout B); review `cron.job_run_details` for failures; check `apt list --upgradable` |
| **Before each term / exam period** | Re-measure restore time (RTO); consider an extra midday backup run during exam weeks to shorten the RPO; confirm Let's Encrypt certificates are valid for > 30 days |
| **Yearly** | Rotate the GitHub deploy key and bucket API keys; renew fine-grained PATs used by CI; verify the encryption passphrase copy off the server still opens |

---

## 10. Troubleshooting

| Symptom | First steps |
|---|---|
| Default HestiaCP "Success!" page after a deploy | Files owned by the wrong user; redeploy with `--chown=<user>:<user>` and check `ls -la public_html` |
| 502 Bad Gateway on the app domain | Apache behind Nginx is down: `systemctl status apache2`, `ss -tlnp \| grep 8080` |
| `backup.sh`: *uploads volume … does not exist* | You're on the official stack (layout B); see §6.2. On layout C, check `COMPOSE_PROJECT_NAME` / `STORAGE_VOLUME` |
| `deploy-edge-functions.sh` refuses | Pending migrations; run `stack-drift.py apply` first |
| An edge function returns 503 after a deploy | Worker failed to boot; run the restore command the deploy script printed, then check `docker logs supabase-edge-functions` |
| Email digest or retention job does nothing | `app.settings.*` not set (§5.1); inspect `cron.job_run_details` |
| A heartbeat check keeps alerting | The job failed (see its log or `journalctl -t rubricmaker-*`) or the URL is not in the right environment |
| No admin can sign in | See *Admin recovery* in [SELF_HOSTING_OPS.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/SELF_HOSTING_OPS.md#admin-recovery) |

See also [Deployment](Deployment), [Supabase Sync](Supabase-Sync) and [FAQ](FAQ).
