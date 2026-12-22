import type { StageProps } from "@/core/domain";

/** Phase 1 stages. */
export const ideationStages: readonly StageProps[] = [
  {
    id: "1.1",
    name: "Intent Capture & Framing",
    condition: { en: "feature, enterprise, mvp, poc", th: "feature, enterprise, mvp, poc" },
    documents: ["intent-capture-questions.md", "intent-statement.md", "stakeholder-map.md"],
    lead: "product",
    support: "architect",
    humanDuty: {
      en: "PO answers what problem this solves, for whom and how success is measured · Sponsor confirms the stakeholder list",
      th: "PO ตอบว่าแก้ปัญหาอะไร ให้ใคร วัดผลอย่างไร · Sponsor ยืนยันรายชื่อ stakeholder",
    },
    roles: ["PO", "Sponsor"],
  },
  {
    id: "1.2",
    name: "Market Research",
    condition: { en: "feature, enterprise", th: "feature, enterprise" },
    documents: ["competitive-analysis.md", "build-vs-buy.md"],
    lead: "product",
    support: "—",
    humanDuty: {
      en: "PO and Sponsor decide build or buy",
      th: "PO กับ Sponsor ตัดสิน build หรือ buy",
    },
    roles: ["PO", "Sponsor"],
  },
  {
    id: "1.3",
    name: "Feasibility & Constraints",
    condition: { en: "feature, enterprise, mvp", th: "feature, enterprise, mvp" },
    documents: ["feasibility-assessment.md", "constraint-register.md", "raid-log.md"],
    lead: "architect",
    support: "aws-platform, compliance",
    humanDuty: {
      en: "Architect assesses technical feasibility · Compliance confirms regulatory constraints · Platform checks infrastructure",
      th: "Architect ประเมินทางเทคนิค · Compliance ยืนยันข้อจำกัดด้านกฎ · Platform ดู infra",
    },
    roles: ["Architect / Tech Lead", "Compliance", "Platform"],
  },
  {
    id: "1.4",
    name: "Scope Definition",
    condition: { en: "feature, enterprise, mvp", th: "feature, enterprise, mvp" },
    documents: ["scope-document.md", "intent-backlog.md"],
    lead: "product",
    support: "delivery",
    humanDuty: {
      en: "PO sets in-scope / out-of-scope · Delivery Manager checks capacity",
      th: "PO กำหนด in-scope / out-of-scope · Delivery Manager ตรวจ capacity",
    },
    roles: ["PO", "Delivery Manager"],
  },
  {
    id: "1.5",
    name: "Team Formation",
    condition: { en: "feature, enterprise", th: "feature, enterprise" },
    documents: ["team-assessment.md", "mob-composition.md"],
    lead: "delivery",
    support: "—",
    humanDuty: {
      en: "Delivery Manager or EM staffs the mob",
      th: "Delivery Manager หรือ EM จัดคนเข้า mob",
    },
    roles: ["Delivery Manager"],
  },
  {
    id: "1.6",
    name: "Rough Mockups",
    condition: { en: "feature, enterprise, mvp", th: "feature, enterprise, mvp" },
    documents: ["wireframes.md", "user-flow.md"],
    lead: "design",
    support: "product",
    humanDuty: {
      en: "UX and PO confirm the rough flow",
      th: "UX กับ PO ยืนยัน flow คร่าว ๆ",
    },
    roles: ["UX", "PO"],
  },
  {
    id: "1.7",
    name: "Approval & Handoff",
    condition: { en: "feature, enterprise", th: "feature, enterprise" },
    documents: ["initiative-brief.md", "decision-log.md"],
    lead: "delivery",
    support: "product",
    humanDuty: {
      en: "Sponsor approves the initiative brief to hand off to Inception",
      th: "Sponsor approve initiative brief เพื่อส่งต่อ Inception",
    },
    roles: ["Sponsor"],
    note: {
      en: "Followed by Verification Gate 1",
      th: "ตามด้วย Verification Gate 1",
    },
  },
];
