# Internationalisation

Rubric Maker uses [i18next](https://www.i18next.com/) and [react-i18next](https://react.i18next.com/) for UI translations. The active language is auto-detected from the browser (`i18next-browser-languagedetector`) and can be changed in **Settings → General** (students: the language picker in the portal). Choosing **Automatic** follows the browser language on every load.

---

## Supported languages

| Language | File | Loading |
|---|---|---|
| English | `src/locales/en.json` | Own chunk, loaded before the first paint (always-available fallback) |
| Dutch | `src/locales/nl.json` | Lazy-loaded on demand |
| French | `src/locales/fr.json` | Lazy-loaded on demand |
| German | `src/locales/de.json` | Lazy-loaded on demand |
| Spanish | `src/locales/es.json` | Lazy-loaded on demand |

English is always available from the first paint (`main.tsx` waits for `i18nReady`); the other four are ~400 KB JSON files each, loaded only when the browser or the user actually selects that language. If a key is missing in a non-English locale, i18next falls back to English; missing keys in English render as the key string itself. Watch the browser console for `i18next::translator: missingKey` warnings during development.

---

## Editing an existing translation

Fix the value directly in the corresponding `src/locales/*.json` file — no code changes needed, and you can open a PR for it on its own. **Keep the key identical to `en.json`; only the value changes.**

---

## Adding a new language

1. **Create the locale file** — copy English as a starting point:
   ```bash
   cp src/locales/en.json src/locales/<lang-code>.json
   # e.g. cp src/locales/en.json src/locales/pl.json
   ```

2. **Translate the values.** Keys must stay identical to `en.json`; only the values change.

3. **Register the locale in `src/i18n.ts`.** Locales load lazily through the `lazyLocales` map, so add an entry there (and to the `globIgnores` pattern `**/assets/{nl,fr,de,es}-*.js` in `vite.config.ts`, so the PWA caches it on demand like the others instead of precaching it):
   ```ts
   const lazyLocales: Record<string, () => Promise<{ default: Record<string, unknown> }>> = {
       nl: () => import('./locales/nl.json'),
       fr: () => import('./locales/fr.json'),
       de: () => import('./locales/de.json'),
       es: () => import('./locales/es.json'),
       pl: () => import('./locales/pl.json'),   // add this line
   };
   ```

4. **Add the language to the pickers** — add its code to `UI_LANGUAGES` in `src/utils/uiLanguage.ts` (it drives the shared `LanguageSelect` used in Settings and the student portal) and add a `settings.language_<code>` label to every locale file.

5. **Right-to-left languages:** the app supports RTL layouts via CSS logical properties, keyed off a small RTL language list (`src/utils/rtlLanguages.ts`). If the new language is RTL (Arabic, Hebrew, Persian, Urdu…), add its code there too and check layouts.

6. **Test.** Switch to the new language in Settings, verify every page renders without missing keys, and run `npm test`. Two kinds of locale test run in CI:
   - `src/locales/__tests__/usedKeys.test.ts` scans `src/` for literal `t('…')` / `i18nKey="…"` keys and fails when one is missing from any locale file (plural `_one`/`_other` variants count; an inline English default does not exempt a key).
   - Namespace parity tests (`cambridge.keys.test.ts`, `messages.keys.test.ts`, …) require every locale to have exactly the English key set for those namespaces.
   Add the new locale to these tests' language lists.

---

## Using translations in components

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
    const { t } = useTranslation();

    return <h1>{t('myComponent.title')}</h1>;
}
```

Add the corresponding key to **all** locale files — `en.json`, `nl.json`, `fr.json`, `de.json`, `es.json` — at the same time as writing the component. Never hardcode English text in JSX; `usedKeys.test.ts` catches keys that exist in `en.json` only.

---

## Nested keys

The locale files use nested JSON objects to group related strings:

```json
{
  "rubricBuilder": {
    "title": "Rubric Builder",
    "addCriterion": "Add criterion",
    "scoringMode": {
      "totalPoints": "Total Points",
      "weighted": "Weighted Score"
    }
  }
}
```

Access nested keys with dot notation: `t('rubricBuilder.scoringMode.totalPoints')`.

---

## Date and number formatting

i18next does not handle date/number formatting directly. Use the browser's built-in `Intl` API:

```ts
const formatted = new Intl.NumberFormat(i18n.language).format(score);
const date = new Intl.DateTimeFormat(i18n.language).format(new Date());
```
