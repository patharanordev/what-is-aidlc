import type { PhaseProps } from "@/core/domain";

/** The five phases of AI-DLC v2. */
export const phases: readonly PhaseProps[] = [
  {
    id: 0,
    name: "Initialization",
    description: {
      en: "Runs automatically in one tool call: no questions, no approval gate",
      th: "รันอัตโนมัติใน tool call เดียว ไม่ถามคน ไม่มี approval gate",
    },
    color: "var(--p0)",
  },
  {
    id: 1,
    name: "Ideation",
    description: {
      en: "Should we do this, and how big is it? · PO, Sponsor, Architect and Delivery Manager join the session",
      th: "ควรทำงานนี้ไหม ขอบเขตแค่ไหน · PO, Sponsor, Architect, Delivery Manager เข้า session",
    },
    color: "var(--p1)",
  },
  {
    id: 2,
    name: "Inception · Mob Elaboration",
    description: {
      en: "Turns the intent into requirements, design and a bolt plan · Mob Elaboration (whitepaper): one room, one screen, a facilitator, and PO, Dev, QA and stakeholders review what the AI proposes · in v2, \"mob\" means several agents working together (only 2.4)",
      th: "แปลง intent เป็น requirement, design และแผน bolt · Mob Elaboration ตาม whitepaper: ห้องเดียว จอเดียว มี facilitator, PO, Dev, QA, stakeholder ตรวจสิ่งที่ AI เสนอ · ใน v2 คำว่า mob หมายถึง agent หลายตัวทำงานร่วมกัน (มีแค่ 2.4)",
    },
    color: "var(--p2)",
  },
  {
    id: 3,
    name: "Construction · Mob Construction",
    description: {
      en: "One unit at a time (3.1–3.5 repeat per unit, 3.6–3.7 run once) · Mob Construction (whitepaper): all teams in one room, each owns a unit, they exchange integration specs and deliver their own bolts",
      th: "ทำทีละ unit (3.1–3.5 วนต่อ unit, 3.6–3.7 ครั้งเดียว) · Mob Construction ตาม whitepaper: ทุกทีมอยู่ห้องเดียว แต่ละทีมรับ unit แลก integration spec แล้วส่ง bolt ของตัวเอง",
    },
    color: "var(--p3)",
  },
  {
    id: 4,
    name: "Operation",
    description: {
      en: "Every stage is conditional · approving 4.7 ends the workflow, and its feedback can go back to Ideation",
      th: "ทุก stage มีเงื่อนไข · 4.7 approve แล้ว workflow จบ และส่ง feedback กลับ Ideation ได้",
    },
    color: "var(--p4)",
  },
];
