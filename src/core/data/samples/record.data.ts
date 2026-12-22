import type { DocumentSampleProps } from "@/core/domain";

/** Samples for files every intent record keeps: state, audit, verification, diaries and reviews. */
export const recordSamples: readonly DocumentSampleProps[] = [
  {
    documents: ["aidlc-state.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/aidlc-state.md",
        fidelity: "documented",
        note: { en: "The intent's main file: which phase and stage it is in. Six checkbox states: [ ] [-] [?] [R] [x] [S], and SKIP for stages outside the plan.", th: "ไฟล์หลักของ intent บอกว่าอยู่ phase/stage ไหน checkbox 6 แบบ: [ ] [-] [?] [R] [x] [S] และ SKIP สำหรับ stage ที่ไม่ได้อยู่ในแผน" },
        content: `# AI-DLC State

## Project Information
- **Project**: Build a REST API for inventory management
- **Project Type**: brownfield
- **Project Type Source**: workspace-detection
- **Scope**: feature
- **Start Date**: 2026-10-13
- **Active Agent**: aidlc-developer-agent

## Scope Configuration
- **Depth**: standard
- **Test Strategy**: tdd
- **Review Override**: none
- **Guard Policy**: default
- **Sensors**: on
- **Learnings**: on
- **Summary Confirmation**: on
- **Plan Approval**: required
- **Collaborators**: patha

## Workspace State
- **Project Root**: ../inventory-api
- **Languages**: TypeScript
- **Frameworks**: Fastify
- **Build System**: npm

## Execution Plan Summary
- **Total Stages**: 14
- **Completed**: 12
- **In Progress**: code-generation

## Runtime State
- **Revision Count**: 2
- **Construction Checkpoints**: on
- **Construction Verification Command**: npm test

## Phase Progress
- **Initialization**: Verified
- **Ideation**: Verified
- **Inception**: Verified
- **Construction**: Active
- **Operation**: Skipped

## Stage Progress

### IDEATION PHASE
- [x] intent-capture - EXECUTE
- [ ] market-research - SKIP
- [x] feasibility - EXECUTE
- [x] scope-definition - EXECUTE
- [ ] team-formation - SKIP
- [ ] rough-mockups - SKIP
- [x] approval-handoff - EXECUTE

### INCEPTION PHASE
- [x] practices-discovery - EXECUTE
- [x] requirements-analysis - EXECUTE
- [x] user-stories - EXECUTE
- [x] refined-mockups - EXECUTE
- [x] domain-design - EXECUTE
- [x] units-generation - EXECUTE
- [ ] contract-design - SKIP
- [x] delivery-planning - EXECUTE

### CONSTRUCTION PHASE
- [x] functional-design - EXECUTE
- [-] code-generation - EXECUTE
- [ ] build-and-test - EXECUTE

## Current Status
- **Lifecycle Phase**: CONSTRUCTION
- **Current Stage**: code-generation (stock-service)
- **Next Stage**: build-and-test
- **Status**: in progress
- **Last Updated**: 2026-10-22T08:41:05Z

## Session Resume Point
- **Last Completed Stage**: functional-design (stock-service)
- **Next Action**: finish Bolt 2 of stock-service
- **Pending Artifacts**: code-summary.md
`,
      },
    ],
  },
  {
    documents: ["audit/<host>-<clone>.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/audit/patha-laptop-7f3a.md",
        fidelity: "documented",
        note: { en: "Decision trail, one shard per machine, events separated by ---. STAGE_STARTED and RULE_LEARNED come from the docs; the other event names are our guess. What people type is not recorded.", th: "บันทึกการตัดสินใจ แยกไฟล์ตามเครื่อง (shard) แต่ละ event คั่นด้วย --- ชื่อ event STAGE_STARTED และ RULE_LEARNED มาจากเอกสาร ที่เหลือเป็นการเดา ข้อความที่คนพิมพ์ไม่ถูกบันทึก" },
        content: `## Stage Start
**Timestamp**: 2026-10-13T03:01:12Z
**Event**: STAGE_STARTED
**Stage**: intent-capture
**Agent**: aidlc-product-agent

---

## Question Answered
**Timestamp**: 2026-10-13T03:09:47Z
**Event**: QUESTION_ANSWERED
**Stage**: intent-capture
**Details**: Q2 answered with B
**Git Name**: patha

---

## Human Turn
**Timestamp**: 2026-10-13T03:15:02Z
**Event**: HUMAN_TURN
**Stage**: intent-capture
**Details**: person replied (text not recorded)

---

## Stage Approved
**Timestamp**: 2026-10-13T03:22:30Z
**Event**: STAGE_APPROVED
**Stage**: intent-capture
**Person Reply**: Approve
**Git Name**: patha

---

## Rule Learned
**Timestamp**: 2026-10-15T07:40:11Z
**Event**: RULE_LEARNED
**Stage**: requirements-analysis
**Candidate-ID**: c-0042
**Content-Hash**: 5e8b13d0
**Destination**: aidlc/spaces/default/memory/project.md
**Heading**: Corrections
**Source**: user_addition
`,
      },
    ],
  },
  {
    documents: ["project-description.json"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/project-description.json",
        fidelity: "named",
        note: { en: "The person's first request, kept exactly as typed. The field names are our guess.", th: "คำขอแรกของคน เก็บตามที่พิมพ์มาเป๊ะ ชื่อฟิลด์เป็นการเดา" },
        content: `{
  "request": "Build a REST API for inventory management",
  "receivedAt": "2026-10-13T02:58:10Z"
}
`,
      },
    ],
  },
  {
    documents: ["verification/phase-check-*.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/verification/phase-check-inception.md",
        fidelity: "named",
        note: { en: "Traceability check at a phase boundary, e.g. every requirement has a story and a unit.", th: "ตรวจ traceability ตอนข้าม phase เช่น requirement ทุกข้อมี story และ unit รองรับไหม" },
        content: `# Phase check: Inception → Construction

- **Checked**: 2026-10-18T10:02:55Z
- **Result**: PASS (1 warning)

## Traceability
| Requirement | Story | Unit | Status |
|---|---|---|---|
| FR-1 Track stock per SKU | US-1 | stock-service | covered |
| FR-2 Reserve stock for an order | US-2, US-3 | stock-service | covered |
| FR-3 Low-stock alert | US-4 | alert-service | covered |
| NFR-1 p95 under 200 ms | — | stock-service | warning: no story, covered by NFR stage |

## Gaps
- None blocking.
`,
      },
    ],
  },
  {
    documents: ["<stage>/memory.md", "inception/reverse-engineering/memory.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/ideation/intent-capture/memory.md",
        fidelity: "documented",
        note: { en: "The stage diary with four fixed headings. The AI writes it, people never edit it; at approval you choose which entries become practices.", th: "สมุดบันทึกของ stage มี 4 หัวข้อตายตัว AI เขียนเอง คนไม่แก้ ตอน approve จะถามว่าจะเก็บข้อไหนเป็นกติกาไหม" },
        content: `# Stage memory: intent-capture

## Interpretations
- 2026-10-13T03:11Z — Read "inventory management" as stock tracking, not purchasing.

## Deviations
- (none)

## Tradeoffs
- 2026-10-13T03:14Z — Chose to extend the existing repo (Q3 = A) over a new service: less setup, but couples releases.

## Open questions
- 2026-10-13T03:18Z — Do returns add stock back automatically?
`,
      },
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/inception/requirements-analysis/memory.md",
        fidelity: "documented",
        note: { en: "A stage with nothing to note still gets the file, with empty headings.", th: "stage ที่ไม่มีอะไรต้องจดก็ยังมีไฟล์ แต่หัวข้อว่าง" },
        content: `# Stage memory: requirements-analysis

## Interpretations
- 2026-10-15T07:02Z — Treated "reorder level" as a per-SKU number set by staff.

## Deviations
- (none)

## Tradeoffs
- (none)

## Open questions
- (none)
`,
      },
    ],
  },
  {
    documents: ["<stage>/reviews/review-NN.md"],
    files: [
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/ideation/intent-capture/reviews/review-01.md",
        fidelity: "guessed",
        note: { en: "Copy of the first review, numbered in order. The docs do not show what is inside.", th: "สำเนาผลรีวิวรอบที่ 1 เลขรันตามลำดับ เอกสารไม่ได้แสดงรูปแบบข้างใน" },
        content: `# Review 01 — intent-capture

- **Reviewer**: aidlc-reviewer-agent
- **Reviewed**: intent-statement.md
- **Timestamp**: 2026-10-13T03:20:04Z
- **Verdict**: changes requested

## Findings
1. **Success Measures** has no baseline for double-booked orders. Add the current monthly count.
2. **Assumptions** names one warehouse but the request does not say so. Mark it as an assumption to confirm.

## Evidence
- intent-statement.md, section "Success Measures"
- intent-capture-questions.md, Q2
`,
      },
      {
        path: "aidlc/spaces/default/intents/261013-inventory-api/ideation/intent-capture/reviews/review-02.md",
        fidelity: "guessed",
        note: { en: "Second review, after the fixes from review 01.", th: "รีวิวรอบที่ 2 หลังแก้ตามรอบแรก" },
        content: `# Review 02 — intent-capture

- **Reviewer**: aidlc-reviewer-agent
- **Reviewed**: intent-statement.md
- **Timestamp**: 2026-10-13T03:21:40Z
- **Verdict**: pass

## Findings
- Both findings from review 01 are resolved.
`,
      },
    ],
  },
];
