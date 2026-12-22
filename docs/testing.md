# Testing

ใช้ [Vitest](https://vitest.dev) กับ [Testing Library](https://testing-library.com) และเขียน test ก่อนโค้ดเสมอ (TDD)

## โครงสร้าง

`tests/` จัดโฟลเดอร์เหมือน `src/` ไฟล์ test ตั้งชื่อตาม class หรือ component ที่ test

| ชนิด | ตัวอย่าง | Environment |
| --- | --- | --- |
| Domain / model | `tests/core/domain/Stage.test.ts`, `tests/features/details/DetailResolver.test.ts` | node (ค่าเริ่มต้น เร็ว) |
| Component | `tests/features/flow/StageCard.test.tsx` | jsdom (ใส่ `// @vitest-environment jsdom` บรรทัดแรก) |
| Integration | `tests/features/explorer/ExplorerPage.test.tsx` | jsdom ใช้ข้อมูลจริง |
| Content guard | `tests/core/catalog/defaultCatalog.test.ts` | ตรวจจำนวน stage, profile, gate ของข้อมูลจริง |

model test ใช้ `tests/fixtures/catalogFixture.ts` ซึ่งเป็น catalog เล็กที่เขียนมือ เพื่อไม่ให้ test พังเมื่อเนื้อหาจริงเปลี่ยน

## รอบ TDD

```mermaid
flowchart LR
  red[เขียน test ที่ fail] --> green[เขียนโค้ดน้อยที่สุดให้ผ่าน] --> refactor[ปรับโค้ดให้อ่านง่าย test ยังผ่าน] --> red
```

## คำสั่ง

| คำสั่ง | ทำอะไร |
| --- | --- |
| `npm test` | รัน test ทั้งหมดครั้งเดียว |
| `npm run test:watch` | รันซ้ำเมื่อไฟล์เปลี่ยน |
| `npm run typecheck` | ตรวจ type |
| `npm run loc` | ตรวจว่าไม่มีไฟล์เกิน 500 บรรทัด |
| `npm run check` | รวม typecheck + test + loc ก่อน commit |
