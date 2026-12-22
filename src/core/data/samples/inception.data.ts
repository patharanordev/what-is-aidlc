import type { DocumentSampleProps } from "@/core/domain";

/** Samples for Inception documents. */
export const inceptionSamples: readonly DocumentSampleProps[] = [
  {
    documents: ["requirements.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/requirements-analysis/requirements.md",
        fidelity: "named",
        note: { en: "File name from the docs. The FR-1 style ids are this example's own; the docs do not set an id format.", th: "ชื่อไฟล์ตามเอกสาร รูปแบบ ID แบบ FR-1 เป็นของตัวอย่างนี้เอง เอกสารไม่ได้กำหนด" },
        content: `# Requirements

## Functional
- **FR-1 Track stock per SKU** — The API returns on hand, reserved and available units for a SKU. [intent-statement]
- **FR-2 Reserve stock for an order** — A reservation lowers available units. If not enough units are available, the API returns 409. [Q2]
- **FR-3 Release on cancel** — Cancelling an order releases its reservation immediately. [Q1]
- **FR-4 Low-stock alert** — When available units fall below the SKU's reorder level, staff are notified.

## Non-functional
- **NFR-1 Latency** — Stock lookups answer in under 200 ms at p95.

## Out of scope
- Multiple warehouses.
- Purchasing and supplier orders.
`,
      },
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/requirements-analysis/requirements-analysis-questions.md",
        fidelity: "documented",
        note: { en: "This stage's questions. The file is always named {stage}-questions.md.", th: "ไฟล์คำถามของ stage นี้ ชื่อเป็น {stage}-questions.md เสมอ" },
        content: `# Requirements Analysis — Questions

## Q1. [Product Owner] When an order is cancelled, what happens to its reservation?
A) Released immediately
B) Released after 24 hours
C) Released by staff manually
X) Other (please specify)

[Answer]: A

## Q2. [Developer] How should two reservations for the last unit be handled?
A) First request wins; the second gets 409 Conflict
B) Queue the second request
C) Allow overbooking and flag it
X) Other (please specify)

[Answer]: A
`,
      },
    ],
  },
  {
    documents: ["mockups-preview.html"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/refined-mockups/mockups-preview.html",
        fidelity: "named",
        note: { en: "The only .html file in a record; there only when the intent has screens.", th: "ไฟล์ .html ไฟล์เดียวใน record มีเมื่อ intent มีหน้าจอ" },
        content: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>Mockups preview — Stock lookup</title>
<style>body{font-family:system-ui;margin:24px;color:#222}.screen{border:1px solid #ccc;border-radius:8px;padding:16px;max-width:360px}
input{box-sizing:border-box;width:100%;padding:8px;margin:8px 0}table{width:100%;border-collapse:collapse}td{padding:6px;border-top:1px solid #eee}</style></head>
<body>
<h1>Screen 1 — Stock lookup</h1>
<div class="screen">
  <label>SKU <input value="SKU-1042"></label>
  <table><tr><td>On hand</td><td>120</td></tr><tr><td>Reserved</td><td>35</td></tr><tr><td><b>Available</b></td><td><b>85</b></td></tr></table>
  <button>Reserve for order…</button>
</div>
</body></html>
`,
      },
    ],
  },
  {
    documents: ["unit-of-work.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/units-generation/unit-of-work.md",
        fidelity: "named",
        note: { en: "Work split into units, each with the requirements and stories it owns.", th: "แตกงานเป็น unit พร้อม requirement และ story ที่รับผิดชอบ" },
        content: `# Units of Work

## 1. stock-service
- **Purpose**: Stock levels and reservations.
- **Requirements**: FR-1, FR-2, FR-3, NFR-1
- **Stories**: US-1, US-2, US-3

## 2. alert-service
- **Purpose**: Low-stock notifications.
- **Requirements**: FR-4
- **Stories**: US-4
- **Depends on**: stock-service
`,
      },
    ],
  },
  {
    documents: ["bolt-plan.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/delivery-planning/bolt-plan.md",
        fidelity: "named",
        note: { en: "The Bolt plan; each Bolt has a definition of done.", th: "แผน Bolt แต่ละอันมี definition of done" },
        content: `# Bolt Plan

## Bolt 1 — stock-service: read stock
- **Scope**: FR-1
- **Definition of done**: \`GET /skus/{sku}/stock\` returns on hand, reserved, available; contract test passes.

## Bolt 2 — stock-service: reservations
- **Scope**: FR-2, FR-3
- **Definition of done**: reserve and release endpoints; concurrent reservation test returns one 201 and one 409.

## Bolt 3 — alert-service
- **Scope**: FR-4
- **Definition of done**: alert sent when available < reorder level; covered by an integration test.
`,
      },
    ],
  },
];
