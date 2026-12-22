import type { DocumentSampleProps } from "@/core/domain";

/** Samples for Construction documents. */
export const constructionSamples: readonly DocumentSampleProps[] = [
  {
    documents: ["code-generation-plan.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/construction/stock-service/code-generation/code-generation-plan.md",
        fidelity: "named",
        note: { en: "Numbered code steps, under a folder named after the unit.", th: "แผนเขียนโค้ดเป็นขั้นตอนมีเลขลำดับ อยู่ใต้โฟลเดอร์ชื่อ unit" },
        content: `# Code Generation Plan — stock-service

1. Add migration \`0007_reservations.sql\`.
2. Write failing contract tests for reserve and release.
3. Add \`ReservationRepository\`.
4. Add \`ReservationService.reserve()\` with a row lock on the SKU.
5. Add routes \`POST /reservations\` and \`DELETE /reservations/{id}\`.
6. Run \`npm test\` and record results.
`,
      },
    ],
  },
  {
    documents: ["code-summary.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/construction/stock-service/code-generation/code-summary.md",
        fidelity: "named",
        note: { en: "Summary of the files changed in the real code.", th: "สรุปไฟล์ที่เปลี่ยนในโค้ดจริง" },
        content: `# Code Summary — stock-service

## Files changed
| File | Change |
|---|---|
| migrations/0007_reservations.sql | new table \`reservations\` |
| src/repositories/ReservationRepository.ts | new |
| src/services/ReservationService.ts | new; locks the SKU row during reserve |
| src/routes/reservations.ts | new endpoints |
| test/contract/reservations.test.ts | new |

## Notes
- Concurrency is handled with \`SELECT ... FOR UPDATE\`, so the second request for the last unit gets 409 (FR-2).
`,
      },
    ],
  },
  {
    documents: ["traceability.json"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/construction/stock-service/code-generation/traceability.json",
        fidelity: "guessed",
        note: { en: "Links requirement → story → files → tests. File name from the docs; the structure is our guess.", th: "โยง requirement → story → ไฟล์ → test ชื่อไฟล์ตามเอกสาร โครงข้างในเป็นการเดา" },
        content: `{
  "unit": "stock-service",
  "links": [
    {
      "requirement": "FR-2",
      "story": "US-2",
      "files": [
        "src/services/ReservationService.ts",
        "src/routes/reservations.ts"
      ],
      "tests": [
        "test/contract/reservations.test.ts"
      ]
    },
    {
      "requirement": "FR-3",
      "story": "US-3",
      "files": [
        "src/services/ReservationService.ts"
      ],
      "tests": [
        "test/contract/reservations.test.ts"
      ]
    }
  ]
}
`,
      },
    ],
  },
  {
    documents: ["source-manifest.json"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/construction/stock-service/code-generation/source-manifest.json",
        fidelity: "guessed",
        note: { en: "Files the unit touched; the engine needs it. The structure is our guess.", th: "รายการไฟล์ที่ unit แตะ engine ต้องใช้ โครงข้างในเป็นการเดา" },
        content: `{
  "unit": "stock-service",
  "repo": "inventory-api",
  "baseCommit": "4e1c9ab",
  "files": [
    {
      "path": "migrations/0007_reservations.sql",
      "status": "added"
    },
    {
      "path": "src/repositories/ReservationRepository.ts",
      "status": "added"
    },
    {
      "path": "src/services/ReservationService.ts",
      "status": "added"
    },
    {
      "path": "src/routes/reservations.ts",
      "status": "added"
    },
    {
      "path": "test/contract/reservations.test.ts",
      "status": "added"
    }
  ]
}
`,
      },
    ],
  },
  {
    documents: ["test-results.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/construction/build-and-test/test-results.md",
        fidelity: "named",
        note: { en: "Test run results: passed, failed and coverage.", th: "ผลรันเทส จำนวนผ่าน/ไม่ผ่าน และ coverage" },
        content: `# Test Results

- **Command**: npm test
- **Run**: 2026-10-22T09:30:12Z
- **Result**: 47 passed, 0 failed
- **Coverage**: 81% → 84%

## New tests
- test/contract/reservations.test.ts — 6 passed
`,
      },
    ],
  },
];
