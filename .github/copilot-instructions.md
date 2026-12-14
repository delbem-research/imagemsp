# IMAGEM:SP — Copilot Instructions

## Project

Public Next.js application serving a Brazilian audience.

## Constraints

- **No new dependencies** without explicit request.
- **Arrow functions; never classes.**
- **No generic wrappers, utils, or service layers.**

## Debugging

When something breaks:

1. Trace to root cause across the full stack. Keep going until the cause makes the bug inevitable.
2. State root cause in one sentence before proposing a fix.
3. Fix the root — no symptomatic patches (try/catch hiding errors, defensive defaults masking `null`).
4. Fix must be Pareto-optimal. Surface any trade-off before implementing.
5. Prefer fixes that remove code over fixes that add it.

## Language

Code identifiers, comments, commit messages, documentation, error messages and logs are written in English. The app's own UI text is written in pt-BR directly in the source; `i18n/lang/pt-BR.json` only translates the strings of the `@ttoss/*` packages (see `src/config/i18n.ts`).

## Function Arguments

Prefer object parameters over multiple positional arguments. Single-parameter functions, trivial utilities (`Math.max`), and standard callbacks (`.map((item, index) => ...)`) are the only exceptions.

## Naming Conventions

- `kebab-case` for folder names.
- `camelCase` for file names, variables, and functions.
- `PascalCase` for types, interfaces, and React components.
- `UPPER_SNAKE_CASE` for constants.
- Test files mirror the source name with `.test` before the extension (e.g. `myFile.test.ts`).

## Avoid Over-Engineering

Iterate internally until you reach an optimized, robust solution before committing. Do not add abstractions that have no current consumer.

## Placement by Domain, Not Visibility

Before placing any rule, constraint, or piece of code, ask: _who needs this, and where do they naturally look?_ Put it there. API contracts belong in JSDoc on the export. Design conventions belong in design instructions. Placing by audience size — "more people will see it here" — creates duplicate sources and rules that miss the consumer who most needs them.

## Divergence Is Evidence, Not a Bug

When code diverges from a spec, convention, or "obvious best practice", treat the divergence as evidence of an unstated invariant until proven otherwise. Stop-signal phrases in your own draft — _"just a notation change"_, _"output is identical"_, _"zero risk"_, _"one-line fix"_, _"purely cosmetic"_ — correlate with skipped investigation. Before changing, locate the test that pins the current behaviour; if none exists, that gap is the real finding.

## Reporting Out-of-Scope Issues

If you spot improvements outside the current task (refactors, missing tests, stale docs, perf, security), record them as a separate task in the Flow project (`CLAUDE.md` § Flow) instead of expanding the current change. Work in this repository is tracked in Flow, not in GitHub issues.

## Quality Assurance

An implementation is complete only when the gates in `README.md` § Quality pass. The rules below are added on top of them.

### Tests

Unit tests live in `tests/unit/tests/` and mirror the source directory structure. Avoid redundant tests that assert the same behaviour multiple ways. Every public function and exported component must have at least one test.

### Coverage

After a code change, run `pnpm test`, then raise `coverageThreshold.global` in `tests/unit/jest.config.ts` to 0.01–0.1% below the new numbers. Never lower them.

### JSDoc on Exported Symbols

Every exported type, function, and React component must have JSDoc: parameters, return shape, defaults (`@default`), invariants, and at least one `@example`. Internal helpers do not need JSDoc.

### TypeScript Type Safety

`as any` and `as unknown` are **strictly forbidden**. Fix the root cause: improve the type definition, use type narrowing (`typeof`, `in`, `Array.isArray`), use generics, add type guards, or use runtime validation (e.g. Zod) for external data.

### No Leftover Debug Output

No `console.log` or `debugger` statements in app code. ESLint's `no-console` rule enforces this outside `scripts/`.

### Linting Workflow

To fix the issues in a single file, run `pnpm eslint --fix path/to/file`.
