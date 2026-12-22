import type { ReworkCaseProps } from "@/core/domain";

/** Failure scenarios and where the work goes back to. */
export const reworkCases: readonly ReworkCaseProps[] = [
  {
    key: "gate",
    title: {
      en: "Documents are wrong while still at the gate",
      th: "เอกสารไม่ตรงตอนยังอยู่ที่ gate",
    },
    fromStageId: "2.3",
    toStageIds: ["2.3"],
    effect: {
      en: "Request Changes → the stage becomes [R] Revising, is fixed and the gate reopens; every round is kept in reviews/review-NN.md; from the 3rd round Accept as-is is offered",
      th: "กด Request Changes → stage เป็น [R] Revising แก้แล้วเปิด gate ใหม่ ทุกรอบเก็บใน reviews/review-NN.md ครบ 3 รอบมีตัวเลือก Accept as-is",
    },
    decider: {
      en: "Stage owner",
      th: "เจ้าของ stage",
    },
    example: {
      en: "Example at 2.3 · applies to every stage",
      th: "ตัวอย่างที่ 2.3 · ใช้ได้กับทุก stage",
    },
  },
  {
    key: "major",
    title: {
      en: "A misunderstanding that affects earlier stages (major)",
      th: "เข้าใจผิดจนกระทบ stage ก่อนหน้า (major)",
    },
    fromStageId: "3.1",
    toStageIds: ["2.3"],
    effect: {
      en: "The AI runs an impact analysis as questions; once approved, affected stages re-run in order · old documents are archived before being overwritten",
      th: "AI ทำ impact analysis เป็นคำถาม อนุมัติแล้ว re-run stage ที่โดนตามลำดับ · archive เอกสารเดิมก่อนเขียนทับ",
    },
    decider: {
      en: "Tech Lead and PO",
      th: "Tech Lead กับ PO",
    },
    example: {
      en: "Example: at 3.1 a requirement turns out to be misread",
      th: "ตัวอย่าง: เจอตอน 3.1 ว่า requirement ตีความผิด",
    },
  },
  {
    key: "scope",
    title: {
      en: "Requirements don't match, or scope changed",
      th: "ไม่ตรง requirement หรือ scope เปลี่ยน",
    },
    fromStageId: "3.5",
    toStageIds: ["2.3", "2.9"],
    effect: {
      en: "A Change Request is logged in the audit, then planning is redone at 2.3 or 2.9 · use scope recompose to change the stage set",
      th: "บันทึก Change Request ลง audit แล้ววางแผนใหม่ที่ 2.3 หรือ 2.9 · ถ้าต้องเปลี่ยนชุด stage ใช้ scope recompose",
    },
    decider: {
      en: "PO (and Sponsor if it exceeds the original scope)",
      th: "PO (และ Sponsor ถ้าเกิน scope เดิม)",
    },
  },
  {
    key: "arch",
    title: {
      en: "The architecture doesn't work in practice",
      th: "Architecture ใช้งานจริงไม่ได้",
    },
    fromStageId: "3.5",
    toStageIds: ["2.6"],
    effect: {
      en: "Go back to Domain Design and regenerate the downstream documents only for affected units; other units stay as they are",
      th: "กลับ Domain Design แล้ว regenerate เอกสารที่ตามมาเฉพาะ unit ที่โดน unit อื่นคงเดิม",
    },
    decider: {
      en: "Architect or ARB",
      th: "Architect หรือ ARB",
    },
  },
  {
    key: "unit",
    title: {
      en: "A unit must be added, removed or split",
      th: "ต้องเพิ่ม ลบ หรือแยก unit",
    },
    fromStageId: "3.5",
    toStageIds: ["2.7"],
    effect: {
      en: "Add: finished units don't re-run · Remove: mark skipped, archive, flag dependent units · Split: archive the original and create two new entries",
      th: "เพิ่ม: unit ที่เสร็จไม่ต้องรันใหม่ · ลบ: mark skipped, archive, flag unit ที่พึ่งพา · แยก: archive ของเดิม สร้าง 2 รายการใหม่",
    },
    decider: {
      en: "Tech Lead and Delivery Manager",
      th: "Tech Lead กับ Delivery Manager",
    },
  },
  {
    key: "test",
    title: {
      en: "Tests fail",
      th: "Test ไม่ผ่าน",
    },
    fromStageId: "3.6",
    toStageIds: ["3.5"],
    effect: {
      en: "Loop back to Code Generation only for the units the diagnosis names · normally stops after a fix attempt; with continue automatically it loops up to 3 times",
      th: "วนกลับ Code Generation เฉพาะ unit ที่ผลวิเคราะห์ระบุ · ปกติหยุดหลังลองแก้ ถ้าเปิด continue automatically วนได้สูงสุด 3 รอบ",
    },
    decider: {
      en: "Dev and QA",
      th: "Dev กับ QA",
    },
  },
  {
    key: "codegen",
    title: {
      en: "Code generation fails",
      th: "Code generation พัง",
    },
    fromStageId: "3.5",
    toStageIds: ["3.5"],
    effect: {
      en: "Construction stops immediately and waits for a human decision",
      th: "หยุด Construction ทันที รอคนตัดสิน",
    },
    decider: { en: "Dev", th: "Dev" },
  },
  {
    key: "conflict",
    title: {
      en: "Two inputs contradict each other",
      th: "Input สองแหล่งขัดกัน",
    },
    fromStageId: "2.3",
    toStageIds: ["2.3"],
    effect: {
      en: "The AI quotes both sources and does not pick one; it asks which to follow, fixes the artifact that lost and logs it in the audit",
      th: "AI quote ทั้งสองแหล่ง ไม่เลือกเอง ถามว่ายึดอันไหน แก้ artifact ฝั่งที่ไม่ได้เลือก แล้วบันทึกลง audit",
    },
    decider: {
      en: "Data owner or PO",
      th: "เจ้าของข้อมูล หรือ PO",
    },
    example: {
      en: "Can happen at any stage",
      th: "เกิดได้ทุก stage",
    },
  },
  {
    key: "outcome",
    title: {
      en: "Tests pass but the outcome isn't what was wanted",
      th: "Test ผ่านแต่ outcome ไม่ใช่สิ่งที่ต้องการ",
    },
    fromStageId: "4.7",
    toStageIds: ["2.3", "1.1"],
    effect: {
      en: "The framework doesn't catch this. Use traceability.json to trace test → story → requirement to the wrong layer, then open a scope change (2.3) or a new intent (1.1) if the intent itself was wrong",
      th: "framework ไม่จับให้อัตโนมัติ ใช้ traceability.json ไล่ test → story → requirement หาชั้นที่ผิด แล้วเปิดเป็น scope change (2.3) หรือ intent ใหม่ (1.1) ถ้า intent ผิดตั้งแต่ต้น",
    },
    decider: {
      en: "PO and Sponsor",
      th: "PO กับ Sponsor",
    },
  },
  {
    key: "feedback",
    title: {
      en: "Feedback after deployment (4.7)",
      th: "Feedback หลัง deploy (4.7)",
    },
    fromStageId: "4.7",
    toStageIds: ["1.1"],
    effect: {
      en: "feedback-loop.md goes back to Ideation to open a new intent",
      th: "feedback-loop.md ส่งกลับ Ideation เพื่อเปิด intent ใหม่",
    },
    decider: {
      en: "PO and SRE",
      th: "PO กับ SRE",
    },
  },
  {
    key: "vgate",
    title: {
      en: "A verification gate fails",
      th: "Verification gate ไม่ผ่าน",
    },
    fromStageId: "2.9",
    toStageIds: ["2.7"],
    effect: {
      en: "The system reports the problems (missing documents, broken traceability, orphan artifacts, inconsistencies) and asks whether to continue or go back",
      th: "ระบบรายงานปัญหา (เอกสารขาด, traceability ขาด, artifact กำพร้า, ไม่สอดคล้อง) แล้วถามว่าจะไปต่อหรือย้อนกลับ",
    },
    decider: { en: "Tech Lead", th: "Tech Lead" },
    example: {
      en: "Example: Gate 2 finds a story with no unit",
      th: "ตัวอย่าง: Gate 2 พบ story ที่ไม่มี unit",
    },
  },
  {
    key: "re",
    title: {
      en: "Stale CodeKB from reverse engineering",
      th: "CodeKB จาก reverse engineering เก่า",
    },
    fromStageId: "2.6",
    toStageIds: ["2.1"],
    effect: {
      en: "Choose reuse, full rescan or focused scan · old entries are downgraded to shallow",
      th: "เลือก reuse, full rescan หรือ focused scan · ของเก่าถูกลดเป็น shallow",
    },
    decider: { en: "Tech Lead", th: "Tech Lead" },
  },
  {
    key: "resume",
    title: {
      en: "Session dropped / context compacted",
      th: "Session หลุด / context ถูก compact",
    },
    fromStageId: "3.5",
    toStageIds: ["3.5"],
    effect: {
      en: "Start a new session; the system reads aidlc-state.md and continues from the first unfinished stage (--resume)",
      th: "เริ่ม session ใหม่ ระบบอ่าน aidlc-state.md แล้วทำต่อจาก stage แรกที่ยังไม่เสร็จ (--resume)",
    },
    decider: { en: "—", th: "—" },
    example: {
      en: "Example at 3.5",
      th: "ตัวอย่างที่ 3.5",
    },
  },
  {
    key: "state",
    title: {
      en: "State file corrupted",
      th: "State file เสีย",
    },
    fromStageId: "3.5",
    toStageIds: ["3.5"],
    effect: {
      en: "Back it up as .bak, rebuild state from the artifacts on disk, set the first stage without evidence as current, then have a human check",
      th: "backup เป็น .bak แล้ว rebuild state จาก artifact บน disk ตั้งเป็น stage แรกที่ไม่มีหลักฐาน แล้วให้คนตรวจ",
    },
    decider: { en: "Tech Lead", th: "Tech Lead" },
  },
  {
    key: "missing",
    title: {
      en: "Artifact missing",
      th: "Artifact หาย",
    },
    fromStageId: "3.1",
    toStageIds: ["2.7"],
    effect: {
      en: "If the producer was skipped by scope, use the fallback · if it was produced but the file is gone, offer a re-run or let a human supply it",
      th: "ถ้า producer ถูกข้ามตาม scope ใช้ fallback · ถ้าเคยสร้างแต่ไฟล์หาย เสนอ re-run หรือให้คนใส่เอง",
    },
    decider: { en: "Tech Lead", th: "Tech Lead" },
    example: {
      en: "Example: 3.1 can't find unit-of-work.md",
      th: "ตัวอย่าง: 3.1 หา unit-of-work.md ไม่เจอ",
    },
  },
];
