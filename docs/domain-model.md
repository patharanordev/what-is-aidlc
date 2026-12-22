# Domain model

ทุก class อยู่ใน `src/core/domain` หนึ่งไฟล์หนึ่ง class รับ `XxxProps` (plain object) ใน constructor แล้ว immutable หลังจากนั้น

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
  class Phase { id label name color }
  class Stage {
    id phaseId documents roles
    isInitialization
    involvesAny(roles)
    matchingDocuments(query)
    compare(a, b)$
  }
  class Profile { key stageIds stageCount runs(id) }
  class Gate { afterPhase closingStageId isVerification statusFor(profile) }
  class ReworkCase { fromStageId toStageIds touches(id) isSelfLoop(id) }
  class Term { key stageIds relatesTo(id) }
  class UnitKind
  class SharedDocument { matches(query) }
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
```

## กติกาสำคัญ

| กติกา | อยู่ที่ |
| --- | --- |
| stage id รูปแบบ `<phase>.<n>` และ phase ต้องเป็น 0–4 | `Stage` constructor |
| เรียง stage แบบตัวเลข (`2.9` ก่อน `2.10`) | `Stage.compare` |
| phase 0 รันทุก profile | `Profile.runs` |
| profile ห้ามมี stage ซ้ำ | `Profile` constructor |
| verification gate ทำงานก็ต่อเมื่อ profile รัน stage ปิดเฟส | `Gate.statusFor` |
| rework ต้องมีปลายทางอย่างน้อยหนึ่ง stage | `ReworkCase` constructor |
| ทุก id ที่อ้างถึงต้องมีจริง, role ต้องอยู่ในรายการ | `CatalogFactory` |

## ทำไมต้องผ่าน CatalogFactory

`CatalogFactory.create(data)` สร้าง object ทุกตัว เก็บ error ทุกจุดไว้ แล้วโยน `CatalogValidationError` ที่มี `issues` ครบในครั้งเดียว ข้อมูลผิดจึงพังตั้งแต่ตอน test หรือ build ไม่ใช่ตอนผู้ใช้คลิก

```mermaid
flowchart LR
  data[CatalogData<br/>plain objects] --> factory[CatalogFactory]
  factory -->|สร้าง class| objs[Stage, Profile, …]
  factory -->|ตรวจ| checks{reference ครบ?}
  checks -->|ไม่ครบ| err[CatalogValidationError<br/>issues ทั้งหมด]
  checks -->|ครบ| catalog[AidlcCatalog<br/>+ Map index]
```
