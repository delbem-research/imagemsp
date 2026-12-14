# IMAGEM:SP — Interactive Map of Aging for the City of São Paulo

Public territorial platform on population ageing in São Paulo, developed under a FAPESP project. It answers one question:

> **Where is the potential pressure from ageing greatest, and where is basic service coverage lowest, by territory?**

This README holds what the code cannot say for itself. For everything else, it points to the file that owns it. When this README and the code disagree, the code is right, and this README is the one to fix.

## Stack

Next.js (App Router), React, Chakra UI, MapLibre GL through `@ttoss/geovis`, TypeScript, Jest, ESLint and Prettier, pnpm. Versions live in `package.json`.

## Architecture

Data flows one way, and no layer imports from a layer above it. Shared settings in `src/config/` are the exception: every layer can read them.

```text
src/data-source-<name>/   reads a source as it is (today: static snapshots)
  → src/data-gateway/     validates and transforms into the app's *Contract types
    → src/app/            routes, screens and the map; never sees a source's shape
```

- **Who owns what.** Each layer's rules (role, boundaries, naming, review checklist) live in `.github/instructions/<layer>.instructions.md`. The contract types live in `src/data-gateway/schema/`, documented by their JSDoc. The design tokens live in `src/config/theme.ts`.
- **Which source runs.** The `DATA_SOURCE` environment variable selects the source (see `createDataGateway.ts`). The app always calls `createDataGateway()` and never names a source.
- **Where pages live.** The route groups under `src/app/` separate editorial pages `(default)`, map features `(features)`, legal pages `(legal)` and non-public experiments `(internal)`. The routes are the folders.

## Data

All data is pre-computed offline into versioned snapshots under `src/data-source-static/data/`, and polygons under `public/`. Nothing heavy runs at request time.

To regenerate data, run the script in `scripts/` that produces it. Each script's header comment documents its source, its output, and when and how to run it:

```bash
node scripts/<generator>.ts
```

The population series is SEADE's projection by sex and age per district. It is entirely projected, including its past years: the values do not match census counts, but the series follows one methodology from end to end.

## Development

Prerequisites: the Node version in `package.json` `engines`, and pnpm.

```bash
pnpm install
pnpm dev          # development server
pnpm build        # production build
pnpm run i18n     # compile pt-BR messages for the @ttoss packages (runs on install)
```

### Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/). The husky `commit-msg` hook runs commitlint, and the `pre-commit` hook runs lint-staged on the staged diff.
- Code, comments and docs are written in English. The UI text is written in pt-BR in the source, and `i18n/` translates only the `@ttoss/*` packages' strings.
- Use arrow functions, never classes. A function that takes more than one parameter takes them as one object.

## Quality

A pull request merges only when the `pr` check (`.github/workflows/pr.yml`) passes:

```bash
pnpm typecheck    # zero TypeScript errors
pnpm lint         # zero ESLint warnings
pnpm test         # unit tests in tests/unit, at or above the coverage thresholds
```

Coverage never decreases. The thresholds in `tests/unit/jest.config.ts` go up with each change, and they never go down.

## Roadmap and work

Planned and ongoing work lives in the Flow project `proj_7x0hj7zhe7` (see `AGENTIC_WORKFLOW.md`), not in this file.

## License

Private repository. Delbem Research and Innovation / FAPESP. All rights reserved.
