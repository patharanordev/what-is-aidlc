import type { DocumentSampleProps } from "@/core/domain";

/** Samples for space-level files shared by every intent: code knowledge, team memory and knowledge. */
export const spaceSamples: readonly DocumentSampleProps[] = [
  {
    documents: ["codekb/<repo>/architecture.md", "codekb/<repo>/"],
    files: [
      {
        path: "aidlc/spaces/default/codekb/inventory-api/architecture.md",
        fidelity: "named",
        note: { en: "One of the 9 reverse-engineering files for a repo. Lives at space level, so every intent reuses it.", th: "1 ใน 9 ไฟล์ที่ได้จาก reverse engineering ของ repo อยู่ระดับ space จึงใช้ซ้ำได้ทุก intent" },
        content: `# Architecture: inventory-api

## Overview
A single Node.js service exposing a REST API over PostgreSQL.

## Layers
| Layer | Folder | Responsibility |
|---|---|---|
| HTTP | \`src/routes/\` | Request parsing, validation, status codes |
| Service | \`src/services/\` | Business rules (stock reservation, reorder) |
| Data | \`src/repositories/\` | SQL via a query builder |

## Data flow
\`\`\`mermaid
flowchart LR
  Client --> Routes --> Services --> Repositories --> DB[(PostgreSQL)]
\`\`\`

## Notable decisions
- No message queue yet; reorder alerts are sent synchronously.
`,
      },
      {
        path: "aidlc/spaces/default/codekb/inventory-api/reverse-engineering-timestamp.md",
        fidelity: "named",
        note: { en: "When the repo was last scanned and what the scan covered; decides whether the codekb is still current.", th: "บอกว่าสแกน repo ครั้งล่าสุดเมื่อไหร่และครอบคลุมอะไร ใช้ตัดสินว่า codekb ยังใหม่พอไหม" },
        content: `# Reverse engineering timestamp

- **Last scan**: 2026-10-13T03:12:44Z
- **Scan type**: full
- **Commit**: 4e1c9ab
- **Covered**: src/, migrations/, package.json
- **Skipped**: node_modules/, dist/
`,
      },
    ],
  },
  {
    documents: ["knowledge/, memory/team.md, memory/project.md"],
    files: [
      {
        path: "aidlc/spaces/default/memory/project.md",
        fidelity: "documented",
        note: { en: "Practices this project learned, under ## headings. Each bullet ends with (learned date) and a hidden cid comment. The AI reads this file every time.", th: "กติกาเฉพาะโปรเจกต์ที่เรียนรู้มา ใต้หัวข้อ ## แต่ละข้อมี (learned วันที่) และ comment cid ซ่อนอยู่ ไฟล์นี้ AI อ่านทุกครั้ง" },
        content: `# Project practices

## Way of Working
- Keep each Bolt small enough to review in one sitting (learned 2026-10-14) <!-- cid:7f3a91 -->

## Testing Posture
- Every new endpoint gets one contract test before code (learned 2026-10-21) <!-- cid:a40c22 -->

## Code Style
- Return \`Result<T, AppError>\` from service methods; never throw across layers (learned 2026-10-21) <!-- cid:c19e07 -->

## Corrections
- Stock quantities are integers; do not model them as decimals (learned 2026-10-15) <!-- cid:5e8b13 -->
`,
      },
      {
        path: "aidlc/spaces/default/memory/team.md",
        fidelity: "documented",
        note: { en: "Practices the team affirmed, same shape as project.md. Shared by every intent of the team.", th: "กติกาที่ทีมยืนยันแล้ว รูปแบบเดียวกับ project.md ใช้ข้ามทุก intent ของทีม" },
        content: `# Team practices

## Deployment
- We always squash-merge to main (learned 2026-09-02) <!-- cid:1b77d0 -->

## Code Review
- A second engineer approves any change to the database schema (learned 2026-09-02) <!-- cid:9d02ee -->
`,
      },
      {
        path: "aidlc/spaces/default/knowledge/aidlc-shared/warehouse-glossary.md",
        fidelity: "named",
        note: { en: "Free-form team knowledge written by people. The folder starts empty.", th: "ความรู้ของทีมที่คนเขียนเองแบบอิสระ ระบบสร้างโฟลเดอร์ว่างไว้ให้" },
        content: `# Warehouse glossary (team notes)

- **SKU**: one sellable item variant.
- **On hand**: units physically in the warehouse.
- **Reserved**: units promised to open orders but not yet shipped.
- **Available**: on hand minus reserved.
`,
      },
    ],
  },
];
