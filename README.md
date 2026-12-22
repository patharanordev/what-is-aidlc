# What is AI-DLC

เว็บแบบ interactive ที่อธิบาย **AI-DLC (AI-Driven Development Lifecycle)** ทุก stage ตั้งแต่ต้นจนจบ ว่าแต่ละ stage ได้เอกสารอะไร ใคร (AI agent และคน) ทำอะไร และถ้าผิดพลาดต้องย้อนกลับไปที่ไหน อิงเครื่องมือ [awslabs/aidlc-workflows](https://github.com/awslabs/aidlc-workflows) v2 และ whitepaper *AI-DLC Method Definition*

## Features

- **Flow ทั้ง 5 phase, 33 stage** คลิก stage เพื่อดูเงื่อนไข เอกสาร agent และคนที่เกี่ยวข้อง
- **เลือก profile** (11 แบบ เช่น feature, bugfix, poc) แล้วดูว่ารัน stage ไหน ได้เอกสารอะไร และมี verification gate ไหน
- **กรองตาม role** (เลือกได้หลาย role) เพื่อดูว่าคนนั้นต้องเข้า stage ไหน
- **ค้นชื่อเอกสาร** แล้วไฮไลต์ stage ที่สร้างเอกสารนั้น
- **เคสผิดพลาด 15 เคส** พร้อมเส้นชี้ทางย้อนกลับ
- **แนวคิดหลัก** Intent → Unit → Story → Bolt, unit kinds และความต่างระหว่าง whitepaper กับ v2
- รองรับมือถือ (panel เป็น bottom sheet) และ dark mode

## Usage

1. เปิดหน้าเว็บ (ดู [Install](#install))
2. คลิกการ์ด **stage** หรือคำใน **แนวคิดหลัก** เพื่อดูรายละเอียดใน panel ด้านขวา
3. เลือก **Profile** ด้านบน stage ที่ไม่รันจะจางลง
4. เลือก **Role** หรือพิมพ์ชื่อเอกสารในช่อง **ค้นเอกสาร**
5. คลิกปุ่มใน **เคสผิดพลาดและทางย้อนกลับ** เพื่อดูเส้นย้อนกลับ

## Prerequisites

- Node.js 20.9 ขึ้นไป
- npm 10 ขึ้นไป

## Install

```bash
npm install
npm run dev          # http://localhost:3000
```

Build เป็น static site (ได้โฟลเดอร์ `out/` ไป host ที่ไหนก็ได้):

```bash
npm run build
npx serve out        # หรือ static server ใดก็ได้
```

ตรวจก่อน commit:

```bash
npm run check        # typecheck + test + ตรวจความยาวไฟล์
```

## Project structure

```text
src/
  app/          Next.js route และ layout
  core/         domain class, catalog, เนื้อหา AI-DLC
  features/     หนึ่งโฟลเดอร์ต่อ feature (model + components)
  shared/ui/    component เล็กที่ใช้ร่วม
tests/          test จัดโฟลเดอร์เหมือน src/
docs/           อธิบายการทำงาน พร้อม diagram
```

รายละเอียดอยู่ใน [docs/](docs/README.md) · หาไฟล์จากหน้าที่ได้ที่ [docs/source-index.md](docs/source-index.md) · วิธีร่วมพัฒนาอยู่ใน [CONTRIBUTING.md](CONTRIBUTING.md)

## License

[MIT](LICENSE)
