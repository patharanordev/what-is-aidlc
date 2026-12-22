# Architecture

The app is a Next.js (App Router) static export. It has no server logic: all content is static and built into the code.

UI building blocks: [React Flow](https://reactflow.dev) draws the flow, [shadcn/ui](https://ui.shadcn.com) components (on Radix UI and Tailwind CSS v4) are used for buttons, toggles, tabs, badges and inputs, and [lucide-react](https://lucide.dev) supplies the icons. Layout that is specific to a feature stays in CSS Modules.

## Layers

The code has three layers. Upper layers may depend on lower ones, never the reverse.

```mermaid
flowchart TB
  app["src/app<br/>route + layout"] --> features
  subgraph features["src/features (feature-first)"]
    explorer --> filters & flow & glossary & rework & details & samples
    details --> search & samples
  end
  features --> shared["src/shared<br/>ui (Pill …) · ui/shadcn · hooks · lib · i18n"]
  features --> core
  shared --> core
  subgraph core["src/core"]
    catalog["catalog<br/>AidlcCatalog, CatalogFactory"] --> domain["domain<br/>Stage, Profile, Gate …"]
    catalog --> data["data<br/>AI-DLC content"]
    domain --> i18n["i18n<br/>Locale, LocalizedText"]
    data -. type only .-> domain
  end
```

| Layer | Responsibility | Must not |
| --- | --- | --- |
| `core/i18n` | `Locale` and `LocalizedText`, the value object for translated content | import React or anything above `core` |
| `core/domain` | Immutable classes for AI-DLC concepts (Stage, Profile, Gate, ReworkCase, Term …) | import features or React |
| `core/data` | Content as plain objects (`*Props`) | contain logic |
| `core/catalog` | Validates references and builds the indexed `AidlcCatalog` | import features |
| `features/*` | One folder per feature: `model/` (pure logic) and `components/` (React) | let `model/` import React |
| `shared/ui` | Small components that know nothing about the domain | import features |
| `shared/ui/shadcn` | shadcn/ui components (Button, Badge, Input, Tabs, Toggle, ToggleGroup) | import anything outside `shared` |
| `shared/hooks`, `shared/lib` | `useMediaQuery`, `useElementWidth`; `cn()` for class names | import features |
| `shared/i18n` | UI messages, locale preference, provider, `useI18n`, language switcher | import features |

## Feature-first

Each feature lives in its own folder and is imported only through its `index.ts`.

```text
src/features/<feature>/
  model/        pure logic, testable without a DOM
  components/   React components + CSS Modules
  hooks/        React hooks, if any
  index.ts      the feature's public API
```

| Feature | Model | Components |
| --- | --- | --- |
| explorer | `ExplorerState`, `ExplorerActions`, `Selection`, `reworkRevealer` | `ExplorerPage`, `Legend` |
| filters | — | `FilterBar`, `ProfileFilter`, `RoleFilter`, `DocumentSearchBox` |
| flow | `FlowGraphBuilder`, `HorizontalLayout`, `VerticalLayout`, `StageHighlighter` | `FlowBoard`, `FlowCanvas`, `PhaseNode`, `GateNode`, `GroupNode`, `StageNode`, `StageCard` |
| glossary | — | `ConceptBar`, `UnitKindTable` |
| rework | — | `ReworkList` (the arrows are flow edges) |
| search | `DocumentSearch`, `SearchResult` | — |
| details | `DetailResolver`, `DetailView` | `DetailPanel` + 7 sub-panels |
| samples | `SampleHighlighter` | `SampleProvider`, `DocumentName`, `SampleDocumentList`, `SampleView`, `SampleDrawer` |

## Data flow

All UI state lives in one `ExplorerState`. Components read it and send actions back. Text goes through `useI18n()`.

```mermaid
sequenceDiagram
  actor User
  participant C as Component
  participant A as ExplorerActions
  participant S as ExplorerState
  participant M as Model (Highlighter / Resolver)
  participant I as useI18n
  User->>C: click stage / profile / role
  C->>A: actions.selectStage("2.7")
  A->>S: state.select(...) returns a new state
  S-->>C: React re-render
  C->>M: highlightOf(stage, state) / resolve(state)
  M-->>C: StageHighlight / DetailView
  C->>I: t.details.*, text(stage.condition)
  I-->>C: strings in the current locale
```

## Design patterns

| Pattern | Where | Why |
| --- | --- | --- |
| Factory + validation | `CatalogFactory` | Checks every cross-file reference once at load and reports all problems together |
| Aggregate / Repository | `AidlcCatalog` | One place to query content; `Map` indexes give O(1) lookups |
| Immutable value object | `ExplorerState`, `LocalizedText`, domain classes | Predictable state changes, cheap reference comparison |
| Command object | `ExplorerActions` | Pre-bound callbacks that can be passed straight to components |
| Chain of responsibility | `DetailResolver` | Clear priority of which panel wins; new steps don't touch old ones |
| Discriminated union | `Selection`, `DetailView` | TypeScript forces every case to be handled |
| Strategy (layout) | `HorizontalLayout`, `VerticalLayout` | One layout per screen shape behind one interface; both are plain math, tested without a DOM |
| Builder | `FlowGraphBuilder` | Turns catalog + state into React Flow-ready nodes and edges in one place |
| Dependency injection | `LocalePreference`, `ExplorerActions` (phase revealer) | Storage, browser languages and catalog lookups are passed in, so tests use fakes |

## shadcn/ui components

The components in `src/shared/ui/shadcn/` follow shadcn/ui's "new-york" style and keep its file names. `components.json` points the shadcn CLI at these folders, so `npx shadcn@latest add <component>` adds new ones in the same place. Colours come from the app's own tokens: `@theme inline` in `src/app/globals.css` maps names such as `primary`, `muted` and `border` onto `--accent`, `--chip` and `--line`.

Tailwind's preflight reset is not loaded, so existing CSS Modules keep their look. The CSS layers are ordered `theme, base, xyflow, components, utilities`: element defaults live in `base` so utilities on shadcn components win, and React Flow's own styles sit in `xyflow`.

