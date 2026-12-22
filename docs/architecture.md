# Architecture

แอปเป็น Next.js (App Router) แบบ static export ไม่มี server logic ข้อมูลทั้งหมดเป็นเนื้อหาคงที่ที่ build ไว้ในโค้ด

## Layer

โค้ดแบ่งเป็น 3 ชั้น ชั้นบนพึ่งชั้นล่างได้ ชั้นล่างห้ามพึ่งชั้นบน

```mermaid
flowchart TB
  app["src/app<br/>route + layout"] --> features
  subgraph features["src/features (feature-first)"]
    explorer --> filters & flow & glossary & rework & details
    details --> search
  end
  features --> core
  features --> shared["src/shared/ui<br/>Chip, Pill, DocumentList"]
  subgraph core["src/core"]
    catalog["catalog<br/>AidlcCatalog, CatalogFactory"] --> domain["domain<br/>Stage, Profile, Gate …"]
    catalog --> data["data<br/>เนื้อหา AI-DLC"]
    data -. type only .-> domain
  end
```

| Layer | หน้าที่ | ห้าม |
| --- | --- | --- |
| `core/domain` | class ของแนวคิด AI-DLC (Stage, Profile, Gate, ReworkCase, Term …) immutable ไม่รู้จัก React | import จาก features, React |
| `core/data` | เนื้อหาเป็น plain object (`*Props`) | logic |
| `core/catalog` | ตรวจ reference แล้วสร้าง `AidlcCatalog` ที่ค้นหาได้เร็ว | import จาก features |
| `features/*` | หนึ่งโฟลเดอร์ต่อหนึ่ง feature มี `model/` (logic ล้วน) กับ `components/` (React) | ให้ `model/` import React |
| `shared/ui` | component เล็กที่ไม่รู้จัก domain | import จาก features |

## Feature-first

แต่ละ feature อยู่ในโฟลเดอร์ของตัวเอง และ export ผ่าน `index.ts` เท่านั้น

```text
src/features/<feature>/
  model/        logic ล้วน test ได้โดยไม่ต้องมี DOM
  components/   React component + CSS Module
  hooks/        (ถ้ามี) React hook
  index.ts      public API ของ feature
```

| Feature | Model | Component |
| --- | --- | --- |
| explorer | `ExplorerState`, `ExplorerActions`, `Selection` | `ExplorerPage`, `Legend` |
| filters | — | `FilterBar`, `ProfileFilter`, `RoleFilter`, `DocumentSearchBox` |
| flow | `StageHighlighter` | `FlowBoard`, `PhaseSection`, `StageCard`, `GateMarker` |
| glossary | — | `ConceptBar`, `UnitKindTable` |
| rework | `ArrowRouter`, `AnchorLocator` | `ReworkList`, `ReworkArrows` |
| search | `DocumentSearch`, `SearchResult` | — |
| details | `DetailResolver`, `DetailView` | `DetailPanel` + panel ย่อย 7 ตัว |

## Data flow

state ทั้งหมดอยู่ใน `ExplorerState` ตัวเดียว ทุก component อ่านจากมันแล้วส่ง action กลับ

```mermaid
sequenceDiagram
  actor User
  participant C as Component
  participant A as ExplorerActions
  participant S as ExplorerState
  participant M as Model (Highlighter / Resolver)
  User->>C: คลิก stage / profile / role
  C->>A: actions.selectStage("2.7")
  A->>S: state.select(...) คืน state ใหม่
  S-->>C: React re-render
  C->>M: highlightOf(stage, state) / resolve(state)
  M-->>C: StageHighlight / DetailView
```

## Design pattern ที่ใช้

| Pattern | ที่ไหน | ทำไม |
| --- | --- | --- |
| Factory + validation | `CatalogFactory` | ตรวจ reference ข้ามไฟล์ข้อมูลทั้งหมดครั้งเดียวตอนโหลด และรายงานทุกปัญหาพร้อมกัน |
| Aggregate / Repository | `AidlcCatalog` | จุดเดียวที่ค้นข้อมูล มี `Map` index ทำให้ lookup เป็น O(1) |
| Immutable value object | `ExplorerState`, domain classes | state เปลี่ยนแบบคาดเดาได้ เทียบ reference ได้ |
| Command object | `ExplorerActions` | callback ที่ bind แล้ว ส่งต่อให้ component ได้ตรง ๆ |
| Chain of responsibility | `DetailResolver` | ลำดับว่า panel ไหนชนะชัดเจน เพิ่ม step ใหม่ได้โดยไม่แก้ step เดิม |
| Discriminated union | `Selection`, `DetailView` | TypeScript บังคับให้จัดการทุกกรณี |
| Strategy (geometry) | `ArrowRouter` + `AnchorLocator` | แยกการวัด DOM ออกจากการคำนวณเส้น test เส้นได้โดยไม่ต้องมี DOM |
