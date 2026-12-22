# Content

เนื้อหาทั้งหมดอยู่ใน `src/core/data` เป็น plain object ที่มี type ตรงกับ `XxxProps` ของ domain

| ไฟล์ | เนื้อหา |
| --- | --- |
| `phases.data.ts` | 5 phase |
| `stages/<phase>.data.ts` | stage ของแต่ละ phase (รวม 33) |
| `profiles.data.ts` | 11 profile และ stage ที่รัน (ไม่ต้องใส่ phase 0) |
| `gates.data.ts` | ขอบเขตระหว่าง phase และ stage ที่ปิดเฟส |
| `rework.data.ts` | เคสผิดพลาดและทางย้อนกลับ |
| `terms.data.ts` | คำศัพท์ใน concept bar |
| `unitKinds.data.ts` | ชนิดของ unit |
| `sharedDocuments.data.ts` | ไฟล์ที่ใช้ร่วมทุก stage |
| `roles.data.ts` | role ที่ใช้กรอง |

## แหล่งข้อมูล

- [AI-DLC Workflows v2 docs](https://awslabs.github.io/aidlc-workflows/) (Phases and Stages, Artifacts Reference, Glossary, Workflow Profiles, Stage Protocol)
- [AI-DLC Method Definition (whitepaper)](https://prod.d13rzhkk8cj2z0.amplifyapp.com/)

column "คนทำอะไร" และ role เป็นการ map ที่แนะนำ ไม่ใช่ข้อกำหนดของ framework ความหมายของ unit kind เป็นการตีความ เพราะ docs ไม่ได้นิยามไว้

## เพิ่มหรือแก้เนื้อหา

1. แก้ไฟล์ใน `src/core/data`
2. รัน `npm test` ถ้า id ผิดหรือ role ไม่มีในรายการ `CatalogFactory` จะบอกทุกจุดใน error เดียว
3. ถ้าเปลี่ยนจำนวน stage หรือ profile ให้แก้ตัวเลขที่คาดไว้ใน `tests/core/catalog/defaultCatalog.test.ts` ด้วย

```mermaid
flowchart LR
  edit[แก้ src/core/data] --> test[npm test]
  test -->|CatalogValidationError| fix[แก้ id / role ตามรายการ issues]
  fix --> test
  test -->|ผ่าน| done[npm run build]
```
