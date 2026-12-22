# Features

## Explorer state

`ExplorerState` เก็บทุกอย่างที่ผู้ใช้เลือก: profile, roles (`Set`), ข้อความค้นหา, selection และสถานะของ panel บนมือถือ ทุกเมธอดคืน instance ใหม่

| Action | ผล |
| --- | --- |
| `withProfile(key)` | เลือก profile, กดซ้ำ = ยกเลิก, ล้าง selection |
| `toggleRole(role)` | เพิ่มหรือเอา role ออก (เลือกได้หลายอัน) |
| `withQuery(text)` | เก็บข้อความดิบ, `searchTerm` คือค่าที่ trim แล้ว |
| `select(selection)` | เลือก stage / term / rework, เลือกซ้ำ = ยกเลิก |
| `dismiss()` | ปิด panel บนมือถือ จนกว่าจะมี interaction ถัดไป |

## Flow board

`StageHighlighter` คำนวณว่าการ์ดแต่ละใบต้องแสดงอย่างไร แล้ว `StageCard` ใส่ผลเป็น `data-*` attribute ให้ CSS ใช้

| Flag | เงื่อนไข | CSS |
| --- | --- | --- |
| `dimmed` | profile ที่เลือกไม่รัน stage นี้ | จาง + เส้นประ |
| `selected` | เป็น stage ที่เลือก หรืออยู่ใน term ที่เลือก | กรอบสี accent |
| `roleMatch` | role ที่เลือกมีส่วนใน stage | วงสีเข้ม |
| `documentMatch` | ชื่อเอกสารตรงกับคำค้น | ป้าย "พบเอกสาร" |
| `rework` | `from` / `to` / `self` ของเคสที่เลือก | สีส้ม + ป้าย |

Gate ระหว่างเฟสใช้ `Gate.statusFor(profile)`: `neutral` (ไม่ได้เลือก profile), `active`, `skipped` (profile ไม่รัน stage ปิดเฟส)

## Rework arrows

เส้นต้องไม่ตัดผ่านการ์ด จึงเดินใน gutter ด้านขวาของกล่อง phase

```mermaid
flowchart LR
  click[เลือกเคส] --> locate[AnchorLocator<br/>วัดขอบขวาของ phase<br/>ที่ความสูงกลางการ์ด]
  locate --> route[ArrowRouter<br/>สร้าง SVG path]
  route --> svg[ReworkArrows วาดใน overlay]
  resize[resize / ResizeObserver] --> locate
```

- เส้นปกติ: ออกจากขอบ → ลงไปใน lane ของ gutter → กลับเข้าขอบที่ปลายทาง
- ปลายทางหลายจุด: lane ถัดไปขยับออกทีละ `spacing`
- ปลายทางเป็น stage เดิม: วาด loop เล็ก

## Detail panel

`DetailResolver` เป็น chain of responsibility ตัวแรกที่ตอบได้ชนะ

```mermaid
flowchart TD
  s[ExplorerState] --> sel{มี selection?}
  sel -->|stage / term / rework| v1[panel ของสิ่งนั้น]
  sel -->|ไม่มี หรือ key ไม่รู้จัก| q{มีคำค้น?}
  q -->|มี| v2[ผลค้นหา]
  q -->|ไม่มี| r{เลือก role?}
  r -->|ใช่| v3[stage ของ role]
  r -->|ไม่| p{เลือก profile?}
  p -->|ใช่| v4[สรุป profile + เอกสารทั้งหมด]
  p -->|ไม่| v5[วิธีใช้]
```

ลิงก์ใน panel เรียก `onNavigate(selection)` เปลี่ยน selection แทนการเปลี่ยน URL

## Responsive

| จอ | Layout |
| --- | --- |
| > 900px | 2 คอลัมน์ panel ติดด้านขวา (sticky ใต้ header) |
| ≤ 900px | คอลัมน์เดียว chip เลื่อนแนวนอน panel เป็น bottom sheet มีปุ่ม "ปิด" |
