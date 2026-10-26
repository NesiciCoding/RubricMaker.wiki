# Deployment

Rubric Maker is a static single-page application (plus an optional Supabase backend). The front end can be hosted anywhere that serves static files; the backend can be cloud Supabase, the local Supabase CLI, or a self-hosted full-stack Docker deployment.

---

## Building for production

```bash
npm run build
```

This runs the TypeScript type-check and then Vite's production bundler. The output lands in `dist/`. Verify locally:

```bash
npm run preview
# Opens at http://localhost:4173
```

Environment variables that influence the build:

| Variable | Effect |
|---|---|
| `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` | Pre-fill the database connection form |
| `VITE_STRESS_TEST_LOGGING` | Enable the `client_logs` diagnostic stream |
| `ANALYZE` / `VITE_ANALYZE` | Emit `dist/stats.html` (bundle analysis) — off by default |

---

## GitHub Pages

The repository ships with GitHub Actions workflows:

- **`.github/workflows/ci.yml`** — runs on every push/PR (type-check, lint, format check, unit tests with coverage, sharded e2e, Supabase e2e, the axe accessibility gate, bundle-size check). When the push is to `main`, every check passed and app files changed, its **`deploy-pages`** job builds and publishes to GitHub Pages automatically (docs/CI-only pushes skip the deploy).
- **`.github/workflows/deploy.yml`** — a **manual** trigger ("Actions → Deploy static content to Pages → Run workflow") to deploy without waiting on CI.

**First-time setup:**

1. In the repository: **Settings → Pages**.
2. Under **Source**, select **GitHub Actions**.
3. Push any commit to `main` — CI builds, checks, and publishes.

