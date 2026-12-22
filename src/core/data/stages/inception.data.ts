import type { StageProps } from "@/core/domain";

/** Phase 2 stages. */
export const inceptionStages: readonly StageProps[] = [
  {
    id: "2.1",
    name: "Reverse Engineering",
    condition: {
      en: "All profiles except infra · brownfield only",
      th: "ทุก profile ยกเว้น infra · เฉพาะ brownfield",
    },
    documents: ["codekb/<repo>/architecture.md", "codekb/<repo>/code-structure.md", "codekb/<repo>/technology-stack.md", "inception/reverse-engineering/memory.md"],
    lead: "developer → architect (pipeline)",
    support: "—",
    humanDuty: {
      en: "Tech Lead and Dev check that the AI understood the existing code; a mistake here spreads to every later stage",
      th: "Tech Lead และ Dev ตรวจว่า AI เข้าใจโค้ดเดิมถูก ถ้าผิดตรงนี้จะลามไปทุก stage",
    },
    roles: ["Architect / Tech Lead", "Dev"],
    note: {
      en: "In a multi-repo workspace every repo must be covered before approval · 9 files go to the space-level codekb/<repo>/; the docs name only 3",
      th: "multi-repo ต้องทำครบทุก repo ก่อน approve · ได้ 9 ไฟล์ใน codekb/<repo>/ ระดับ space โดย docs ระบุชื่อไว้แค่ 3",
    },
  },
  {
    id: "2.2",
    name: "Practices Discovery",
    condition: { en: "feature, enterprise, mvp, infra, classic, workshop", th: "feature, enterprise, mvp, infra, classic, workshop" },
    documents: ["team-practices.md", "discovered-rules.md", "evidence.md", "practices-discovery-timestamp.md"],
    lead: "pipeline-deploy",
    support: "quality, developer, devsecops",
    humanDuty: {
      en: "DevOps, QA, Security and Dev confirm the practices the AI found are really the team's",
      th: "DevOps, QA, Security และ Dev ยืนยันว่า practice ที่ AI พบเป็นของจริงของทีม",
    },
    roles: ["DevOps", "QA", "Security", "Dev"],
    note: {
      en: "After approval the practices are promoted to memory/team.md and memory/project.md",
      th: "หลัง approve จะถูกยกขึ้นไปที่ memory/team.md และ memory/project.md",
    },
  },
  {
    id: "2.3",
    name: "Requirements Analysis",
    condition: {
      en: "All profiles",
      th: "ทุก profile",
    },
    documents: ["requirements.md"],
    lead: "product",
    support: "—",
    humanDuty: {
      en: "Mob Elaboration: the PO leads, the whole team answers the AI's questions, then the PO approves",
      th: "Mob Elaboration: PO นำ ทั้งทีมตอบคำถามของ AI แล้ว PO approve",
    },
    roles: ["PO", "Architect / Tech Lead", "Dev", "QA", "UX"],
  },
  {
    id: "2.4",
    name: "User Stories",
    condition: {
      en: "Full Inception · user-facing features",
      th: "Inception เต็ม · feature ที่ user ใช้",
    },
    documents: ["stories.md", "personas.md"],
    lead: "product",
    support: "design, developer, quality (mob)",
    humanDuty: {
      en: "PO, UX, Dev and QA write acceptance criteria together; they should measure outcomes, not outputs",
      th: "PO, UX, Dev และ QA เขียน acceptance criteria ร่วมกัน ควรวัด outcome ไม่ใช่ output",
    },
    roles: ["PO", "UX", "Dev", "QA"],
  },
  {
    id: "2.5",
    name: "Refined Mockups",
    condition: {
      en: "Full Inception · UI or API projects",
      th: "Inception เต็ม · โปรเจกต์ UI หรือ API",
    },
    documents: ["mockups.md", "interaction-spec.md", "design-system-mapping.md", "accessibility-checklist.md", "mockups-preview.html"],
    lead: "design",
    support: "product",
    humanDuty: {
      en: "UX and PO approve the mockups and interactions",
      th: "UX กับ PO approve mockup และ interaction",
    },
    roles: ["UX", "PO"],
  },
  {
    id: "2.6",
    name: "Domain Design",
    condition: {
      en: "Full Inception · when new components are needed",
      th: "Inception เต็ม · มี component ใหม่",
    },
    documents: ["components.md", "decisions.md"],
    lead: "architect",
    support: "aws-platform, design",
    humanDuty: {
      en: "Architect or Tech Lead decides the ADRs · ARB reviews large changes",
      th: "Architect หรือ Tech Lead ตัดสิน ADR · ARB ตรวจถ้าเป็นงานใหญ่",
    },
    roles: ["Architect / Tech Lead"],
    note: {
      en: "decisions.md holds the ADRs · some docs pages call this stage Application Design (inception/application-design/)",
      th: "decisions.md เก็บ ADR · บางหน้าของ docs เรียก stage นี้ว่า Application Design (inception/application-design/)",
    },
  },
  {
    id: "2.7",
    name: "Units Generation",
    condition: {
      en: "Full Inception",
      th: "Inception เต็ม",
    },
    documents: ["unit-of-work.md", "unit-of-work-dependency.md", "unit-of-work-story-map.md"],
    lead: "architect",
    support: "delivery",
    humanDuty: {
      en: "Tech Lead and Delivery Manager confirm the unit split and that every story has a unit",
      th: "Tech Lead กับ Delivery Manager ยืนยันการแบ่ง unit และทุก story มี unit รองรับ",
    },
    roles: ["Architect / Tech Lead", "Delivery Manager"],
    note: {
      en: "unit = self-contained piece of work that deploys on its own · set its kind (service, ui, spec, library, packaging) to choose the design stages in Construction",
      th: "unit = ชิ้นงานจบในตัว deploy แยกได้ · ระบุ kind (service, ui, spec, library, packaging) เพื่อกำหนด design stage ใน Construction",
    },
  },
  {
    id: "2.8",
    name: "Contract Design",
    condition: {
      en: "Full Inception · more than one unit or an external API",
      th: "Inception เต็ม · >1 unit หรือมี API ภายนอก",
    },
    documents: ["contract-summary.md"],
    lead: "architect",
    support: "aws-platform",
    humanDuty: {
      en: "Tech Leads of every unit or affected team agree the API contracts",
      th: "Tech Lead ของทุก unit หรือทีมที่เกี่ยวข้องตกลง API contract",
    },
    roles: ["Architect / Tech Lead"],
  },
  {
    id: "2.9",
    name: "Delivery Planning",
    condition: {
      en: "Full Inception",
      th: "Inception เต็ม",
    },
    documents: ["bolt-plan.md", "team-allocation.md", "risk-and-sequencing-rationale.md", "external-dependency-map.md"],
    lead: "delivery",
    support: "architect",
    humanDuty: {
      en: "Delivery Manager and Tech Lead approve the bolt order, staffing and risks",
      th: "Delivery Manager กับ Tech Lead approve ลำดับ bolt การแบ่งคน และ risk",
    },
    roles: ["Delivery Manager", "Architect / Tech Lead"],
    note: {
      en: "bolt = group of units delivered together, with a DoD and an owner; it is only a plan, the run order comes from the DAG · followed by Verification Gate 2",
      th: "bolt = กลุ่ม unit ที่ส่งมอบพร้อมกัน มี DoD และเจ้าของ เป็นแค่แผน ลำดับรันจริงมาจาก DAG · ตามด้วย Verification Gate 2",
    },
  },
];
