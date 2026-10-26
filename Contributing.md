# Contributing

Thank you for wanting to improve Rubric Maker. This page covers the workflow for contributing code, translations, and bug reports.

---

## Getting started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone git@github.com:<your-username>/RubricMaker.git
   cd RubricMaker
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/my-feature
   ```
5. Make your changes.
6. **Verify everything passes:**
   ```bash
   npm run check   # typecheck + lint + format check + unit tests
   npm run e2e     # optional but recommended if your change touches UI flows
   ```
7. **Push** your branch and open a pull request against `main`.

---

## Branch naming

Use a short prefix that describes the type of change:

| Prefix | Use for |
|---|---|
| `feat/` | New features |
| `fix/` | Bug fixes |
| `docs/` | Documentation changes |
| `refactor/` | Code changes with no behaviour change |
| `test/` | Adding or fixing tests |
| `chore/` | Build, CI, dependency updates |

Example: `feat/voice-grading-nl` or `fix/export-pdf-unicode`.

---

## Pull request guidelines

- **One pull request per feature or fix.** Keep PRs focused — reviewers can't give useful feedback on large, mixed changesets.
- **Write a clear description** explaining *what* changed and *why*.
- **All CI checks must pass** before a PR can be merged:
  - Type-check (`npm run typecheck`)
  - Lint (`npm run lint`) and format check (`npm run format:check`)
  - Unit tests with coverage (`npm run coverage`) — thresholds in `vite.config.ts` are enforced
  - Playwright e2e (sharded across browsers), the Supabase-integration specs and the axe accessibility gate
- If your change affects the UI, include a screenshot or short screen recording in the PR description.
- If your change adds a user-facing string, add the translation key to **all five** locale files: `en.json`, `nl.json`, `fr.json`, `de.json`, `es.json` (CI enforces parity).
- If your change ships a user-facing page or feature, keep the **docs triad** in sync: the in-app Docs page (`src/pages/DocsPage.tsx`), the README feature list, and the landing page feature cards.

---

## Writing tests

- Put unit tests next to their source file (`foo.ts` → `foo.test.ts`) or in a `__tests__/` subdirectory.
- Use `src/test-utils/renderWithProviders.tsx` for components that need React Context.
- Test behaviour, not implementation. Check what the user sees and does, not internal state.
- Mock only what you must (external services, browser APIs jsdom lacks). Don't mock `localStorage` globally; tests use jsdom's implementation.
- Add a Playwright e2e spec in `e2e/specs/` for meaningful user flows (see [Development Guide](Development-Guide)).
- Add every new route to `A11Y_ROUTES` (`e2e/fixtures/a11y.fixture.ts`) so the accessibility gate covers it.
- Flaky tests get **quarantined**, not deleted — see *Flaky-test quarantine* in the [Development Guide](Development-Guide#flaky-test-quarantine).

---

## Coding conventions

- All code is TypeScript. Avoid `any` — use proper types or generics.
- No default `export default` for utilities — named exports only so IDE auto-import works reliably.
- Keep components under ~300 lines. If a component grows beyond that, consider splitting out sub-components.
- No CSS-in-JS library. Use inline `style` props referencing the existing global CSS custom properties (`--accent`, `--text`, `--bg-elevated`, etc.) so theming and dark/light mode keep working.
- No comments explaining *what* the code does — only comments explaining *why* something non-obvious is done.
- Shared domain types live in `src/types/index.ts`; don't redefine those shapes inline.
- State stays in `AppContext` (no Redux/Zustand), and persistence goes through `src/store/storage.ts`, never `localStorage` directly.

## Out of scope

Rubric Maker deliberately has **no AI/LLM content generation**: no auto-grading, auto-feedback, or rubric generation from a prompt. Pull requests that add such features will not be merged. Rule-based features (e.g. the learning-path recommendations) are fine.

---

## Adding translations

See [Internationalisation](Internationalisation) for a step-by-step guide to adding a new language or editing existing translations.

If you spot a missing or incorrect translation in any of the five locales, you can fix it directly in the corresponding `src/locales/*.json` file and open a PR — no code changes needed.

---

## Reporting bugs

Open a new issue and pick the **Bug Report** form. It asks for steps to reproduce, what you expected, what actually happened (screenshots help), and your browser and OS.

**Security vulnerabilities** must not go in a public issue: report them privately through [GitHub's advisory form](https://github.com/NesiciCoding/RubricMaker/security/advisories/new) (see `SECURITY.md`).

Questions that aren't bugs belong in [Discussions](https://github.com/NesiciCoding/RubricMaker/discussions).

---

## Suggesting features

Open a new issue with the **Feature Request** form (it adds the `enhancement` label). Describe the use case first (the *why*), then the proposed solution. Feature requests with a clear educator use case are more likely to be accepted. Planned work is tracked in [issues](https://github.com/NesiciCoding/RubricMaker/issues) and on the [project board](https://github.com/NesiciCoding/RubricMaker/projects) — check there first to avoid duplicates.
