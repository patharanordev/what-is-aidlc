# Source index

สร้างอัตโนมัติด้วย `npm run index` · อย่าแก้ไฟล์นี้ด้วยมือ

| File | Purpose |
| --- | --- |
| [`src/app/layout.tsx`](../src/app/layout.tsx) | Root HTML shell (Thai language, global tokens). |
| [`src/app/page.tsx`](../src/app/page.tsx) | Home route: the whole app is the explorer. |
| [`src/core/catalog/AidlcCatalog.ts`](../src/core/catalog/AidlcCatalog.ts) | Read-only aggregate of all AI-DLC content with indexed lookups. Build it via CatalogFactory. |
| [`src/core/catalog/CatalogData.ts`](../src/core/catalog/CatalogData.ts) | Raw, serializable content the catalog is built from. |
| [`src/core/catalog/CatalogFactory.ts`](../src/core/catalog/CatalogFactory.ts) | Builds an AidlcCatalog from raw data after checking every cross-reference. |
| [`src/core/catalog/CatalogValidationError.ts`](../src/core/catalog/CatalogValidationError.ts) | Raised when catalog data has broken references; lists every issue at once. |
| [`src/core/catalog/defaultCatalog.ts`](../src/core/catalog/defaultCatalog.ts) | The app's catalog, validated once when the module loads. |
| [`src/core/catalog/index.ts`](../src/core/catalog/index.ts) | `export { AidlcCatalog, type AidlcCatalogParts }` |
| [`src/core/data/catalogData.ts`](../src/core/data/catalogData.ts) | Everything the app shows, sourced from the AI-DLC v2 docs and the method whitepaper. |
| [`src/core/data/gates.data.ts`](../src/core/data/gates.data.ts) | Phase boundaries; the closing stage writes the phase boundary verification. |
| [`src/core/data/index.ts`](../src/core/data/index.ts) | `export { catalogData }` |
| [`src/core/data/phases.data.ts`](../src/core/data/phases.data.ts) | The five phases of AI-DLC v2. |
| [`src/core/data/profiles.data.ts`](../src/core/data/profiles.data.ts) | The 11 workflow profiles and the stages each runs (phase 0 is implied). |
| [`src/core/data/rework.data.ts`](../src/core/data/rework.data.ts) | Failure scenarios and where the work goes back to. |
| [`src/core/data/roles.data.ts`](../src/core/data/roles.data.ts) | Human roles used to filter stages (a suggested mapping, not defined by the framework). |
| [`src/core/data/sharedDocuments.data.ts`](../src/core/data/sharedDocuments.data.ts) | Files shared across stages. |
| [`src/core/data/stages/construction.data.ts`](../src/core/data/stages/construction.data.ts) | Phase 3 stages. |
| [`src/core/data/stages/ideation.data.ts`](../src/core/data/stages/ideation.data.ts) | Phase 1 stages. |
| [`src/core/data/stages/inception.data.ts`](../src/core/data/stages/inception.data.ts) | Phase 2 stages. |
| [`src/core/data/stages/index.ts`](../src/core/data/stages/index.ts) | All 33 stages, phase by phase. |
| [`src/core/data/stages/initialization.data.ts`](../src/core/data/stages/initialization.data.ts) | Phase 0 stages. |
| [`src/core/data/stages/operation.data.ts`](../src/core/data/stages/operation.data.ts) | Phase 4 stages. |
| [`src/core/data/terms.data.ts`](../src/core/data/terms.data.ts) | Core concepts shown in the concept bar. Bolt and Method cover whitepaper vs v2 differences. |
| [`src/core/data/unitKinds.data.ts`](../src/core/data/unitKinds.data.ts) | Unit kinds; meanings are our reading since the docs do not define them. |
| [`src/core/domain/Gate.ts`](../src/core/domain/Gate.ts) | Last stage of the phase; null when the boundary has no verification. |
| [`src/core/domain/Phase.ts`](../src/core/domain/Phase.ts) | CSS color token used as the phase accent. |
| [`src/core/domain/Profile.ts`](../src/core/domain/Profile.ts) | "Depth / Test strategy", e.g. "Standard / Minimal". |
| [`src/core/domain/ReworkCase.ts`](../src/core/domain/ReworkCase.ts) | Where the problem shows up. |
| [`src/core/domain/SharedDocument.ts`](../src/core/domain/SharedDocument.ts) | "record", "space" or "every stage". |
| [`src/core/domain/Stage.ts`](../src/core/domain/Stage.ts) | When the stage runs (profiles, brownfield, per unit …). |
| [`src/core/domain/Term.ts`](../src/core/domain/Term.ts) | Optional titled bullet list, e.g. "Differences". |
| [`src/core/domain/UnitKind.ts`](../src/core/domain/UnitKind.ts) | Our reading of the kind; the docs do not define it. |
| [`src/core/domain/index.ts`](../src/core/domain/index.ts) | `export { Gate, type GateProps }` |
| [`src/core/domain/types.ts`](../src/core/domain/types.ts) | Phase number of AI-DLC v2: 0 Initialization … 4 Operation. |
| [`src/features/details/components/DetailLink.tsx`](../src/features/details/components/DetailLink.tsx) | In-panel link that changes the selection instead of the URL. |
| [`src/features/details/components/DetailPanel.tsx`](../src/features/details/components/DetailPanel.tsx) | Bottom sheet visibility on small screens; always visible on desktop. |
| [`src/features/details/components/HomeDetail.tsx`](../src/features/details/components/HomeDetail.tsx) | Usage guide and the files shared across all stages. |
| [`src/features/details/components/ProfileDetail.tsx`](../src/features/details/components/ProfileDetail.tsx) | A profile's purpose, verification gates and every document it produces. |
| [`src/features/details/components/ReworkDetail.tsx`](../src/features/details/components/ReworkDetail.tsx) | Where a failure shows up, where the work goes back to, and who decides. |
| [`src/features/details/components/RolesDetail.tsx`](../src/features/details/components/RolesDetail.tsx) | Stages the chosen roles take part in. |
| [`src/features/details/components/SearchDetail.tsx`](../src/features/details/components/SearchDetail.tsx) | Stages and shared files whose document names match the search. |
| [`src/features/details/components/StageDetail.tsx`](../src/features/details/components/StageDetail.tsx) | Everything about one stage: condition, profiles, documents, agents and people. |
| [`src/features/details/components/TermDetail.tsx`](../src/features/details/components/TermDetail.tsx) | Meaning of a glossary concept with its documents and stages. |
| [`src/features/details/index.ts`](../src/features/details/index.ts) | `export { DetailPanel }` |
| [`src/features/details/model/DetailResolver.ts`](../src/features/details/model/DetailResolver.ts) | Chain of responsibility: the first step that can explain the state wins. |
| [`src/features/details/model/DetailView.ts`](../src/features/details/model/DetailView.ts) | What the detail panel shows; one variant per panel. |
| [`src/features/details/model/index.ts`](../src/features/details/model/index.ts) | `export { DetailResolver }` |
| [`src/features/explorer/components/ExplorerPage.tsx`](../src/features/explorer/components/ExplorerPage.tsx) | Terms shown as the Intent → Unit → Story → Bolt chain; the rest become extras. |
| [`src/features/explorer/components/Legend.tsx`](../src/features/explorer/components/Legend.tsx) | Explains the visual marks on stage cards. |
| [`src/features/explorer/hooks/useExplorer.ts`](../src/features/explorer/hooks/useExplorer.ts) | Explorer state plus stable action callbacks (created once per component). |
| [`src/features/explorer/index.ts`](../src/features/explorer/index.ts) | `export { ExplorerPage }` |
| [`src/features/explorer/model/ExplorerActions.ts`](../src/features/explorer/model/ExplorerActions.ts) | Stable, bound callbacks that apply ExplorerState transitions through a setState-like updater. |
| [`src/features/explorer/model/ExplorerState.ts`](../src/features/explorer/model/ExplorerState.ts) | Immutable UI state of the explorer; each transition returns a new instance. |
| [`src/features/explorer/model/Selection.ts`](../src/features/explorer/model/Selection.ts) | What the user picked for the detail panel. |
| [`src/features/explorer/model/index.ts`](../src/features/explorer/model/index.ts) | `export { ExplorerActions }` |
| [`src/features/filters/components/DocumentSearchBox.tsx`](../src/features/filters/components/DocumentSearchBox.tsx) | Free-text search over document file names. |
| [`src/features/filters/components/FilterBar.tsx`](../src/features/filters/components/FilterBar.tsx) | Profile, role and document-search controls in one block. |
| [`src/features/filters/components/ProfileFilter.tsx`](../src/features/filters/components/ProfileFilter.tsx) | null means "all profiles". |
| [`src/features/filters/components/RoleFilter.tsx`](../src/features/filters/components/RoleFilter.tsx) | Multi-choice chips for human roles. |
| [`src/features/filters/index.ts`](../src/features/filters/index.ts) | `export { DocumentSearchBox }` |
| [`src/features/flow/components/FlowBoard.tsx`](../src/features/flow/components/FlowBoard.tsx) | Lets overlays (rework arrows) measure cards inside the board. |
| [`src/features/flow/components/GateMarker.tsx`](../src/features/flow/components/GateMarker.tsx) | Explains a phase boundary and whether its verification runs. |
| [`src/features/flow/components/PhaseSection.tsx`](../src/features/flow/components/PhaseSection.tsx) | A phase box holding its stage cards; the phase color drives accents via a CSS variable. |
| [`src/features/flow/components/StageCard.tsx`](../src/features/flow/components/StageCard.tsx) | One clickable stage; highlight flags are exposed as data attributes for CSS and tests. |
| [`src/features/flow/index.ts`](../src/features/flow/index.ts) | `export { FlowBoard }` |
| [`src/features/flow/model/StageHighlight.ts`](../src/features/flow/model/StageHighlight.ts) | Role of a stage in the selected rework case. |
| [`src/features/flow/model/StageHighlighter.ts`](../src/features/flow/model/StageHighlighter.ts) | Derives how each stage and gate should look for the current explorer state. |
| [`src/features/flow/model/index.ts`](../src/features/flow/model/index.ts) | `export { StageHighlighter }` |
| [`src/features/glossary/components/ConceptBar.tsx`](../src/features/glossary/components/ConceptBar.tsx) | Shown as a chain with arrows, e.g. Intent → Unit → Story → Bolt. |
| [`src/features/glossary/components/UnitKindTable.tsx`](../src/features/glossary/components/UnitKindTable.tsx) | Table of unit kinds and how each changes the design stages. |
| [`src/features/glossary/index.ts`](../src/features/glossary/index.ts) | `export { ConceptBar }` |
| [`src/features/rework/components/ReworkArrows.tsx`](../src/features/rework/components/ReworkArrows.tsx) | SVG overlay that draws the selected rework path; re-measures on resize. |
| [`src/features/rework/components/ReworkList.tsx`](../src/features/rework/components/ReworkList.tsx) | Buttons for every failure scenario. |
| [`src/features/rework/index.ts`](../src/features/rework/index.ts) | `export { ReworkArrows }` |
| [`src/features/rework/model/AnchorLocator.ts`](../src/features/rework/model/AnchorLocator.ts) | Finds where an arrow should attach to a stage: its phase's right edge, at the card's middle. |
| [`src/features/rework/model/ArrowRouter.ts`](../src/features/rework/model/ArrowRouter.ts) | A stage edge point in container coordinates. |
| [`src/features/rework/model/index.ts`](../src/features/rework/model/index.ts) | `export { AnchorLocator }` |
| [`src/features/search/index.ts`](../src/features/search/index.ts) | `export *` |
| [`src/features/search/model/DocumentSearch.ts`](../src/features/search/model/DocumentSearch.ts) | Finds which stages (and shared files) produce a document, by name substring. |
| [`src/features/search/model/SearchResult.ts`](../src/features/search/model/SearchResult.ts) | Matches of one document search. |
| [`src/features/search/model/index.ts`](../src/features/search/model/index.ts) | `export { DocumentSearch }` |
| [`src/shared/ui/Chip.tsx`](../src/shared/ui/Chip.tsx) | "accent" for single choice, "ink" for multi choice. |
| [`src/shared/ui/DocumentList.tsx`](../src/shared/ui/DocumentList.tsx) | Bullet list of file names rendered as code. |
| [`src/shared/ui/KeyValueList.tsx`](../src/shared/ui/KeyValueList.tsx) | Two-column label/value list. |
| [`src/shared/ui/Pill.tsx`](../src/shared/ui/Pill.tsx) | When given, the pill renders as a button. |
| [`src/shared/ui/index.ts`](../src/shared/ui/index.ts) | `export { Chip }` |
