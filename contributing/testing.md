# Testing

We use [Vitest](https://vitest.dev) and [Testing Library](https://testing-library.com), and always write the test before the code (TDD).

## Layout

`tests/` mirrors `src/`. Test files are named after the class or component they test.

| Kind | Example | Environment |
| --- | --- | --- |
| Domain / model | `tests/core/domain/Stage.test.ts`, `tests/features/details/DetailResolver.test.ts`, `tests/features/samples/SampleHighlighter.test.ts` | node (default, fast) |
| i18n | `tests/core/i18n/LocalizedText.test.ts`, `tests/shared/i18n/*.test.ts` | node |
| Component | `tests/features/flow/StageCard.test.tsx` | jsdom (`// @vitest-environment jsdom` on line 1) |
| Integration | `tests/features/explorer/ExplorerPage.test.tsx` | jsdom, real content, both languages, opening a document sample |
| Content guard | `tests/core/catalog/defaultCatalog.test.ts` | checks the real stage, profile and gate counts, and that samples have content |

Model tests use `tests/fixtures/catalogFixture.ts`, a small hand-written catalog, so they don't break when real content changes. `tests/support/l.ts` builds `{ en, th }` text from one string.

`tests/setup.ts` clears `localStorage` after each test so a saved language never leaks between tests. It also gives jsdom the `ResizeObserver` and `DOMMatrixReadOnly` that React Flow needs.

Inside the flow canvas, click with `fireEvent.click`, not `userEvent.click`: user-event's pointer events reach d3-zoom, which reads `event.view`, and jsdom leaves it empty. Flow layouts and the graph builder are plain classes, so most flow behaviour is tested in `tests/features/flow/*.test.ts` without a DOM.

## TDD loop

```mermaid
flowchart LR
  red[write a failing test] --> green[write the least code to pass] --> refactor[clean up, tests still pass] --> red
```

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs every test once |
| `npm run test:watch` | Re-runs on file changes |
| `npm run typecheck` | Type-checks |
| `npm run loc` | Fails if any file is over 500 lines |
| `npm run check` | typecheck + test + loc, before committing |