Live URL for this project: [https://nesicicoding.github.io/RubricMaker/](https://nesicicoding.github.io/RubricMaker/). The current deployment appears in the repository's **Deployments** section.

> **Note:** the "offline mode" PWA service worker and `localStorage` work on GitHub Pages with no extra configuration.

---

## Docker (full self-hosted stack)

The recommended self-hosting path is a **full-stack Docker deployment**: PostgreSQL (Supabase flavour), GoTrue (auth), PostgREST, Supabase Storage, the web app behind nginx, and an optional Caddy reverse proxy for HTTPS — all from `docker-compose.yml`.

### Quick start (LAN / single machine, HTTP)

```bash
./scripts/generate-docker-secrets.sh   # creates .env from .env.docker.example with random secrets
# edit SITE_URL in .env if other machines need access (e.g. http://192.168.1.10:8080)
docker compose up -d --build
```

`docker compose` refuses to start until `POSTGRES_PASSWORD`, `JWT_SECRET`, `ANON_KEY`, `SERVICE_ROLE_KEY` and `JWT_JWKS` are set; the script fills only empty values, so it is safe to re-run.

Open **http://localhost:8080** (or your `SITE_URL`). The stack:

| Service | Role |
|---|---|
| `db` | PostgreSQL 15 (Supabase flavour) |
| `db_migrate` | Applies `supabase/migrations/` once the DB is healthy |
| `auth` | GoTrue (email OTP sign-in) |
| `rest` | PostgREST API |
| `storage` | Supabase Storage |
| `app` | The built front end on nginx (port 8080 → 80), proxying the services above. Starts only after `db_migrate` succeeded |
| `caddy` | Optional HTTPS reverse proxy (`--profile https` only) |

### Quick start (VPS / public server, HTTPS)

```bash
./scripts/generate-docker-secrets.sh
# In .env: DOMAIN=rubricmaker.school.nl  and  SITE_URL=https://rubricmaker.school.nl
# Configure SMTP_* so sign-in codes can be emailed
docker compose --profile https up -d --build
```

Caddy obtains a free Let's Encrypt certificate automatically. Firewall: open ports 80 and 443 (8080 can stay closed to the internet).

For updates, backups (`scripts/backup.sh`, encrypted off-site copies, restore drills) and recommended cron jobs on this stack, see [HestiaCP Maintenance](HestiaCP-Maintenance) (the compose-stack sections apply on any Linux host).

### Building the app container alone

If you only want the static app (e.g. connecting to a cloud Supabase instance):

```bash
docker build -t rubric-maker .
docker run -p 8080:80 rubric-maker
```

The Dockerfile is multi-stage: Node 20 Alpine builds (`npm ci` + `npm run build`), nginx Alpine serves `dist/` on port 80 with SPA routing (`try_files $uri $uri/ /index.html`) and gzip compression.

### Observability

A separate `docker-compose.observability.yml` adds monitoring/observability containers for the self-hosted stack. See `docs/OBSERVABILITY_DASHBOARDS.md` and `docs/OBSERVABILITY_HESTIACP.md` in the repository.

---

## VPS / self-hosted (non-Docker)

For a plain static deployment on an existing server, the `deploy/` folder ships ready-made web-server configs:

- `nginx-hestiacp.conf` / `apache-hestiacp.conf` — [HestiaCP](https://hestiacp.com) control panel
- `nginx-virtualmin.conf` / `apache-virtualmin.conf` — Virtualmin control panel

Step-by-step guides live in the repository's `docs/` folder:

- [SELF_HOSTING_OPS.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/SELF_HOSTING_OPS.md) — general self-hosting operations (backups via `scripts/backup.sh`, restore, cloud import/export)
- [HESTIACP_SETUP.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/HESTIACP_SETUP.md) — HestiaCP walkthrough
- [HestiaCP: updates & maintenance](HestiaCP-Maintenance) — updating the app and database, the ops scripts, and the recommended cron jobs on a HestiaCP VPS
- [VIRTUALMIN_SETUP.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/VIRTUALMIN_SETUP.md) — Virtualmin walkthrough
- [OBSERVABILITY_DASHBOARDS.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/OBSERVABILITY_DASHBOARDS.md) — monitoring dashboards
- [BRANCH_PROTECTION.md](https://github.com/NesiciCoding/RubricMaker/blob/main/docs/BRANCH_PROTECTION.md) — protecting the deployment branch

For HestiaCP, `ci.yml`'s `deploy-hestiacp` job deploys automatically after every green push to `main` that changed app files; `deploy-hestiacp.yml` is the manual version that skips CI. Secrets, ownership and updates are covered in [HestiaCP Maintenance](HestiaCP-Maintenance).

---

## Vercel

1. Import the repository in the Vercel dashboard.
2. Vercel auto-detects Vite; no extra configuration is needed.
3. Confirm and deploy.

Manual settings if Vercel doesn't auto-detect:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20 or later (CI uses 24) |

---

## Netlify

1. Connect the repository in the Netlify dashboard.
2. Build command `npm run build`, publish directory `dist`.
3. Deploy.

**SPA routing:** Rubric Maker uses hash-based routing, so no rewrite rule is strictly required on Netlify — deep links like `/#/rubrics` work out of the box. If you want clean (non-hash) URLs in the future, add a `_redirects` file to `public/` (it gets copied into the build output):

```
/* /index.html 200
```

> Note: this file is **not** currently shipped in the repository's `public/` folder — add it if/when you need clean URLs.

---

## SharePoint

The app can also be hosted in a SharePoint Document Library:

1. **Build:** `npm run build`.
2. **Rename the entry point:** in `dist/`, rename `index.html` → `index.aspx` (SharePoint serves `.aspx` as web pages; `.html` triggers a download dialog).
3. **Upload:** upload everything in `dist/` into a folder in a Document Library, preserving structure.
4. **Launch:** open `index.aspx`.

> **Standards integration on SharePoint:** if you use the Common Standards Project API, add your SharePoint domain to the **Allowed Origins** list in your CSP API key settings, otherwise the API request is blocked by CORS.

---

## Self-hosted file server (nginx / Apache)

Rubric Maker uses **hash-based routing** (React Router `createHashRouter`) — URLs look like `https://host/#/rubrics`. Because the route lives after the `#`, **deep links work on any static host without a rewrite rule**. The nginx/Apache fallback config below is therefore optional — include it if you'd like cleaner URL handling or plan to move off hash routing later.

**nginx example:**

```nginx
server {
    listen 80;
    root /var/www/rubricmaker;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Apache example (`.htaccess`):**

```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

---

## After deploying

1. Open the app and check the service worker registered (no console errors).
2. If you use Supabase: connect the instance (or bake `VITE_SUPABASE_URL`/`VITE_SUPABASE_ANON_KEY` into the build) and confirm a test sync.
3. Bookmark the **in-app Docs** page for your users — it mirrors this wiki's content inside the app.
