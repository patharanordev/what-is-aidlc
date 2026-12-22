import type { DocumentSampleProps } from "@/core/domain";

/** Samples for Ideation documents. */
export const ideationSamples: readonly DocumentSampleProps[] = [
  {
    documents: ["intent-capture-questions.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/ideation/intent-capture/intent-capture-questions.md",
        fidelity: "documented",
        note: { en: "Question format used by every stage: ## Q1. [Role], options A–D plus X) Other, then the [Answer]: line people fill in.", th: "รูปแบบคำถามของทุก stage: ## Q1. [บทบาท] ตัวเลือก A–D และ X) Other ตามด้วย [Answer]: ที่คนกรอก" },
        content: `# Intent Capture — Questions

## Sources
- [desc] Original request: "Build a REST API for inventory management"
- [scope] Scope chosen: feature

## Q1. [Product Owner] Who uses this API first?
A) The web storefront
B) Warehouse staff through an internal tool
C) Partner systems (B2B)
D) All of the above at once
X) Other (please specify)

[Answer]: B

## Q2. [Product Owner] What must be true at launch?
A) Read stock levels only
B) Read stock and reserve stock for orders
C) Full stock movements (receive, reserve, ship, adjust)
D) Everything in C plus reporting
X) Other (please specify)

[Answer]: B

## Q3. [Developer] Should it live in the existing inventory-api repo?
A) Yes, extend the existing service
B) No, start a new service
C) Unsure — decide in Inception
X) Other (please specify)

[Answer]: A

## Confirmation
Does this capture your intent correctly?

[Answer]: Yes
`,
      },
    ],
  },
  {
    documents: ["intent-statement.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/ideation/intent-capture/intent-statement.md",
        fidelity: "documented",
        note: { en: "The stage's output. Every claim carries a source tag such as [desc] or [Q1] so you can trace where it came from.", th: "ผลลัพธ์ของ stage ทุกข้ออ้างมีแท็กที่มา เช่น [desc] หรือ [Q1] เพื่อย้อนดูได้ว่ามาจากไหน" },
        content: `# Intent Statement

## Problem
Warehouse staff check stock in a spreadsheet, so orders get promised stock that is already gone. [desc] [Q1]

## Target Customer
Warehouse staff using an internal tool. [Q1]

## Desired Outcome
Staff can see live stock per SKU and reserve it for an order, with no double-booking. [Q2]

## Success Measures
- Double-booked orders drop to zero within one month of launch.
- Stock lookups answer in under 200 ms at p95.

## Assumptions & Open Questions
- Assumes one warehouse for now. [Q2]
- Open: do returns add stock back automatically?
`,
      },
    ],
  },
];
