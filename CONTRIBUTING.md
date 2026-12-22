# Contributing

## Workflow

1. สร้าง branch จาก `main`
2. **เขียน test ก่อน** (red) → เขียนโค้ดให้ผ่าน (green) → refactor (ดู [docs/testing.md](docs/testing.md))
3. รัน `npm run check` ให้ผ่าน
4. ถ้าเพิ่มหรือย้ายไฟล์ ให้รัน `npm run index` เพื่ออัปเดต `docs/source-index.md`
5. เปิด PR พร้อมอธิบายว่าเปลี่ยนอะไรและทำไม

## Code conventions

| เรื่อง | กติกา |
| --- | --- |
| โครงสร้าง | feature-first: `src/features/<feature>/{model,components,hooks}` + `index.ts` · logic กลางอยู่ใน `src/core` ดู [docs/architecture.md](docs/architecture.md) |
| OOP | logic เป็น class, domain object immutable, รับ `XxxProps` ใน constructor |
| หนึ่งไฟล์ | หนึ่ง class หรือหนึ่ง component · ชื่อไฟล์ตรงกับชื่อที่ export |
| ความยาว | ไม่เกิน 500 บรรทัดต่อไฟล์ (`npm run loc`) · แยกไฟล์เมื่อหน้าที่เริ่มปนกัน |
| Naming | class / component `PascalCase` · ฟังก์ชันและตัวแปร `camelCase` · ไฟล์ข้อมูล `name.data.ts` · ชื่อบอกหน้าที่ เช่น `StageHighlighter`, `DetailResolver` |
| Comment | บรรทัดเดียวอธิบาย *ทำไม* หรือ *หน้าที่* ไม่ทวนสิ่งที่โค้ดบอกอยู่แล้ว |
| Import | import จาก `index.ts` ของ feature หรือ layer · `import type` สำหรับ type · ไม่เพิ่ม dependency ถ้าเขียนเองได้ในไม่กี่บรรทัด |
| ข้อผิดพลาด | ตรวจตั้งแต่ตอนสร้าง object (constructor / `CatalogFactory`) โยน error ที่บอกสาเหตุชัด |
| Styling | CSS Module ต่อ feature · ใช้ token จาก `src/app/globals.css` |
| ภาษา | ข้อความบนหน้าจอเป็นไทย · ชื่อในโค้ดและ comment เป็นอังกฤษ |

## แก้เนื้อหา AI-DLC

ดู [docs/content.md](docs/content.md)

## Commit message

ใช้ [Conventional Commits](https://www.conventionalcommits.org) เช่น `feat(flow): add gate tooltip`, `fix(catalog): reject unknown role`, `docs: explain rework routing`
