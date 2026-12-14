---
description: 'Translate the missing pt-BR messages of the @ttoss packages and recompile'
agent: 'agent'
---

Bring the app to a state with zero missing pt-BR translations for the `@ttoss/*` packages. The app's own UI text is written in pt-BR in the source and is out of scope (`src/config/i18n.ts`).

## Step 1 — Extract

```
pnpm run i18n
```

Run from the repository root. This updates `i18n/missing/pt-BR.json` and `i18n/compiled/`.

## Step 2 — Translate missing pt-BR entries

Read [i18n/missing/pt-BR.json](../../i18n/missing/pt-BR.json).

- If it is `{}`, stop.
- Otherwise, for each key, append an entry to [i18n/lang/pt-BR.json](../../i18n/lang/pt-BR.json) with the same key, the `description` copied verbatim, and `defaultMessage` translated to natural Brazilian Portuguese. Keep proper nouns, acronyms (FAPESP), brand names, and technical terms (Cookies) unchanged.

## Step 3 — Recompile and verify

```
pnpm run i18n
```

Confirm `i18n/missing/pt-BR.json` is now `{}`. If entries remain, fix and rerun.
