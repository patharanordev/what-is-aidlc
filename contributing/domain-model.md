# Domain model

Every class lives in `src/core/domain`, one class per file. Each takes a plain `XxxProps` object in its constructor and is immutable afterwards. Human-readable fields are `LocalizedText` (see [i18n.md](i18n.md)).

```mermaid
classDiagram
  class AidlcCatalog {
    phases, stages, profiles, gates
    reworkCases, terms, unitKinds, sharedDocuments
    stage(id) findStage(id)
    stagesOf(phase) gateAfter(phase)
    profilesRunning(id) reworkCasesTouching(id)
    termsFor(id) stagesInvolving(roles, profile)
  }
  class Phase { id name description color }
  class Stage {
    id phaseId documents roles
    condition humanDuty note
    isInitialization
    involvesAny(roles)
    matchingDocuments(query)
    compare(a, b)$
  }
  class Profile { key stageIds stageCount useWhen avoidWhen runs(id) }
  class Gate { afterPhase label closingStageId isVerification statusFor(profile) }
  class ReworkCase { title fromStageId toStageIds touches(id) isSelfLoop(id) }
  class Term { key title stageIds relatesTo(id) }
  class UnitKind { key meaning effect }
  class SharedDocument { path scope purpose matches(query) }
  class LocalizedText { in(locale) same(text)$ }
  AidlcCatalog "1" o-- "5" Phase
  AidlcCatalog "1" o-- "33" Stage
  AidlcCatalog "1" o-- "11" Profile
  AidlcCatalog o-- Gate
  AidlcCatalog o-- ReworkCase
  AidlcCatalog o-- Term
  AidlcCatalog o-- UnitKind
  AidlcCatalog o-- SharedDocument
  Profile ..> Stage : stageIds
  Gate ..> Stage : closingStageId
  ReworkCase ..> Stage : from / to
  Term ..> Stage : stageIds
  Stage ..> LocalizedText
```

## Rules

| Rule | Enforced in |
| --- | --- |
| Stage ids look like `<phase>.<n>` and the phase is 0–4 | `Stage` constructor |
| Stages sort numerically (`2.9` before `2.10`) | `Stage.compare` |
| Phase 0 runs in every profile | `Profile.runs` |
| A profile lists no stage twice | `Profile` constructor |
| A verification gate runs only if the profile runs the phase's closing stage | `Gate.statusFor` |
| A rework case has at least one target stage | `ReworkCase` constructor |
| Localized text always has English | `LocalizedText` constructor |
| Every referenced id exists and every role is listed | `CatalogFactory` |

## Why everything goes through CatalogFactory

`CatalogFactory.create(data)` builds every object, collects every error and throws one `CatalogValidationError` whose `issues` list all of them. Bad data fails in tests or at build time, not when a user clicks.

```mermaid
flowchart LR
  data[CatalogData<br/>plain objects] --> factory[CatalogFactory]
  factory -->|builds| objs[Stage, Profile, …]
  factory -->|checks| checks{references OK?}
  checks -->|no| err[CatalogValidationError<br/>all issues]
  checks -->|yes| catalog[AidlcCatalog<br/>+ Map indexes]
```
