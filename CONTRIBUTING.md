# Contributing

Start here, then read the guides in [contributing/](contributing/README.md).

## Workflow

1. Create a branch from `main`.
2. **Write the test first** (red) → make it pass (green) → refactor. See [contributing/testing.md](contributing/testing.md).
3. Run `npm run check` until it passes.
4. If you add or move files, run `npm run index` to refresh `contributing/source-index.md`.
5. Open a PR that says what changed and why.

## Code conventions

| Topic | Rule |
| --- | --- |
| Structure | Feature-first: `src/features/<feature>/{model,components,hooks}` + `index.ts`; shared logic lives in `src/core`, shared UI and i18n in `src/shared`. See [contributing/architecture.md](contributing/architecture.md) |
| OOP | Logic lives in classes; domain objects are immutable and take `XxxProps` in their constructor |
| One per file | One class or one component per file; the file is named after its export |
| Length | At most 500 lines per file (`npm run loc`); split when responsibilities start to mix |
| Naming | `PascalCase` for classes and components, `camelCase` for functions and variables, `name.data.ts` for content; names say what a thing does, e.g. `StageHighlighter`, `DetailResolver` |
| Comments | One line on *why* or *what it is for*; never restate the code |
| Imports | Import from a feature's or layer's `index.ts`; use `import type` for types; don't add a dependency for something a few lines can do |
| Errors | Validate when objects are built (constructors, `CatalogFactory`) and throw errors that name the cause |
| Styling | One CSS Module per feature; use the tokens in `src/app/globals.css` |
| Language | Code, comments and docs in English. All user-facing text goes through i18n: UI strings in `src/shared/i18n/messages`, content as `{ en, th }`. See [contributing/i18n.md](contributing/i18n.md) |

## Changing AI-DLC content

See [contributing/content.md](contributing/content.md).

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org), e.g. `feat(flow): add gate tooltip`, `fix(catalog): reject unknown role`, `docs: explain rework routing`.
