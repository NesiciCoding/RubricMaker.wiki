# Installation

## Prerequisites

| Tool | Minimum version | Notes |
|---|---|---|
| [Node.js](https://nodejs.org) | **20.19** (22 LTS or newer recommended) | Vite 8 needs Node 20.19+ or 22.12+. CI uses Node 24 |
| npm | **10** | Bundled with Node 20+ — no separate install needed |
| Git | any | For cloning the repository |
| A modern browser | — | Chrome, Edge, Firefox, or Safari |
| [Supabase CLI](https://supabase.com/docs/guides/cli) | latest | Optional — only needed for local Supabase development |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | any | Optional — required by the Supabase CLI for local dev, or to run the production container |

> **Supabase is fully optional.** The app works identically without it. See [Supabase Sync](Supabase-Sync) for setup instructions.

---

## Step 1 — Clone the repository

```bash
git clone git@github.com:NesiciCoding/RubricMaker.git
cd RubricMaker
```

Or clone over HTTPS if you haven't set up SSH keys:

```bash
git clone https://github.com/NesiciCoding/RubricMaker.git
cd RubricMaker
```

---

## Step 2 — Install dependencies

```bash
npm install
```

This installs all runtime and development dependencies listed in `package.json`. The first run takes 1–2 minutes; subsequent runs are faster due to the npm cache.

---

## Step 2b — (Optional) Configure Supabase environment variables

> The Docker deployment uses its own env file — see [Deployment](Deployment) → Docker for `.env.docker.example`.

If you want the Supabase connection form in Settings to be pre-filled, copy the env template:

```bash
cp .env.example .env.local
```

Then open `.env.local` and fill in your Supabase URL and anon key. Leave it blank if you're not using Supabase — the app works fine without it.

---

## Step 3 — Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. The app loads instantly with hot-module replacement — edit a file and the browser updates without a full reload.

---

## Verifying the install

If the dev server starts and the app opens in the browser, you're good. To double-check the full toolchain:

```bash
npm run typecheck   # TypeScript type-check (no output = all good)
npm run lint        # ESLint
npm run format:check   # Prettier
npm run test        # Run the test suite
```

All should complete without errors on a clean install. `npm run check` runs all of them in one go.

---

## Troubleshooting

### `npm install` fails with peer dependency errors

Make sure you are on Node 20.19 or later (22 LTS recommended):

```bash
node --version   # should print v20.19.x, v22.12.x or higher
```

If you have multiple Node versions installed, use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm) to switch:

```bash
nvm use 22
# or
fnm use 22
```

### Port 5173 is already in use

Either stop the other process or start Vite on a different port:

```bash
npm run dev -- --port 5174
```

### Browser shows a blank page

Open the browser's developer console (F12). A missing module error usually means `npm install` didn't complete successfully — delete `node_modules/` and run it again:

```bash
rm -rf node_modules
npm install
```
